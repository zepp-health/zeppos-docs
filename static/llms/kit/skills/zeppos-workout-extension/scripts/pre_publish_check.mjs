#!/usr/bin/env node
// Zero-dependency 4-level local pre-publish checker for Zepp OS projects (Node.js >= 18).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const MAX_ZAB_BYTES = 10 * 1024 * 1024;
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const SOURCE_EXTS = new Set(['.js', '.ts', '.mjs', '.cjs', '.jsx', '.tsx']);
const PROBE_EXTS = ['', '.js', '.ts', '.jsx', '.tsx', '.mjs', '.cjs'];
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', '.build', '__pycache__']);
const PLACEHOLDER_IDS = new Set([10000, 12345, 100000, 1000000]);
const PUBLIC_ZOS_MODULES = new Set([
  'alarm',
  'app',
  'app-access',
  'app-service',
  'ble',
  'ble/TransferFile',
  'crypto',
  'device',
  'display',
  'fs',
  'i18n',
  'interaction',
  'media',
  'notification',
  'page',
  'router',
  'sensor',
  'settings',
  'share-storage',
  'storage',
  'timer',
  'transfer-file',
  'ui',
  'user',
  'utils',
]);

const ZOS_IMPORT_RE = /(?:from\s+|\bimport\s*\(\s*|\brequire\s*\(\s*|\bimport\s*)['"](@zos\/[^'"]+)['"]/g;
const LEGACY_HM_RE = /\b(?:hmUI|hmSensor|hmApp|hmFS|hmBle|hmSetting)\b/;
const WATCHFACE_CALL_RE = /\bWatchFace\s*\(/;
const HEART_RATE_RE = /\bHeartRate\b/;
const OFFICIAL_BRAND_RE = /zepp|amazfit/i;
const PLAINTEXT_HTTP_RE = /\bhttp:\/\/([^\s"'`\/]+)/gi;
const LOCAL_HTTP_HOSTS = new Set(['localhost', '127.0.0.1', '0.0.0.0', '[::1]']);
const SCREEN_QUALIFIER_RE = /^(?:r|s|b|w\d+(?:-[rsb])?)$/;
const STANDALONE_ASSET_DIR_RE = /^(?:r|s|b|w\d+(?:-[rsb])?|default(?:\.(?:r|s|b|w\d+(?:-[rsb])?))?)$/;

function parseApiTuple(raw) {
  if (raw == null) return null;
  const m = /^\s*(\d+)(?:\.(\d+))?/.exec(String(raw));
  return m ? [Number(m[1]), Number(m[2] || 0)] : null;
}

function cmpTuple(a, b) {
  return a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1];
}

function formatApi(raw) {
  const t = parseApiTuple(raw);
  return t ? `${t[0]}.${t[1]}` : null;
}

function parsePngDims(filePath) {
  try {
    const buf = fs.readFileSync(filePath);
    if (buf.length < 24 || !buf.subarray(0, 8).equals(PNG_SIG)) return null;
    if (buf.subarray(12, 16).toString('ascii') !== 'IHDR') return null;
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    return width > 0 && height > 0 ? { width, height } : null;
  } catch {
    return null;
  }
}

function readZipEntries(buf) {
  let eocd = -1;
  const minPos = Math.max(0, buf.length - 65557);
  for (let i = buf.length - 22; i >= minPos; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('missing ZIP end-of-central-directory');
  const count = buf.readUInt16LE(eocd + 10);
  let offset = buf.readUInt32LE(eocd + 16);
  const entries = [];
  for (let i = 0; i < count; i++) {
    if (offset + 46 > buf.length || buf.readUInt32LE(offset) !== 0x02014b50) {
      throw new Error('corrupt ZIP central directory');
    }
    const method = buf.readUInt16LE(offset + 10);
    const compSize = buf.readUInt32LE(offset + 20);
    const nameLen = buf.readUInt16LE(offset + 28);
    const extraLen = buf.readUInt16LE(offset + 30);
    const commentLen = buf.readUInt16LE(offset + 32);
    const localOff = buf.readUInt32LE(offset + 42);
    const name = buf.subarray(offset + 46, offset + 46 + nameLen).toString('utf8');
    entries.push({ name, method, compSize, localOff });
    offset += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

function extractZipEntry(buf, entry) {
  if (entry.localOff + 30 > buf.length || buf.readUInt32LE(entry.localOff) !== 0x04034b50) {
    throw new Error(`corrupt local header for ${entry.name}`);
  }
  const nameLen = buf.readUInt16LE(entry.localOff + 26);
  const extraLen = buf.readUInt16LE(entry.localOff + 28);
  const start = entry.localOff + 30 + nameLen + extraLen;
  const slice = buf.subarray(start, start + entry.compSize);
  if (entry.method === 0) return slice;
  if (entry.method === 8) return zlib.inflateRawSync(slice);
  throw new Error(`unsupported ZIP compression method ${entry.method}`);
}

function inspectZab(filePath) {
  const buf = fs.readFileSync(filePath);
  const info = {
    name: path.basename(filePath),
    bytes: buf.length,
    sha256: crypto.createHash('sha256').update(buf).digest('hex'),
    valid_archive: false,
    error: null,
  };
  try {
    const outer = readZipEntries(buf);
    const zpkEntries = outer.filter((e) => e.name.endsWith('.zpk')).sort((a, b) => a.name.localeCompare(b.name));
    if (!zpkEntries.length) {
      info.error = 'missing nested .zpk archive';
      return info;
    }
    for (const zpkEntry of zpkEntries) {
      try {
        const zpkBuf = extractZipEntry(buf, zpkEntry);
        const inner = readZipEntries(zpkBuf);
        if (inner.length === 0) {
          throw new Error('empty archive');
        }
        for (const member of inner) {
          extractZipEntry(zpkBuf, member);
        }
      } catch (err) {
        info.error = `invalid nested .zpk ${zpkEntry.name}: ${err instanceof Error ? err.message : String(err)}`;
        return info;
      }
    }
    info.valid_archive = true;
  } catch (err) {
    info.error = err instanceof Error ? err.message : String(err);
  }
  return info;
}

function resolveEntryFile(root, entry) {
  const clean = String(entry || '').trim().replace(/^\.\//, '');
  if (!clean || clean.split('/').includes('..')) return null;
  for (const ext of PROBE_EXTS) {
    const cand = path.join(root, `${clean}${ext}`);
    if (fs.existsSync(cand) && fs.statSync(cand).isFile()) return cand;
  }
  const dir = path.join(root, clean);
  if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
    for (const idxName of ['index.js', 'index.ts', 'index.jsx', 'index.tsx']) {
      const idx = path.join(dir, idxName);
      if (fs.existsSync(idx) && fs.statSync(idx).isFile()) return idx;
    }
  }
  return null;
}

function collectModuleEntries(moduleMap) {
  const out = [];
  for (const [key, val] of Object.entries(moduleMap)) {
    if (!val || typeof val !== 'object') continue;
    if (Array.isArray(val.pages)) {
      for (const p of val.pages) if (typeof p === 'string' && p.trim()) out.push([key, p.trim()]);
    }
    if (Array.isArray(val.services)) {
      for (const s of val.services) if (typeof s === 'string' && s.trim()) out.push([key, s.trim()]);
    }
    if (Array.isArray(val.widgets)) {
      for (const w of val.widgets) {
        if (w && typeof w === 'object' && typeof w.path === 'string' && w.path.trim()) out.push([key, w.path.trim()]);
        else if (typeof w === 'string' && w.trim()) out.push([key, w.trim()]);
      }
    }
    if (typeof val.path === 'string' && val.path.trim()) out.push([key, val.path.trim()]);
  }
  return out;
}

function walkSources(root, cur = root, out = []) {
  for (const dirent of fs.readdirSync(cur, { withFileTypes: true })) {
    if (SKIP_DIRS.has(dirent.name)) continue;
    const full = path.join(cur, dirent.name);
    if (dirent.isDirectory()) walkSources(root, full, out);
    else if (dirent.isFile() && SOURCE_EXTS.has(path.extname(dirent.name).toLowerCase())) out.push(full);
  }
  return out.sort();
}

function classifyRole(relPosix) {
  const head = relPosix.split('/')[0].toLowerCase();
  if (head === 'app-side' || head === 'side-service') return 'app-side';
  if (head === 'setting' || head === 'settings') return 'setting';
  if (head === 'data-widget') return 'data-widget';
  if (head === 'app-widget') return 'app-widget';
  if (head === 'watchface') return 'watchface';
  if (head === 'app-service') return 'app-service';
  return 'page';
}

function renderSubmissionPackMd(summary) {
  const app = summary.app_summary;
  const c = summary.counts;
  const lines = [
    `# Submission Pack — ${app.appName || 'Zepp OS Project'}`,
    '',
    `- **appId**: \`${app.appId}\``,
    `- **appType**: \`${app.appType}\``,
    `- **version**: \`${app.versionName}\` (code \`${app.versionCode}\`)`,
    `- **API_LEVEL**: min \`${app.minApiLevel}\` / target \`${app.targetApiLevel}\``,
    `- **release_ready**: \`${summary.release_ready}\` (hard_block=${c.hard_block}, policy_block=${c.policy_block}, warning=${c.warning}, manual_review=${c.manual_review})`,
    '',
    '## 1. Store Listing Draft (EN / ZH)',
    '',
    '| Field | English Draft | 中文草稿 |',
    '| :--- | :--- | :--- |',
    `| App Name | ${app.appName || '<TODO>'} | ${app.appName || '<待填写>'} |`,
    '| Short Summary | <Describe core user value in <= 80 chars> | <用不超过 40 字概括核心功能> |',
    '| Full Description | <Outline features, supported devices, and privacy notes> | <说明功能亮点、支持机型与隐私说明> |',
    '| Support Email / URL | <Public support contact> | <对外支持邮箱或链接> |',
    '',
    '## 2. Icons & Packages',
    '',
  ];
  if (summary.icons.length) {
    for (const ic of summary.icons) {
      lines.push(`- Icon \`${ic.path}\`: \`${ic.width ? `${ic.width}x${ic.height}` : 'INVALID PNG'}\``);
    }
  } else {
    lines.push('- Icon: `<missing — add app.icon PNG under assets/>`');
  }
  if (summary.packages.length) {
    for (const pkg of summary.packages) {
      const mb = (pkg.bytes / (1024 * 1024)).toFixed(2);
      lines.push(`- Package \`dist/${pkg.name}\`: \`${mb} MB\` | valid=\`${pkg.valid_archive}\` | sha256=\`${pkg.sha256}\``);
    }
  } else {
    lines.push('- Package: `<none found in dist/ — run zeus build before submitting>`');
  }
  lines.push('', '## 3. Permissions Purpose Table', '', '| Permission | User-Facing Justification |', '| :--- | :--- |');
  if (app.permissions.length) {
    for (const p of app.permissions) lines.push(`| \`${p}\` | <Explain why the app needs this permission> |`);
  } else {
    lines.push('| `(none declared)` | No runtime permissions declared in `app.json`. |');
  }
  lines.push(
    '',
    '## 4. Manual Review Checklist',
    '',
    '- [ ] Verified UI on every target screen shape (`round` / `square` / `band`).',
    '- [ ] Uploaded screenshots and privacy policy URL in https://console.zepp.com.',
    '- [ ] Confirmed developer status and qualifications per https://docs.zepp.com/docs/guides/become-developer/.',
    '- [ ] Verified all public review requirements per https://docs.zepp.com/docs/distribute/review-guidelines/.',
    ''
  );
  return lines.join('\n');
}

function stripJsComments(code) {
  let out = '';
  let i = 0;
  const n = code.length;
  while (i < n) {
    const ch = code[i];
    const nxt = i + 1 < n ? code[i + 1] : '';
    if (ch === '/' && nxt === '/') {
      i += 2;
      while (i < n && code[i] !== '\n') i += 1;
      out += ' ';
    } else if (ch === '/' && nxt === '*') {
      i += 2;
      while (i + 1 < n && !(code[i] === '*' && code[i + 1] === '/')) i += 1;
      i = Math.min(n, i + 2);
      out += ' ';
    } else if (ch === "'" || ch === '"' || ch === '`') {
      const quote = ch;
      out += ch;
      i += 1;
      while (i < n) {
        const cur = code[i];
        out += cur;
        i += 1;
        if (cur === '\\' && i < n) {
          out += code[i];
          i += 1;
        } else if (cur === quote) {
          break;
        }
      }
    } else {
      out += ch;
      i += 1;
    }
  }
  return out;
}

function findIconCandidates(root, iconName, rawTargets) {
  let clean = String(iconName || '').trim();
  while (clean.startsWith('./')) clean = clean.slice(2);
  if (!clean || clean.includes('\\') || path.isAbsolute(clean)) return [];
  if (clean.split('/').some((part) => part === '.' || part === '..')) return [];

  const assetsDir = path.join(root, 'assets');
  let assetSubdirs = [];
  if (fs.existsSync(assetsDir) && fs.statSync(assetsDir).isDirectory()) {
    assetSubdirs = fs
      .readdirSync(assetsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();
  }

  const bases = [];
  for (const [tName, tBody] of Object.entries(rawTargets || {})) {
    if (!tBody || typeof tBody !== 'object') continue;
    const tStr = String(tName).trim();
    if (!tStr) continue;
    bases.push(path.join(assetsDir, tStr));
    const prefix = `${tStr}.`;
    for (const sub of assetSubdirs) {
      if (sub.startsWith(prefix) && SCREEN_QUALIFIER_RE.test(sub.slice(prefix.length))) {
        bases.push(path.join(assetsDir, sub));
      }
    }
    if (Array.isArray(tBody.platforms)) {
      for (const plat of tBody.platforms) {
        if (!plat || typeof plat !== 'object') continue;
        const st = typeof plat.st === 'string' ? plat.st.trim() : '';
        const sr = typeof plat.sr === 'string' ? plat.sr.trim() : '';
        const qualifier = sr && st ? `${sr}-${st}` : (st || sr);
        if (!qualifier) continue;
        bases.push(path.join(assetsDir, `${tStr}.${qualifier}`));
        bases.push(path.join(assetsDir, qualifier));
      }
    }
  }

  for (const sub of assetSubdirs) {
    if (STANDALONE_ASSET_DIR_RE.test(sub)) {
      bases.push(path.join(assetsDir, sub));
    }
  }

  bases.push(path.join(assetsDir, 'common'), assetsDir, root);

  const seen = new Set();
  const found = [];
  for (const base of bases) {
    const cand = path.join(base, clean);
    if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
      const rp = fs.realpathSync(cand);
      if (!seen.has(rp)) {
        seen.add(rp);
        found.push(cand);
      }
    }
  }
  return found;
}

export function runPrePublishCheck(projectDir, packOut = null) {
  const root = path.resolve(projectDir);
  const findings = [];
  const add = (level, rule, message, file = null, fix = null) => {
    const item = { level, blocking: level === 'hard_block' || level === 'policy_block', rule, message };
    if (file) item.file = file;
    if (fix) item.fix = fix;
    findings.push(item);
  };

  let cfg = null;
  const manifestPath = path.join(root, 'app.json');
  if (!fs.existsSync(manifestPath)) {
    add('hard_block', 'manifest.missing_or_invalid_json', 'Missing app.json at project root.', 'app.json');
  } else {
    try {
      const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('root must be an object');
      cfg = parsed;
    } catch (err) {
      add('hard_block', 'manifest.missing_or_invalid_json', `Invalid app.json: ${err.message}`, 'app.json');
    }
  }

  let minTuple = null;
  let targetTuple = null;
  let isWatchface = false;
  let isWorkout = false;
  let defaultLanguage = null;
  let permissions = [];
  const targetNames = [];
  const moduleNames = [];
  const icons = [];
  const packages = [];
  let appSummary = {
    appId: null,
    appName: null,
    appType: null,
    versionName: null,
    versionCode: null,
    minApiLevel: null,
    targetApiLevel: null,
    defaultLanguage: null,
    permissions: [],
    targets: [],
    modules: [],
    isWorkoutExtension: false,
  };

  if (cfg) {
    const appMeta = cfg.app && typeof cfg.app === 'object' ? cfg.app : {};
    const verMeta = appMeta.version && typeof appMeta.version === 'object' ? appMeta.version : {};
    const runtimeMeta = cfg.runtime && typeof cfg.runtime === 'object' ? cfg.runtime : {};
    const apiCfg = runtimeMeta.apiVersion;
    const req = [
      ['configVersion', cfg.configVersion],
      ['app.appId', appMeta.appId],
      ['app.appName', appMeta.appName],
      ['app.appType', appMeta.appType],
      ['app.version.name', verMeta.name],
      ['app.version.code', verMeta.code],
      ['app.icon', appMeta.icon],
      ['runtime.apiVersion', apiCfg],
    ];
    const missing = req.filter(([, v]) => v == null || (typeof v === 'string' && !v.trim())).map(([k]) => k);
    const hasTargets = Boolean(cfg.targets && typeof cfg.targets === 'object' && !Array.isArray(cfg.targets) && Object.keys(cfg.targets).length > 0);
    const hasTopModule = Boolean(cfg.module && typeof cfg.module === 'object' && !Array.isArray(cfg.module) && Object.keys(cfg.module).length > 0);
    if (!hasTargets && !hasTopModule) missing.push('targets');
    if (missing.length) add('hard_block', 'manifest.missing_required_field', `Missing required manifest field(s): ${missing.join(', ')}`, 'app.json');

    if (appMeta.appId != null) {
      if (typeof appMeta.appId !== 'number' || !Number.isInteger(appMeta.appId) || appMeta.appId <= 0) {
        add('policy_block', 'policy.invalid_app_id', `app.appId must be a positive integer (got ${JSON.stringify(appMeta.appId)}).`, 'app.json');
      } else if (PLACEHOLDER_IDS.has(appMeta.appId) || appMeta.appId < 100000) {
        add('warning', 'warning.placeholder_app_id', `app.appId=${appMeta.appId} looks like a template/sample ID.`, 'app.json', 'Register an official appId at https://console.zepp.com.');
      }
    }

    if (typeof appMeta.appName === 'string' && OFFICIAL_BRAND_RE.test(appMeta.appName)) {
      add('warning', 'warning.official_brand_in_name', "Third-party app names must not include 'Zepp', 'Zepp OS', or 'Amazfit'; see https://docs.zepp.com/docs/distribute/review-guidelines/#naming-and-branding.", 'app.json');
    }

    if (typeof cfg.defaultLanguage === 'string' && cfg.defaultLanguage.trim()) {
      defaultLanguage = cfg.defaultLanguage.trim();
    }

    const minRaw = apiCfg && typeof apiCfg === 'object' ? (apiCfg.minVersion || apiCfg.compatible) : apiCfg;
    const tgtRaw = apiCfg && typeof apiCfg === 'object' ? (apiCfg.target || apiCfg.compatible || minRaw) : apiCfg;
    minTuple = parseApiTuple(minRaw);
    targetTuple = parseApiTuple(tgtRaw);
    permissions = Array.isArray(cfg.permissions) ? cfg.permissions.filter((p) => typeof p === 'string' && p.trim()).map((p) => p.trim()) : [];
    isWatchface = String(appMeta.appType || '').trim().toLowerCase() === 'watchface';

    const rawTargets = hasTargets ? cfg.targets : (hasTopModule ? { default: cfg } : {});
    for (const [tName, tBody] of Object.entries(rawTargets)) {
      if (!tBody || typeof tBody !== 'object') continue;
      targetNames.push(tName);
      const modMap = tBody.module && typeof tBody.module === 'object' ? tBody.module : null;
      if (!modMap || !Object.keys(modMap).length) {
        add('hard_block', 'manifest.missing_required_field', `Target \`${tName}\` is missing a non-empty module object.`, 'app.json');
        continue;
      }
      for (const mk of Object.keys(modMap)) {
        if (!moduleNames.includes(mk)) moduleNames.push(mk);
        if (mk === 'data-widget') isWorkout = true;
      }
      for (const [mk, entry] of collectModuleEntries(modMap)) {
        if (!resolveEntryFile(root, entry)) {
          add('hard_block', 'entry.missing_source_file', `Module \`${mk}\` entry \`${entry}\` (target \`${tName}\`) does not exist.`, 'app.json');
        }
      }
    }

    if (isWorkout && minTuple && cmpTuple(minTuple, [3, 6]) < 0) {
      add('policy_block', 'policy.workout_min_api_floor', `Workout Extension (data-widget) requires minVersion >= 3.6 (got ${formatApi(minRaw)}).`, 'app.json', "Update minVersion and target to at least '3.6.0'.");
    }

    if (typeof appMeta.icon === 'string' && appMeta.icon.trim()) {
      const found = findIconCandidates(root, appMeta.icon.trim(), rawTargets);
      if (!found.length) {
        add('hard_block', 'assets.missing_app_icon', `Icon file \`${appMeta.icon}\` not found under assets/.`, 'app.json');
      } else {
        for (const ic of found) {
          const relIc = path.relative(root, ic).split(path.sep).join('/');
          const dims = parsePngDims(ic);
          if (!dims) {
            add('policy_block', 'policy.invalid_icon_png', `Icon \`${relIc}\` is not a valid PNG with positive IHDR dimensions.`, relIc);
            icons.push({ path: relIc, width: null, height: null });
          } else {
            icons.push({ path: relIc, width: dims.width, height: dims.height });
          }
        }
      }
    }

    appSummary = {
      appId: appMeta.appId ?? null,
      appName: appMeta.appName ?? null,
      appType: appMeta.appType ?? null,
      versionName: verMeta.name ?? null,
      versionCode: verMeta.code ?? null,
      minApiLevel: formatApi(minRaw),
      targetApiLevel: formatApi(tgtRaw),
      defaultLanguage,
      permissions,
      targets: targetNames,
      modules: moduleNames,
      isWorkoutExtension: isWorkout,
    };
  }

  let usesFetch = false;
  let usesHeartRate = false;
  if (fs.existsSync(root) && fs.statSync(root).isDirectory()) {
    for (const src of walkSources(root)) {
      const relPosix = path.relative(root, src).split(path.sep).join('/');
      const role = classifyRole(relPosix);
      const text = fs.readFileSync(src, 'utf8');
      const codeText = stripJsComments(text);
      for (const m of codeText.matchAll(ZOS_IMPORT_RE)) {
        const spec = m[1];
        const sub = spec.slice('@zos/'.length);
        if (role === 'app-side' || role === 'setting') {
          add('hard_block', 'runtime.cross_end_contamination', `Device module \`${spec}\` imported inside phone-side \`${role}\` file.`, relPosix);
        } else if (targetTuple && cmpTuple(targetTuple, [2, 0]) < 0 && !isWatchface) {
          add('hard_block', 'runtime.cross_end_contamination', `\`${spec}\` imported while target API_LEVEL < 2.0.`, relPosix);
        }
        if (role === 'data-widget' && spec === '@zos/router') {
          add('hard_block', 'runtime.cross_end_contamination', '`@zos/router` is disallowed inside Workout Extension (`data-widget`).', relPosix);
        }
        if (!PUBLIC_ZOS_MODULES.has(sub)) {
          add('hard_block', 'runtime.unknown_zos_module', `Import \`${spec}\` is not in the documented public @zos/* module allowlist.`, relPosix);
        }
      }
      if ((role === 'page' || role === 'app-widget') && !isWatchface && WATCHFACE_CALL_RE.test(codeText)) {
        add('hard_block', 'runtime.cross_end_contamination', `\`WatchFace()\` constructor used inside Mini Program \`${role}/\` source.`, relPosix);
      }
      if (!isWatchface && ['page', 'app-widget', 'data-widget', 'app-service'].includes(role) && targetTuple && cmpTuple(targetTuple, [3, 0]) >= 0 && LEGACY_HM_RE.test(text)) {
        add('warning', 'warning.legacy_hm_in_v3', 'Legacy `hm*` global used in API_LEVEL >= 3.0 code; migrate to modular `@zos/*` imports.', relPosix);
      }
      if (text.includes('onChange(') && !text.includes('offChange(')) {
        add('warning', 'warning.unpaired_lifecycle', 'Found `onChange(` without matching `offChange(` cleanup.', relPosix);
      }
      if (text.includes('openSync(') && !text.includes('closeSync(')) {
        add('warning', 'warning.unpaired_lifecycle', 'Found `openSync(` without matching `closeSync(` cleanup.', relPosix);
      }
      if (isWatchface) {
        if ((text.includes('createTimer(') || text.includes('setInterval(')) && !text.includes('hmSensor.id.TIME')) {
          add('warning', 'warning.unpaired_lifecycle', 'Watchface uses timer polling without `hmSensor.id.TIME`.', relPosix);
        }
        if (text.includes('createWidget(') && !text.includes('show_level')) {
          add('warning', 'warning.unpaired_lifecycle', 'Watchface creates widget without explicit `show_level` AOD control.', relPosix);
        }
      }
      if (HEART_RATE_RE.test(text)) usesHeartRate = true;
      if (text.includes('fetch(')) usesFetch = true;
      PLAINTEXT_HTTP_RE.lastIndex = 0;
      let httpMatch;
      while ((httpMatch = PLAINTEXT_HTTP_RE.exec(codeText)) !== null) {
        const authority = httpMatch[1];
        let host;
        if (authority.startsWith('[')) {
          const endBracket = authority.indexOf(']');
          host = (endBracket !== -1 ? authority.slice(0, endBracket + 1) : authority).toLowerCase();
        } else {
          host = authority.split(':')[0].toLowerCase();
        }
        if (!LOCAL_HTTP_HOSTS.has(host)) {
          add('warning', 'warning.insecure_http_endpoint', 'Found plaintext HTTP URL in source; use HTTPS for network requests (https://docs.zepp.com/docs/distribute/review-guidelines/#security-and-compliance).', relPosix);
          break;
        }
      }
    }
  }

  if (usesHeartRate && !permissions.includes('data:user.hd.heart_rate')) {
    add('warning', 'warning.undeclared_permission_hint', 'Source uses `HeartRate` without declaring `data:user.hd.heart_rate` in app.json.', 'app.json');
  }
  if (moduleNames.includes('app-service') && !permissions.includes('device:os.bg_service')) {
    add('warning', 'warning.undeclared_permission_hint', 'Project defines `app-service` without declaring `device:os.bg_service` in app.json.', 'app.json');
  }

  const distDir = path.join(root, 'dist');
  if (fs.existsSync(distDir) && fs.statSync(distDir).isDirectory()) {
    for (const f of fs.readdirSync(distDir).filter((n) => n.endsWith('.zab')).sort()) {
      const pkg = inspectZab(path.join(distDir, f));
      packages.push(pkg);
      if (pkg.bytes > MAX_ZAB_BYTES) {
        add('policy_block', 'policy.package_corrupt_or_oversize', `Package \`dist/${pkg.name}\` exceeds 10 MB limit (${pkg.bytes} bytes).`, `dist/${pkg.name}`);
      } else if (!pkg.valid_archive) {
        add('policy_block', 'policy.package_corrupt_or_oversize', `Package \`dist/${pkg.name}\` failed archive check: ${pkg.error}`, `dist/${pkg.name}`);
      }
    }
  }

  if (cfg && !isWatchface && defaultLanguage !== 'en-US') {
    const actualLang = defaultLanguage !== null ? defaultLanguage : 'unset';
    add('manual_review', 'review.global_default_language', `app.json defaultLanguage is ${actualLang}; for global distribution, set "defaultLanguage": "en-US" (https://docs.zepp.com/docs/distribute/review-guidelines/#localization).`, 'app.json');
  }
  const notes = [];
  if (usesFetch) notes.push('external network requests (`fetch`)');
  if (permissions.length) notes.push(`${permissions.length} declared permission(s)`);
  add('manual_review', 'review.privacy_and_data_disclosure', `Prepare Console privacy disclosure covering ${notes.length ? notes.join(', ') : 'data collection status'}.`);
  add('manual_review', 'review.console_assets_and_qualifications', 'Confirm screenshots across target shapes, developer account verification, and category qualifications via https://docs.zepp.com/docs/guides/become-developer/ and https://docs.zepp.com/docs/distribute/review-guidelines/.');

  const counts = {
    hard_block: findings.filter((f) => f.level === 'hard_block').length,
    policy_block: findings.filter((f) => f.level === 'policy_block').length,
    warning: findings.filter((f) => f.level === 'warning').length,
    manual_review: findings.filter((f) => f.level === 'manual_review').length,
  };
  const result = {
    ok: true,
    release_ready: counts.hard_block === 0 && counts.policy_block === 0,
    project_dir: root,
    app_summary: appSummary,
    icons,
    packages,
    counts,
    findings,
    pack_files: [],
  };
  if (packOut) {
    const outDir = path.resolve(packOut);
    fs.mkdirSync(outDir, { recursive: true });
    const summaryPath = path.join(outDir, 'submission-summary.json');
    const mdPath = path.join(outDir, 'submission-pack.md');
    fs.writeFileSync(summaryPath, `${JSON.stringify(result, null, 2)}\n`, 'utf8');
    fs.writeFileSync(mdPath, renderSubmissionPackMd(result), 'utf8');
    result.pack_files = [summaryPath, mdPath];
  }
  return result;
}

function isMainModule(metaUrl) {
  if (!process.argv[1]) return false;
  try {
    return fs.realpathSync(fileURLToPath(metaUrl)) === fs.realpathSync(process.argv[1]);
  } catch {
    return false;
  }
}

if (isMainModule(import.meta.url)) {
  const args = process.argv.slice(2);
  let targetDir = process.cwd();
  let packOut = null;
  let strict = false;
  let asJson = false;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--strict') strict = true;
    else if (a === '--json') asJson = true;
    else if (a === '--pack-out') packOut = args[++i] || null;
    else if (!a.startsWith('-')) targetDir = a;
    else throw new Error(`Unknown flag: ${a}`);
  }
  const res = runPrePublishCheck(targetDir, packOut);
  if (asJson) {
    process.stdout.write(`${JSON.stringify(res, null, 2)}\n`);
  } else {
    console.log(`Pre-publish check: release_ready=${res.release_ready} hard_block=${res.counts.hard_block} policy_block=${res.counts.policy_block} warning=${res.counts.warning} manual_review=${res.counts.manual_review}`);
    for (const f of res.findings) console.log(`  [${f.level}] ${f.rule}${f.file ? ` (${f.file})` : ''}: ${f.message}`);
  }
  process.exit(strict && !res.release_ready ? 1 : 0);
}
