import React, { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.scss';

const COPY = {
  'zh-cn': {
    heroTitle: 'Zepp OS 简介',
    bannerAlt: 'Zepp OS — Connect Health With You',
    heroLead:
      'Zepp OS 是面向智能穿戴设备的健康管理操作系统，上层提供轻量级 JavaScript 开发框架。跟随本文档，你可以为搭载 Zepp OS 的设备（如 Amazfit Balance 3、Amazfit T-Rex 3、Amazfit Active 2 等）构建小程序、表盘、运动扩展与自定义键盘。',
    primaryCta: '快速上手',
    secondaryCta: '成为 Zepp OS 开发者',
    linkApi52: 'API_LEVEL 5.2 新特性',
    linkDevices: '支持设备列表',
    metrics: [
      { value: '1,000+', label: 'Amazfit Balance 3 可用小程序（截至 2026 年末）' },
      { value: '5,000+', label: '表盘生态（截至 2026 年末）' },
      { value: '61M+', label: '小程序累计下载（FY2025 年报）' },
    ],
    aiTitle: 'AI 辅助开发',
    aiSubtitle:
      '官方已在 GitHub 开源 Agent Skills，并配套提供 llms.txt 索引、Schema、设备矩阵与类型声明，可直接接入 Agent 工具（如 Claude Code、Codex）检索 @zos/* 接口与机型参数，避免新旧版本 API 混用。',
    skillsTitle: '官方 Agent Skills（zepp-health/zeppos-skills）',
    skillsRepoLabel: 'GitHub 仓库',
    skillsRepoHref: 'https://github.com/zepp-health/zeppos-skills',
    skillsDesc:
      '一条命令安装 4 个官方 Skill（zeppos-mini-program、zeppos-workout-extension、zeppos-watchface-code、zeppos-bridge），内置 API_LEVEL 选型路由、发布前检查脚本与真机/模拟器调试工作流。',
    skillsCommand: 'npx skills add zepp-health/zeppos-skills',
    contractHeader: '机器可读索引与类型契约',
    contracts: [
      { key: 'llms', path: '/llms.txt', desc: '全站索引，按赛道与模块拆分的纯净 Markdown 文档' },
      { key: 'llmsFull', path: '/llms-full.txt', desc: '小程序全栈单文件汇总（设备端 @zos/*、伴生/设置页、ZML、运动扩展与示例；表盘资料由独立切片提供）' },
      { key: 'appSchema', path: '/schemas/app.schema.json', desc: 'app.json 官方 JSON Schema（校验与编辑器补全）' },
      { key: 'devices', path: '/devices.json', desc: '已发布机型 deviceSource、分辨率与 API_LEVEL 矩阵' },
      { key: 'appSideDts', path: '/typings/app-side.d.ts', desc: '伴生服务（Side Service）独立 TypeScript 类型声明' },
      { key: 'settingDts', path: '/typings/setting.d.ts', desc: '设置应用（Settings App）独立 TypeScript 类型声明' },
    ],
    promptLabel: '示例提示词（Claude Code / Codex）',
    copyLabel: '复制',
    copiedLabel: '已复制',
    promptText:
      '请先阅读 https://docs.zepp.com/llms.txt 和 https://docs.zepp.com/devices.json，使用 @zos/* API 为 Amazfit Balance 3 创建一个记录每日喝水杯数的 Zepp OS 小程序，点击按钮累加并将数据保存在手表本地。',
    tracksTitle: '开发形态',
    tracksSubtitle: '四类开放形态均基于官方文档与官方示例项目，按目标机型的 API_LEVEL 选用对应接口。',
    tracks: [
      {
        key: 'miniApp',
        meta: 'API_LEVEL 3.0+ · @zos/*',
        title: '小程序',
        desc: '调用腕上传感器、界面控件与通信能力，如官方 Osmo Action 蓝牙遥控、ToDoList 与 Calories 示例。',
        alt: '官方 Osmo Action GPS 蓝牙遥控器小程序界面',
        links: [
          { label: '快速上手', to: '/docs/guides/quick-start/' },
          { label: '官方示例', to: '/docs/samples/' },
          { label: 'app.json 配置', to: '/docs/reference/app-json/' },
        ],
      },
      {
        key: 'watchface',
        contain: true,
        meta: 'Watchface Maker / JS',
        title: '表盘',
        desc: '通过 Watchface Maker 可视化工具设计导出，或编写 JS 代码定制时间、健康数据与息屏显示（如官方 Timer、Color World 示例）。',
        alt: '官方 Timer 计时器示例表盘界面',
        links: [
          { label: '表盘快速开始', to: '/docs/watchface/watchface-quick-start/' },
          { label: '制作工具', to: '/docs/guides/tools/watchface/' },
          { label: '设计规范', to: '/docs/designs/customization/watchface/' },
        ],
      },
      {
        key: 'workout',
        meta: 'API_LEVEL 3.6+ · data-widget',
        title: '运动扩展',
        desc: '以插件形式向系统原生「运动」应用添加自定义数据页，实时读取并展示心率、配速与距离等指标。',
        alt: '官方文档中的运动扩展自定义数据页示例',
        links: [
          { label: '功能介绍', to: '/docs/guides/workout-extension/intro/' },
          { label: '快速开始', to: '/docs/guides/workout-extension/quick-start/' },
        ],
      },
      {
        key: 'keyboard',
        meta: 'API_LEVEL 4.2+',
        title: '自定义键盘',
        desc: '开发集成至系统输入法菜单的自定义键盘控件（如官方 T9 Keyboard 示例），支持按键布局、候选词与多语种输入。',
        alt: '官方 T9 Keyboard 自定义键盘示例界面',
        links: [
          { label: '功能介绍', to: '/docs/guides/keyboard/intro/' },
          { label: '快速开始', to: '/docs/guides/keyboard/quick-start/' },
        ],
      },
    ],
    connectTitle: '连接蓝牙与网络服务',
    connectSubtitle: '小程序除本地传感器外，可直连兼容低功耗蓝牙外设，或经由手机伴生服务访问互联网接口。',
    connectCards: [
      {
        title: '连接蓝牙外设（Bluetooth LE）',
        desc: '手表端通过 @zos/ble（BLE Central）扫描并直连心率带、温湿度传感器、运动相机等兼容低功耗蓝牙外设，同时通过蓝牙与配对手机端低功耗通信。',
        links: [
          { label: 'BLE 蓝牙外设指南', to: '/docs/guides/framework/device/ble-central/' },
          { label: '@zos/ble 接口参考', to: '/docs/reference/device-app-api/newAPI/ble/mstStartScan/' },
        ],
      },
      {
        title: '访问网络服务（Side Service & ZML）',
        desc: '手表端经由手机 Zepp App 内的伴生服务（Side Service）调用 Fetch API 请求 HTTPS 服务，并通过 @zeppos/zml 与设置应用（Settings App）同步数据与配置。',
        links: [
          { label: '小程序整体架构', to: '/docs/guides/architecture/arc/' },
          { label: '伴生服务介绍', to: '/docs/guides/framework/side-service/intro/' },
          { label: 'Fetch API 参考', to: '/docs/reference/side-service-api/fetch/' },
        ],
      },
    ],
    workflowTitle: '开发工具与发布流程',
    workflowSubtitle: '使用 JavaScript 开发，工具链支持 Windows、macOS 与 Linux。',
    onboardStage: {
      title: '1. 账号与版本选型',
      desc: '使用统一 Zepp 账号完成准备并开启 Zepp App 开发者模式，按目标机型选定 API_LEVEL。个人开发者全球免费注册；企业开发者认证目前仅限中国大陆。',
      links: [
        { label: '成为 Zepp OS 开发者', to: '/docs/guides/become-developer/' },
        { label: '版本选型', to: '/docs/guides/version-info/version-choose/' },
      ],
    },
    stages: [
      {
        title: '2. 创建与构建',
        imgKey: 'toolCli',
        alt: 'Zeus CLI 命令行创建小程序项目界面',
        desc: '使用 Zeus CLI 创建和构建小程序项目，或使用 Watchface Maker 设计表盘。',
        links: [
          { label: 'Zeus CLI', to: '/docs/guides/tools/cli/' },
          { label: '示例仓库', href: 'https://github.com/zepp-health/zeppos-samples' },
        ],
      },
      {
        title: '3. 模拟与真机调试',
        imgKey: 'toolSim',
        contain: true,
        alt: 'Zepp OS 模拟器调试界面',
        desc: '在 Zepp OS 模拟器调试多机型界面与日志，或使用 Zepp App 扫码真机预览。',
        links: [
          { label: '模拟器指南', to: '/docs/guides/tools/simulator/' },
          { label: '真机预览', to: '/docs/guides/quick-start/preview/' },
        ],
      },
      {
        title: '4. 提审与发布',
        imgKey: 'toolConsole',
        alt: 'Zepp 开发者控制台提审界面',
        desc: '在开发者控制台（console.zepp.com）注册 appId、上传 .zab 包并提交审核。',
        links: [
          { label: '小程序发布', to: '/docs/distribute/' },
          { label: '表盘发布', to: '/docs/distribute/watchface/' },
        ],
      },
    ],
    dataTitle: '接入 Zepp 用户健康与运动数据',
    dataSubtitle: '面向外部应用、平台或服务端的 Zepp 服务端健康数据授权接入（区别于手表端本地实时传感器读取）。',
    dataLead:
      '如果业务需要获取用户在 Zepp 服务端的健康与运动数据，可通过 Zepp Open Platform（devopen.zepp.com）申请接入。穿戴设备数据同步至 Zepp App 与 Zepp 服务端后，经用户 OAuth 2.0 授权，通过 REST API 与 Webhook 向接入方提供数据。',
    dataTypesLabel: '支持数据类型：',
    dataTypesText: '运动与活动记录、睡眠、心率、HRV、血氧（SpO₂）等。',
    dataStepsLabel: '接入流程：',
    dataSteps: [
      '1. 注册开发者账号',
      '2. 完成企业认证',
      '3. 创建应用',
      '4. 申请数据权限',
      '5. 获取 API 凭证',
    ],
    dataLinks: [
      { label: '开放平台接入说明', to: '/docs/distribute/open-platform/' },
      { label: 'Zepp Open Platform 介绍', href: 'https://devopen.zepp.com/docs/getting-started/introduction' },
      { label: '合作伙伴接入指南', href: 'https://devopen.zepp.com/docs/getting-started/partner-onboarding' },
      { label: 'OAuth 2.0 授权说明', href: 'https://devopen.zepp.com/docs/authentication/oauth2-overview' },
      { label: '接入咨询：open-api-support@zepp.com', href: 'mailto:open-api-support@zepp.com' },
    ],
    showcaseTitle: '社区获奖与代表作品',
    showcaseSubtitle: '来自全球社区开发者的历届 Hackathon 获奖作品与代表性应用。',
    showcase: [
      { key: 'scZhue', name: 'zhue', tag: '2025 Hackathon 获奖', desc: '局域网按房间控制 Philips Hue 灯光。' },
      { key: 'scHa', name: 'HA Companion', tag: '2024 Hackathon 获奖', desc: '腕上控制 Home Assistant 设备。' },
      { key: 'scBadminton', name: 'BadmintonScorer', tag: '2025 Hackathon 获奖', desc: '羽毛球比赛抬腕即时记分。' },
      { key: 'scNav', name: 'Navigation Wear', tag: 'Hackathon 获奖', desc: '同步手机实时转向导航提示。' },
      { key: 'scRace', name: 'RaceCar', tag: '月度开发者作品', desc: '在圆形表盘上畅玩赛车小游戏。' },
      { key: 'scHourly', name: 'Hourly alarm', tag: '效率工具', desc: '腕上设置整点与周期提醒。' },
    ],
    footerLabel: '常用入口：',
    footerAria: '常用资源入口',
    footerLinks: [
      { label: '开发者社区', to: '/docs/guides/community/' },
      { label: '设计规范', to: '/docs/designs/' },
      { label: '开发者控制台', href: 'https://console.zepp.com/' },
      { label: '常见问题 FAQ', to: '/docs/guides/faq/' },
    ],
  },
  en: {
    heroTitle: 'Introduction to Zepp OS',
    bannerAlt: 'Zepp OS — Connect Health With You',
    heroLead:
      'Zepp OS is a health-focused operating system for smart wearables with a lightweight JavaScript development framework. Follow this documentation to build Mini Programs, Watch Faces, Workout Extensions, and Custom Keyboards for Zepp OS devices such as Amazfit Balance 3, Amazfit T-Rex 3, and Amazfit Active 2.',
    primaryCta: 'Quick Start',
    secondaryCta: 'Become a Zepp OS Developer',
    linkApi52: 'API_LEVEL 5.2 New Features',
    linkDevices: 'Supported Devices',
    metrics: [
      { value: '1,000+', label: 'Mini Programs on Amazfit Balance 3 (as of end of 2026)' },
      { value: '5,000+', label: 'Watch faces in the Zepp App (as of end of 2026)' },
      { value: '61M+', label: 'Mini Program downloads (FY2025 Form 20-F)' },
    ],
    aiTitle: 'AI-Assisted Development',
    aiSubtitle:
      'Install the official Agent Skills from GitHub alongside llms.txt indexes, structured schemas, device specs, and TypeScript declarations so coding agents (such as Claude Code and Codex) can retrieve accurate @zos/* APIs and device parameters without version mix-ups.',
    skillsTitle: 'Official Agent Skills (zepp-health/zeppos-skills)',
    skillsRepoLabel: 'GitHub Repo',
    skillsRepoHref: 'https://github.com/zepp-health/zeppos-skills',
    skillsDesc:
      'Install four official skills (zeppos-mini-program, zeppos-workout-extension, zeppos-watchface-code, and zeppos-bridge) in one command for API_LEVEL routing, pre-publish checks, and Simulator/watch preview workflows.',
    skillsCommand: 'npx skills add zepp-health/zeppos-skills',
    contractHeader: 'Machine-Readable Indexes & Contracts',
    contracts: [
      { key: 'llms', path: '/llms.txt', desc: 'Site-wide index of clean Markdown files organized by track and module' },
      { key: 'llmsFull', path: '/llms-full.txt', desc: 'Mini Program full-stack single-file bundle (@zos/* Device APIs, Side/Settings, ZML, Workout & Samples; Watchface docs are in separate slices)' },
      { key: 'appSchema', path: '/schemas/app.schema.json', desc: 'Official JSON Schema for app.json validation and autocomplete' },
      { key: 'devices', path: '/devices.json', desc: 'Released device matrix: deviceSource, resolution, and API_LEVEL' },
      { key: 'appSideDts', path: '/typings/app-side.d.ts', desc: 'Standalone TypeScript declarations for Side Service' },
      { key: 'settingDts', path: '/typings/setting.d.ts', desc: 'Standalone TypeScript declarations for Settings App' },
    ],
    promptLabel: 'Example Prompt (Claude Code / Codex)',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    promptText:
      'Read https://docs.zepp.com/llms.txt and https://docs.zepp.com/devices.json first, then use @zos/* APIs to build a Zepp OS mini app for Amazfit Balance 3 that logs daily water glasses with one tap and saves the count locally on the watch.',
    tracksTitle: 'What You Can Build',
    tracksSubtitle: 'Four development tracks backed by official guides and sample projects, gated by target device API_LEVEL.',
    tracks: [
      {
        key: 'miniApp',
        meta: 'API_LEVEL 3.0+ · @zos/*',
        title: 'Mini Programs',
        desc: 'Use watch sensors, UI widgets, and connectivity APIs—illustrated by official Osmo Action GPS remote, ToDoList, and Calories samples.',
        alt: 'Official Osmo Action GPS Bluetooth Remote Controller Mini Program interface',
        links: [
          { label: 'Quick Start', to: '/docs/guides/quick-start/' },
          { label: 'Samples', to: '/docs/samples/' },
          { label: 'app.json', to: '/docs/reference/app-json/' },
        ],
      },
      {
        key: 'watchface',
        contain: true,
        meta: 'Watchface Maker / JS',
        title: 'Watch Faces',
        desc: 'Design visually in Watchface Maker or write JS code for hands, health metrics, and AOD views (such as official Timer and Color World samples).',
        alt: 'Official Timer sample watch face',
        links: [
          { label: 'Quick Start', to: '/docs/watchface/watchface-quick-start/' },
          { label: 'Watchface Maker', to: '/docs/guides/tools/watchface/' },
          { label: 'Design Specs', to: '/docs/designs/customization/watchface/' },
        ],
      },
      {
        key: 'workout',
        meta: 'API_LEVEL 3.6+ · data-widget',
        title: 'Workout Extensions',
        desc: 'Extend the native Workout app with custom views that render live metrics such as heart rate, pace, and distance.',
        alt: 'Official Workout Extension custom data view sample',
        links: [
          { label: 'Overview', to: '/docs/guides/workout-extension/intro/' },
          { label: 'Quick Start', to: '/docs/guides/workout-extension/quick-start/' },
        ],
      },
      {
        key: 'keyboard',
        meta: 'API_LEVEL 4.2+',
        title: 'Custom Keyboards',
        desc: 'Build input widgets integrated into the system keyboard menu (such as the official T9 Keyboard sample) with custom layouts and predictions.',
        alt: 'Official T9 Keyboard sample interface',
        links: [
          { label: 'Overview', to: '/docs/guides/keyboard/intro/' },
          { label: 'Quick Start', to: '/docs/guides/keyboard/quick-start/' },
        ],
      },
    ],
    connectTitle: 'Bluetooth & Network Connectivity',
    connectSubtitle: 'Beyond on-device sensors, Mini Programs can connect directly to BLE accessories or call web services through the companion Side Service.',
    connectCards: [
      {
        title: 'Bluetooth Accessories (Bluetooth LE)',
        desc: 'Use @zos/ble (BLE Central) on the watch to scan and connect directly to compatible heart-rate straps, environmental sensors, and action cameras, or communicate with the paired phone over BLE.',
        links: [
          { label: 'BLE Central Guide', to: '/docs/guides/framework/device/ble-central/' },
          { label: '@zos/ble Reference', to: '/docs/reference/device-app-api/newAPI/ble/mstStartScan/' },
        ],
      },
      {
        title: 'Network Services (Side Service & ZML)',
        desc: 'Route HTTPS calls through Side Service inside the Zepp App using Fetch API, and sync data or user preferences between watch and Settings App with @zeppos/zml.',
        links: [
          { label: 'Architecture', to: '/docs/guides/architecture/arc/' },
          { label: 'Side Service Guide', to: '/docs/guides/framework/side-service/intro/' },
          { label: 'Fetch API Reference', to: '/docs/reference/side-service-api/fetch/' },
        ],
      },
    ],
    workflowTitle: 'Development & Publishing Workflow',
    workflowSubtitle: 'Develop in JavaScript with cross-platform tools for Windows, macOS, and Linux.',
    onboardStage: {
      title: '1. Account & Version Selection',
      desc: 'Set up your unified Zepp account, enable Developer Mode in the Zepp App, and pick your target API_LEVEL. Individual registration is free globally; Corporate Developer Certification is currently available in Mainland China only.',
      links: [
        { label: 'Become a Zepp OS Developer', to: '/docs/guides/become-developer/' },
        { label: 'Version Guide', to: '/docs/guides/version-info/version-choose/' },
      ],
    },
    stages: [
      {
        title: '2. Create & Build',
        imgKey: 'toolCli',
        alt: 'Zeus CLI creating a Mini Program project',
        desc: 'Scaffold and build Mini Programs with Zeus CLI, or design watch faces in Watchface Maker.',
        links: [
          { label: 'Zeus CLI', to: '/docs/guides/tools/cli/' },
          { label: 'Sample Repo', href: 'https://github.com/zepp-health/zeppos-samples' },
        ],
      },
      {
        title: '3. Simulate & Preview',
        imgKey: 'toolSim',
        contain: true,
        alt: 'Zepp OS Simulator debugging interface',
        desc: 'Debug layouts and logs on virtual devices in the Simulator, or scan a QR code in the Zepp App for live watch preview.',
        links: [
          { label: 'Simulator Guide', to: '/docs/guides/tools/simulator/' },
          { label: 'On-Device Preview', to: '/docs/guides/quick-start/preview/' },
        ],
      },
      {
        title: '4. Submit & Publish',
        imgKey: 'toolConsole',
        alt: 'Zepp Developer Console submission interface',
        desc: 'Register your appId in the Developer Console (console.zepp.com), upload your .zab package, and submit for review.',
        links: [
          { label: 'Submit an App', to: '/docs/distribute/' },
          { label: 'Submit a Watchface', to: '/docs/distribute/watchface/' },
        ],
      },
    ],
    dataTitle: 'Zepp User Health & Fitness Data Access',
    dataSubtitle: 'Authorized access to user health and fitness data on Zepp servers for external apps and backend services (separate from on-watch real-time sensor APIs).',
    dataLead:
      'If your app or platform needs access to user health and fitness data stored in Zepp servers, integrate through the Zepp Open Platform (devopen.zepp.com). Data syncs from Amazfit wearables through the Zepp App to Zepp servers and is shared via REST APIs and Webhooks after OAuth 2.0 user authorization.',
    dataTypesLabel: 'Available data: ',
    dataTypesText: 'Activities & workouts, sleep, heart rate, HRV, and blood oxygen (SpO₂).',
    dataStepsLabel: 'Onboarding steps: ',
    dataSteps: [
      '1. Create developer account',
      '2. Enterprise verification',
      '3. Register app',
      '4. Request data permissions',
      '5. Get API credentials',
    ],
    dataLinks: [
      { label: 'Open Platform Access Guide', to: '/docs/distribute/open-platform/' },
      { label: 'Zepp Open Platform Overview', href: 'https://devopen.zepp.com/docs/getting-started/introduction' },
      { label: 'Partner Onboarding', href: 'https://devopen.zepp.com/docs/getting-started/partner-onboarding' },
      { label: 'OAuth 2.0 Authorization', href: 'https://devopen.zepp.com/docs/authentication/oauth2-overview' },
      { label: 'open-api-support@zepp.com', href: 'mailto:open-api-support@zepp.com' },
    ],
    showcaseTitle: 'Community Award Winners & Showcase',
    showcaseSubtitle: 'Hackathon winners and representative apps built by developers in the Zepp OS community.',
    showcase: [
      { key: 'scZhue', name: 'zhue', tag: '2025 Hackathon Winner', desc: 'Control Philips Hue lights by room over LAN.' },
      { key: 'scHa', name: 'HA Companion', tag: '2024 Hackathon Winner', desc: 'Control Home Assistant devices from the wrist.' },
      { key: 'scBadminton', name: 'BadmintonScorer', tag: '2025 Hackathon Winner', desc: 'Keep badminton match scores on the watch.' },
      { key: 'scNav', name: 'Navigation Wear', tag: 'Hackathon Winner', desc: 'View turn-by-turn directions from your phone.' },
      { key: 'scRace', name: 'RaceCar', tag: 'Developer of the Month', desc: 'Lightweight racing game on round displays.' },
      { key: 'scHourly', name: 'Hourly alarm', tag: 'Utilities', desc: 'Set recurring hourly reminders on the watch.' },
    ],
    footerLabel: 'Resources:',
    footerAria: 'Developer resources',
    footerLinks: [
      { label: 'Developer Community', to: '/docs/guides/community/' },
      { label: 'Design Specs', to: '/docs/designs/' },
      { label: 'Developer Console', href: 'https://console.zepp.com/' },
      { label: 'FAQ', to: '/docs/guides/faq/' },
    ],
  },
};

function ActionLink({ item, className }) {
  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
        {item.label}
      </a>
    );
  }
  return (
    <Link to={item.to} className={className}>
      {item.label}
    </Link>
  );
}

