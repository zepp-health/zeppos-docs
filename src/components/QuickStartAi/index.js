import React, { useState } from 'react';
import styles from './styles.module.scss';

const QUICK_DEVICES = [
  'Amazfit Balance 3',
  'Amazfit T-Rex 3',
  'Amazfit Active 2 (Round)',
  'Amazfit Bip 6',
  'Amazfit GTR 3',
];

const AI_TOOLS = ['Cursor', 'Claude Code', 'Codex', 'Trae', 'Windsurf', 'GitHub Copilot'];

const TRACK_CONFIG = {
  'zh-cn': {
    tabs: [
      { id: 'miniApp', label: '小程序', badge: '推荐' },
      { id: 'workout', label: '运动扩展', badge: 'data-widget' },
      { id: 'watchface', label: '代码表盘', badge: 'WatchFace()' },
    ],
    defaults: {
      miniApp: {
        device: 'Amazfit Balance 3',
        idea: '一个喝水打卡小程序：点击按钮记录一杯水、显示今日累计杯数，并将数据持久化保存在手表本地',
      },
      workout: {
        device: 'Amazfit T-Rex 3',
        idea: '一个跑步实时数据看板：同屏大字号展示当前心率、配速与距离，并在心率过高时高亮提示',
      },
      watchface: {
        device: 'Amazfit Active 2 (Round)',
        idea: '一个极简数字代码表盘：正常亮屏显示时间、日期与步数，息屏 AOD 仅保留低功耗时间显示',
      },
    },
    watchfaceNoticePrefix: '如果你不需要编写自定义 JS 逻辑，建议直接使用零代码的 ',
    watchfaceNoticeLink: 'Watchface Maker',
    watchfaceNoticeSuffix: ' 可视化在线制作并导出表盘。',
    deviceLabel: '目标手表型号',
    devicePlaceholder: '例如：Amazfit Balance 3',
    ideaLabel: '我想做的应用',
    ideaPlaceholder: '用一句话描述你想实现的功能',
    resetLabel: '恢复示例',
    promptTitle: '复制后粘贴到 AI 编程助手即可开始构建',
    copyLabel: '复制提示词',
    copiedLabel: '已复制 ✓',
    buildPrompt: (track, device, idea) => {
      const targetDevice = device.trim() || 'Amazfit Balance 3';
      const targetIdea = idea.trim() || '一个简洁可用的 Zepp OS 示例应用';
      if (track === 'workout') {
        return `请帮我从零创建一个 Zepp OS 运动扩展（Workout Extension）：
- 目标手表型号：${targetDevice}
- 功能需求：${targetIdea}

请严格按以下 4 个步骤执行：
1. 检查本地环境：运行 \`node -v\`（要求 >= 18）和 \`zeus -v\`；若缺少 Zeus CLI，先运行 \`npm i -g @zeppos/zeus-cli\`。
2. 查询设备真值：读取 https://docs.zepp.com/devices.json ，确认 ${targetDevice} 的 \`deviceSource\`、屏幕形状/分辨率与精确 \`API_LEVEL\`（运动扩展 \`data-widget\` 要求 \`API_LEVEL >= 3.6\`，请确保 \`runtime.apiVersion\` 设为 \`3.6.0\`，如设备低于 3.6 请提前说明限制）。
3. 加载官方契约与文档：阅读 https://docs.zepp.com/llms.txt 及其中的运动扩展文档切片（\`guides-workout-extension.md\` 与 \`@zos-app-access.md\`），并按 https://docs.zepp.com/schemas/app.schema.json 校验 \`app.json\`（含 \`data-widget\` 的 \`extType\` / \`subType\`）。
4. 非交互建项、编码并验证打包：
   - 运行 \`zeus create my-workout-ext --appType workout_extension --template Empty\`（避免交互式卡住终端）；
   - 按目标机型分辨率更新 \`app.json\` 的 \`targets\` 与 \`minVersion: "3.6.0"\`，实现 \`DataWidget\` 视图并注意释放监听；
   - 运行 \`zeus build\` 确认生成可运行的 \`.zab\` 安装包且零报错。`;
      }
      if (track === 'watchface') {
        return `请帮我从零创建一个 Zepp OS JS 代码表盘（Watchface）：
- 目标手表型号：${targetDevice}
- 功能需求：${targetIdea}

请严格按以下 4 个步骤执行：
1. 检查本地环境：运行 \`node -v\`（要求 >= 18）和 \`zeus -v\`；若缺少 Zeus CLI，先运行 \`npm i -g @zeppos/zeus-cli\`。
2. 查询设备真值：读取 https://docs.zepp.com/devices.json ，确认 ${targetDevice} 的 \`deviceSource\`、屏幕形状、分辨率与 \`API_LEVEL\`。
3. 加载官方契约与文档：阅读 https://docs.zepp.com/llms.txt 及表盘切片文档，按 https://docs.zepp.com/schemas/app.schema.json 校验 \`app.json\`。代码表盘请严格使用已验证的 \`WatchFace()\` + \`hmUI\` + 显式三态 \`show_level\`（\`ONLY_NORMAL\` / \`ONLY_AOD\`）+ \`hmSensor.id.TIME\`（避免使用 \`createTimer\` 轮询，也不要混入未确认支持表盘的 \`@zos/*\` 模块）。
4. 直接生成项目、编码并验证打包：
   - 直接生成 \`app.json\`（\`appType: "watchface"\`）、\`watchface/index.js\` 与必要图片资源，适配目标设备的 \`deviceSource\` 与分辨率（避免交互式 CLI 提示）；
   - 实现正常亮屏与低功耗 AOD 息屏视图并配对清理监听器；
   - 运行 \`zeus build\` 确认生成可运行的 \`.zab\` 安装包且零报错。`;
      }
      return `请帮我从零创建一个 Zepp OS 小程序（Mini Program）：
- 目标手表型号：${targetDevice}
- 功能需求：${targetIdea}

请严格按以下 4 个步骤执行：
1. 检查本地环境：运行 \`node -v\`（要求 >= 18）和 \`zeus -v\`；若缺少 Zeus CLI，先运行 \`npm i -g @zeppos/zeus-cli\`。
2. 查询设备真值与代际分档：读取 https://docs.zepp.com/devices.json ，查出 ${targetDevice} 的 \`deviceSource\`、屏幕形状/分辨率与精确 \`API_LEVEL\`：
   - \`API_LEVEL >= 3.6\`：使用 \`@zos/*\` + \`@zeppos/zml\`（纯表端 \`minVersion: "3.0.0"\`，含伴生服务 \`minVersion: "3.6.0"\`）；
   - \`API_LEVEL 3.0 ~ 3.5\`：使用 \`@zos/*\` 模块化 API；
   - \`API_LEVEL 2.0 / 2.1\`：使用 \`@zos/*\` ESM 模块化 API（不含 \`App Service\` 与 \`configVersion: "v3"\` 的 \`st/sr\` 适配）；
   - \`API_LEVEL 1.0\`：使用旧版 \`hm*\` 全局 API（严禁与 \`@zos/*\` 混用）。
3. 加载官方契约与文档：阅读 https://docs.zepp.com/llms.txt 及对应模块 \`.md\` 切片；按 https://docs.zepp.com/schemas/app.schema.json 校验 \`app.json\`；若包含伴生服务或设置页，同时参考 https://docs.zepp.com/typings/app-side.d.ts 与 https://docs.zepp.com/typings/setting.d.ts 。
4. 非交互建项、编码并验证打包：
   - \`v3+\` 目标运行 \`zeus create my-zepp-app --appType app --apilevel 4.0 --template Hello_World\`（避免交互式卡住终端）；\`1.0 / 2.0\` 目标请直接按对应规范生成工程文件；
   - 按目标设备更新 \`app.json\` 的 \`targets\` 与 \`minVersion\`，实现功能并确保传感器/文件/定时器成对释放；
   - 运行 \`zeus build\` 确认生成可运行的 \`.zab\` 安装包且零报错。`;
    },
  },
  en: {
    tabs: [
      { id: 'miniApp', label: 'Mini Program', badge: 'Recommended' },
      { id: 'workout', label: 'Workout Extension', badge: 'data-widget' },
      { id: 'watchface', label: 'Watchface Code', badge: 'WatchFace()' },
    ],
    defaults: {
      miniApp: {
        device: 'Amazfit Balance 3',
        idea: "a Water Log Mini Program that logs a glass of water on tap, shows today's total count, and persists data locally on the watch",
      },
      workout: {
        device: 'Amazfit T-Rex 3',
        idea: 'a live running data dashboard showing heart rate, pace, and distance in large high-contrast type with high-HR highlighting',
      },
      watchface: {
        device: 'Amazfit Active 2 (Round)',
        idea: 'a minimal digital JS watchface showing time, date, and steps in normal mode and a low-power time-only layout in AOD',
      },
    },
    watchfaceNoticePrefix: 'If you do not need custom JS logic, use the zero-code ',
    watchfaceNoticeLink: 'Watchface Maker',
    watchfaceNoticeSuffix: ' to design and export watch faces visually.',
    deviceLabel: 'Target watch model',
    devicePlaceholder: 'e.g., Amazfit Balance 3',
    ideaLabel: 'What I want to build',
    ideaPlaceholder: 'Describe your app idea in one sentence',
    resetLabel: 'Reset example',
    promptTitle: 'Copy and paste into your AI coding assistant to build',
    copyLabel: 'Copy AI Prompt',
    copiedLabel: 'Copied ✓',
    buildPrompt: (track, device, idea) => {
      const targetDevice = device.trim() || 'Amazfit Balance 3';
      const targetIdea = idea.trim() || 'a clean Zepp OS starter app';
      if (track === 'workout') {
        return `Please build a Zepp OS Workout Extension from scratch:
- Target watch model: ${targetDevice}
- Goal: ${targetIdea}

Follow these 4 deterministic steps:
1. Check environment: run \`node -v\` (require >= 18) and \`zeus -v\`. If Zeus CLI is missing, run \`npm i -g @zeppos/zeus-cli\`.
2. Resolve device truth: fetch https://docs.zepp.com/devices.json to look up ${targetDevice} (\`deviceSource\`, screen shape/resolution, and exact \`API_LEVEL\`). Workout Extensions (\`data-widget\`) require \`API_LEVEL >= 3.6\` (\`minVersion: "3.6.0"\`); let me know immediately if the device is below 3.6.
3. Load official contracts & docs: read https://docs.zepp.com/llms.txt plus the Workout Extension slices (\`guides-workout-extension.md\` and \`@zos-app-access.md\`), and validate \`app.json\` (\`data-widget\`, \`extType\`, \`subType\`) against https://docs.zepp.com/schemas/app.schema.json .
4. Non-interactive scaffold, implement & verify build:
   - Run \`zeus create my-workout-ext --appType workout_extension --template Empty\` (avoids blocking interactive prompts);
   - Update \`app.json\` \`targets\` and \`runtime.apiVersion\` (\`3.6.0\`) for ${targetDevice}, implement the \`DataWidget\` view with proper listener cleanup;
   - Run \`zeus build\` and confirm a \`.zab\` package builds with zero errors.`;
      }
      if (track === 'watchface') {
        return `Please build a Zepp OS JS Watchface from scratch:
- Target watch model: ${targetDevice}
- Goal: ${targetIdea}

Follow these 4 deterministic steps:
1. Check environment: run \`node -v\` (require >= 18) and \`zeus -v\`. If Zeus CLI is missing, run \`npm i -g @zeppos/zeus-cli\`.
2. Resolve device truth: fetch https://docs.zepp.com/devices.json to look up ${targetDevice} (\`deviceSource\`, screen shape, resolution, and \`API_LEVEL\`).
3. Load official contracts & docs: read https://docs.zepp.com/llms.txt and the watchface slices, and validate \`app.json\` against https://docs.zepp.com/schemas/app.schema.json . Use verified \`WatchFace()\` + \`hmUI\` + explicit 3-state \`show_level\` (\`ONLY_NORMAL\` / \`ONLY_AOD\`) + \`hmSensor.id.TIME\` (avoid \`createTimer\` polling and unconfirmed \`@zos/*\` watchface imports).
4. Generate files directly, implement & verify build:
   - Write \`app.json\` (\`appType: "watchface"\`), \`watchface/index.js\`, and required assets directly for ${targetDevice}'s \`deviceSource\` and resolution (avoiding interactive CLI prompts);
   - Implement both normal and low-power AOD views with paired cleanup;
   - Run \`zeus build\` and confirm a \`.zab\` package builds with zero errors.`;
      }
      return `Please build a Zepp OS Mini Program from scratch:
- Target watch model: ${targetDevice}
- Goal: ${targetIdea}

Follow these 4 deterministic steps:
1. Check environment: run \`node -v\` (require >= 18) and \`zeus -v\`. If Zeus CLI is missing, run \`npm i -g @zeppos/zeus-cli\`.
2. Resolve device truth & API tier: fetch https://docs.zepp.com/devices.json to look up ${targetDevice} (\`deviceSource\`, screen shape/resolution, and exact \`API_LEVEL\`):
   - \`API_LEVEL >= 3.6\`: use \`@zos/*\` + \`@zeppos/zml\` (\`minVersion: "3.0.0"\` standalone, \`"3.6.0"\` if companion);
   - \`API_LEVEL 3.0 ~ 3.5\`: use modular \`@zos/*\` APIs;
   - \`API_LEVEL 2.0 / 2.1\`: use modular \`@zos/*\` ESM APIs (no \`App Service\` or \`configVersion: "v3"\` \`st/sr\` adaptation);
   - \`API_LEVEL 1.0\`: use legacy \`hm*\` globals (never mix \`hm*\` and \`@zos/*\`).
3. Load official contracts & docs: read https://docs.zepp.com/llms.txt and the matching module \`.md\` slices; validate \`app.json\` against https://docs.zepp.com/schemas/app.schema.json ; reference https://docs.zepp.com/typings/app-side.d.ts or https://docs.zepp.com/typings/setting.d.ts if adding companion Side Service or Settings UI.
4. Non-interactive scaffold, implement & verify build:
   - For \`v3+\` targets, run \`zeus create my-zepp-app --appType app --apilevel 4.0 --template Hello_World\` (avoids blocking interactive prompts); for \`1.0 / 2.0\` targets, generate the project files directly;
   - Update \`app.json\` \`targets\` and \`minVersion\` for ${targetDevice}, implement the feature with paired lifecycle/sensor/file cleanup;
   - Run \`zeus build\` and confirm a \`.zab\` package builds with zero errors.`;
    },
  },
};

export default function QuickStartAi({ locale = 'en' }) {
  const cfg = TRACK_CONFIG[locale] || TRACK_CONFIG.en;
  const [track, setTrack] = useState('miniApp');
  const [device, setDevice] = useState(cfg.defaults.miniApp.device);
  const [customIdea, setCustomIdea] = useState('');
  const [copied, setCopied] = useState(false);

  const activeIdea = customIdea.trim() ? customIdea : cfg.defaults[track].idea;
  const promptText = cfg.buildPrompt(track, device, activeIdea);

  const handleSelectTrack = (nextTrack) => {
    setTrack(nextTrack);
    setDevice(cfg.defaults[nextTrack].device);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(promptText);
      } else {
        const el = document.createElement('textarea');
        el.value = promptText;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.root}>
      <div className={styles.tabRow} role="tablist" aria-label="Zepp OS development tracks">
        {cfg.tabs.map((tab) => {
          const isActive = tab.id === track;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={isActive ? `${styles.tabBtn} ${styles.tabBtnActive}` : styles.tabBtn}
              onClick={() => handleSelectTrack(tab.id)}
            >
              <span>{tab.label}</span>
              <span className={styles.tabBadge}>{tab.badge}</span>
            </button>
          );
        })}
      </div>

      {track === 'watchface' && (
        <div className={styles.watchfaceTip}>
          <span>
            {cfg.watchfaceNoticePrefix}
            <a href="https://watchface.zepp.com/" target="_blank" rel="noopener noreferrer">
              {cfg.watchfaceNoticeLink}
            </a>
            {cfg.watchfaceNoticeSuffix}
          </span>
        </div>
      )}

      <div className={styles.controlsCard}>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel} htmlFor={`qs-device-${locale}`}>
            {cfg.deviceLabel}
          </label>
          <input
            id={`qs-device-${locale}`}
            type="text"
            className={styles.textInput}
            value={device}
            placeholder={cfg.devicePlaceholder}
            onChange={(e) => setDevice(e.target.value)}
          />
          <div className={styles.pillRow}>
            {QUICK_DEVICES.map((model) => {
              const active = device.trim().toLowerCase() === model.toLowerCase();
              return (
                <button
                  key={model}
                  type="button"
                  className={active ? `${styles.pillBtn} ${styles.pillBtnActive}` : styles.pillBtn}
                  onClick={() => setDevice(model)}
                >
                  {model}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <div className={styles.labelRow}>
            <label className={styles.fieldLabel} htmlFor={`qs-idea-${locale}`}>
              {cfg.ideaLabel}
            </label>
            {customIdea.trim() && (
              <button type="button" className={styles.resetLink} onClick={() => setCustomIdea('')}>
                {cfg.resetLabel}
              </button>
            )}
          </div>
          <input
            id={`qs-idea-${locale}`}
            type="text"
            className={styles.textInput}
            value={customIdea}
            placeholder={cfg.defaults[track].idea}
            onChange={(e) => setCustomIdea(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.promptPanel}>
        <div className={styles.promptHeader}>
          <span className={styles.promptTitle}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m4 6 6 6-6 6m10 0h6" />
            </svg>
            {cfg.promptTitle}
          </span>
          <button type="button" className={styles.copyBtn} onClick={handleCopy}>
            {copied ? cfg.copiedLabel : cfg.copyLabel}
          </button>
        </div>
        <pre className={styles.promptBody}>
          <code>{promptText}</code>
        </pre>
        <div className={styles.toolBadgeRow}>
          {AI_TOOLS.map((tool) => (
            <span key={tool} className={styles.toolBadge}>
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