export default function IntroLanding({ locale = 'en' }) {
  const c = COPY[locale] || COPY.en;
  const [copiedKey, setCopiedKey] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const assets = {
    welcomeBanner: useBaseUrl('/img/welcome.png'),
    miniApp: useBaseUrl('/img/intro/track-mini-app.png'),
    watchface: useBaseUrl('/img/sample/watchface/timer.png'),
    workout: useBaseUrl('/img/intro/track-workout.png'),
    keyboard: useBaseUrl('/img/docs/keyboard/t9.png'),
    toolCli: useBaseUrl('/img/intro/tool-zeus-cli.jpg'),
    toolSim: useBaseUrl('/img/intro/tool-simulator.jpg'),
    toolConsole: useBaseUrl('/img/intro/tool-console.jpg'),
    scZhue: useBaseUrl('/img/intro/showcase-zhue.png'),
    scHa: useBaseUrl('/img/intro/showcase-ha.png'),
    scBadminton: useBaseUrl('/img/intro/showcase-badminton.png'),
    scNav: useBaseUrl('/img/intro/showcase-nav.png'),
    scRace: useBaseUrl('/img/intro/showcase-race.png'),
    scHourly: useBaseUrl('/img/intro/showcase-hourly.png'),
    llms: useBaseUrl('/llms.txt'),
    llmsFull: useBaseUrl('/llms-full.txt'),
    appSchema: useBaseUrl('/schemas/app.schema.json'),
    devices: useBaseUrl('/devices.json'),
    appSideDts: useBaseUrl('/typings/app-side.d.ts'),
    settingDts: useBaseUrl('/typings/setting.d.ts'),
  };

  const handleCopyText = async (key, text) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const el = document.createElement('textarea');
        el.value = text;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        try {
          el.select();
          const ok = document.execCommand('copy');
          if (!ok) {
            throw new Error('copy_failed');
          }
        } finally {
          document.body.removeChild(el);
        }
      }
      setCopiedKey(key);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className={styles.root}>
      {/* Hero / Introduction */}
      <header className={styles.hero}>
        <div className={styles.sloganBanner}>
          <img src={assets.welcomeBanner} alt={c.bannerAlt} className={styles.sloganImg} />
        </div>

        <div className={styles.heroCopy}>
          <h1 className={styles.heroTitle}>{c.heroTitle}</h1>
          <p className={styles.heroLead}>{c.heroLead}</p>
          <div className={styles.actionRow}>
            <Link to="/docs/guides/quick-start/" className={styles.textLink}>
              {c.primaryCta}
            </Link>
            <span className={styles.linkDot} aria-hidden="true">·</span>
            <Link to="/docs/guides/become-developer/" className={styles.textLink}>
              {c.secondaryCta}
            </Link>
            <span className={styles.linkDot} aria-hidden="true">·</span>
            <Link to="/docs/guides/version-info/new-features-52/" className={styles.textLink}>
              {c.linkApi52}
            </Link>
            <span className={styles.linkDot} aria-hidden="true">·</span>
            <Link to="/docs/reference/related-resources/device-list/" className={styles.textLink}>
              {c.linkDevices}
            </Link>
          </div>
        </div>

        <div className={styles.metricsStrip}>
          {c.metrics.map((m) => (
            <div key={m.value} className={styles.metricItem}>
              <strong className={styles.metricValue}>{m.value}</strong>
              <span className={styles.metricLabel}>{m.label}</span>
            </div>
          ))}
        </div>
      </header>

      {/* 1. AI-Assisted Development */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{c.aiTitle}</h2>
          <p className={styles.sectionSubtitle}>{c.aiSubtitle}</p>
        </div>

        <div className={styles.skillsCard}>
          <div className={styles.skillsHeader}>
            <span className={styles.skillsTitle}>{c.skillsTitle}</span>
            <a
              href={c.skillsRepoHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.textLink}
            >
              {c.skillsRepoLabel}
            </a>
          </div>
          <p className={styles.skillsDesc}>{c.skillsDesc}</p>
          <div className={styles.skillsCmdRow}>
            <code className={styles.skillsCmd}>{c.skillsCommand}</code>
            <button
              type="button"
              className={styles.copyBtn}
              onClick={() => handleCopyText('skills', c.skillsCommand)}
            >
              {copiedKey === 'skills' ? c.copiedLabel : c.copyLabel}
            </button>
          </div>
        </div>

        <div className={styles.aiGrid}>
          <div className={styles.contractCard}>
            <div className={styles.contractHeader}>{c.contractHeader}</div>
            <div className={styles.contractList}>
              {c.contracts.map((item) => (
                <a
                  key={item.key}
                  href={assets[item.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contractRow}
                >
                  <span className={styles.contractPath}>{item.path}</span>
                  <span className={styles.contractDesc}>{item.desc}</span>
                </a>
              ))}
            </div>
          </div>

          <div className={styles.promptPanel}>
            <div className={styles.promptHeader}>
              <span className={styles.promptLabel}>{c.promptLabel}</span>
              <button
                type="button"
                className={styles.copyBtn}
                onClick={() => handleCopyText('prompt', c.promptText)}
              >
                {copiedKey === 'prompt' ? c.copiedLabel : c.copyLabel}
              </button>
            </div>
            <pre className={styles.promptBody}>{c.promptText}</pre>
          </div>
        </div>
      </section>

      {/* 2. Four Official Development Tracks (2x2 flat horizontal media grid) */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{c.tracksTitle}</h2>
          <p className={styles.sectionSubtitle}>{c.tracksSubtitle}</p>
        </div>
        <div className={styles.trackGrid}>
          {c.tracks.map((track) => (
            <article key={track.key} className={styles.trackCard}>
              <div className={styles.trackMedia}>
                <div className={styles.trackDial}>
                  <img
                    src={assets[track.key]}
                    alt={track.alt}
                    className={track.contain ? styles.trackScreenContain : styles.trackScreen}
                  />
                </div>
              </div>
              <div className={styles.trackContent}>
                <span className={styles.trackMeta}>{track.meta}</span>
                <h3 className={styles.trackTitle}>{track.title}</h3>
                <p className={styles.trackDesc}>{track.desc}</p>
                <div className={styles.linkCluster}>
                  {track.links.map((lk) => (
                    <ActionLink key={lk.label} item={lk} className={styles.cardLink} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Bluetooth & Network Connectivity (open 2-column layout) */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{c.connectTitle}</h2>
          <p className={styles.sectionSubtitle}>{c.connectSubtitle}</p>
        </div>
        <div className={styles.twoColGrid}>
          {c.connectCards.map((card) => (
            <article key={card.title} className={styles.infoItem}>
              <h3 className={styles.infoTitle}>{card.title}</h3>
              <p className={styles.infoDesc}>{card.desc}</p>
              <div className={styles.linkCluster}>
                {card.links.map((lk) => (
                  <ActionLink key={lk.label} item={lk} className={styles.cardLink} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Development & Publishing Workflow (callout + 3 open screenshots) */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{c.workflowTitle}</h2>
          <p className={styles.sectionSubtitle}>{c.workflowSubtitle}</p>
        </div>

        <div className={styles.onboardStrip}>
          <div className={styles.onboardText}>
            <h3 className={styles.onboardTitle}>{c.onboardStage.title}</h3>
            <p className={styles.onboardDesc}>{c.onboardStage.desc}</p>
          </div>
          <div className={styles.onboardActions}>
            {c.onboardStage.links.map((lk) => (
              <ActionLink key={lk.label} item={lk} className={styles.cardLink} />
            ))}
          </div>
        </div>

        <div className={styles.stageGrid}>
          {c.stages.map((st) => (
            <article key={st.title} className={styles.stageItem}>
              <div className={styles.stageMedia}>
                <img
                  src={assets[st.imgKey]}
                  alt={st.alt}
                  className={st.contain ? styles.stageImgContain : styles.stageImg}
                />
              </div>
              <h3 className={styles.stageTitle}>{st.title}</h3>
              <p className={styles.stageDesc}>{st.desc}</p>
              <div className={styles.linkCluster}>
                {st.links.map((lk) => (
                  <ActionLink key={lk.label} item={lk} className={styles.cardLink} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Zepp User Health & Fitness Data Access */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{c.dataTitle}</h2>
          <p className={styles.sectionSubtitle}>{c.dataSubtitle}</p>
        </div>
        <div className={styles.dataPanel}>
          <p className={styles.dataLead}>{c.dataLead}</p>
          <p className={styles.dataMeta}>
            <strong>{c.dataTypesLabel}</strong>
            {c.dataTypesText}
          </p>
          <div className={styles.dataStepsWrap}>
            <strong className={styles.dataStepsLabel}>{c.dataStepsLabel}</strong>
            <ol className={styles.dataStepsList}>
              {c.dataSteps.map((step, idx) => (
                <li key={step} className={styles.dataStepItem}>
                  <span className={styles.dataStepText}>{step}</span>
                  {idx < c.dataSteps.length - 1 && (
                    <span className={styles.dataStepArrow} aria-hidden="true">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.dataFooter}>
            {c.dataLinks.map((lk) => (
              <ActionLink key={lk.label} item={lk} className={styles.cardLink} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Community Award Winners & Showcase (open 3x2 grid) */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{c.showcaseTitle}</h2>
          <p className={styles.sectionSubtitle}>{c.showcaseSubtitle}</p>
        </div>
        <div className={styles.showcaseGrid}>
          {c.showcase.map((app) => (
            <article key={app.name} className={styles.showcaseItem}>
              <img src={assets[app.key]} alt={app.name} className={styles.showcaseImg} />
              <div className={styles.showcaseMeta}>
                <h3 className={styles.showcaseName}>{app.name}</h3>
                <span className={styles.showcaseTag}>{app.tag}</span>
                <p className={styles.showcaseDesc}>{app.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer Resources */}
      <footer className={styles.footerLinks} aria-label={c.footerAria}>
        <span className={styles.footerLabel}>{c.footerLabel}</span>
        {c.footerLinks.map((lk) => (
          <ActionLink key={lk.label} item={lk} className={styles.cardLink} />
        ))}
      </footer>
    </div>
  );
}
