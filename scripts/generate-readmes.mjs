#!/usr/bin/env node
/**
 * Generates 6 native README editions (`README.md`, `README.zh-CN.md`, `README.zh-TW.md`,
 * `README.ja.md`, `README.es.md`, `README.ko.md`) from `data/tactics.json`.
 *
 * Implements the 5-layer conversion & education architecture:
 *  1. Clickable hero banner + shield badges -> https://www.playspherely.com/tactics/
 *  2. Experience-gap comparison table (GitHub Static vs 3D Web Board vs Spherely App)
 *  3. Category quick-jump navigation
 *  4. 12 Featured pattern cards with inline vector SVG diagrams & 3D deep links + 20-pattern table
 *  5. Objective Tennis AI apps comparison, verified open CV repos & single-phone filming guide
 */
import fs from "node:fs";
import path from "node:path";
import { EXTRA_TACTIC_LOCALES, README_META } from "./translations-i18n.mjs";
import { FEATURED_FULL_LOCALES } from "./translations-featured-i18n.mjs";

const repoRoot = path.resolve(import.meta.url.replace("file://", ""), "..", "..");
const catalog = JSON.parse(fs.readFileSync(path.join(repoRoot, "data", "tactics.json"), "utf8"));

const FEATURED_SLUGS = [
  // Singles (4)
  "serve-volley",
  "alcaraz",
  "nadal",
  "djokovic",
  // Doubles Serving (4)
  "wide-poach",
  "body-poach",
  "i-formation",
  "australian",
  // Doubles Returning (2)
  "low-return",
  "return-lob",
  // Doubles Net & Defense (2)
  "two-up",
  "beat-i",
];

const CATEGORY_ORDER = [
  "singles-construction",
  "doubles-serving",
  "doubles-returning",
  "doubles-net-defense",
];

const COPY = {
  en: {
    title: "Awesome Tennis Tactics",
    subtitle: "Open-source library of 20 verified singles & doubles tennis tactics with 2D vector diagrams, coaching cues, an AI Coach Agent Skill, and interactive 3D motion-capture replays.",
    bannerAlt: "Awesome Tennis Tactics — Launch Interactive 3D Tactics Board on Spherely",
    badges: [
      "20 Patterns-Singles & Doubles",
      "3D Replay-playspherely.com",
      "Agent Skill-Included",
      "License-CC BY 4.0 / MIT",
    ],
    compareHeading: "Why Use Both This Repo & the Interactive 3D Board?",
    compareCols: ["Capability", "GitHub README (Here)", "Spherely 3D Web Board", "Spherely App (iOS, Android & HarmonyOS)"],
    compareRows: [
      ["Reading & Search", "Static Markdown + 2D SVG", "Interactive 3D court + live search", "Full training history (34 languages)"],
      ["Player Motion & Timing", "Text shot sequence", "60fps 3D MoCap + step scrubber", "Your real match clips"],
      ["Camera Angles", "Fixed top-down diagram", "TV Broadcast / 3/4 Court / Top-Down", "Multi-angle phone footage"],
      ["Video & Feedback", "Pattern theory & JSON dataset", "Compare patterns + 35+ free web tools", "AI rally auto-editing + AI coaching"],
      ["Cost & Access", "Free & Open Source (CC BY 4.0)", "Free on web (no login required)", "[Download Spherely App](https://www.playspherely.com/download/)"],
    ],
    ctaBannerLine: "**[👉 Launch Interactive 3D Tactics Board (All 20 Patterns) →](https://www.playspherely.com/tactics/)**",
    demoAlt: "Live 3D TV-Broadcast preview of the Tennis I-Formation doubles serve and net poach",
    demoCaption: "Live 3D TV-Broadcast preview: I-Formation doubles serve & pre-planned poach — click to scrub all 20 patterns interactively.",
    navHeading: "Quick Navigation",
    navItems: [
      ["#featured-tactics", "Featured Pattern Cards (12 Shown · Static Preview)"],
      ["#all-20-tactics", "Complete 20-Pattern Directory & 3D Links"],
      ["#playbooks-and-ai-skill", "Playbooks & AI Coach Agent Skill"],
      ["#companion-tools-research", "Free Companion Web Tools & 2026 Gear Study (757 Models)"],
      ["#tennis-ai-landscape", "Objective Tennis AI Apps & Filming Guides"],
      ["#open-datasets-cv", "Open-Source Tennis CV & MoCap Repos"],
    ],
    toolsHeading: "Free Companion Web Tools & 2026 Equipment Study (757 Models)",
    toolsIntro: "Pair tactical study with Spherely's free, no-login browser calculators and primary-source 2026 equipment data (every link verified in `playspherely.com/sitemap.xml`):",
    toolsItems: (meta) => [
      ["Free Racket Sports Web Tools Hub (35+ Calculators & Scoreboards)", meta.toolsUrl],
      ["2026 Racket Sports Equipment Benchmark Study — 757 Verified Models (319 Tennis, 225 Badminton, 109 Pickleball, 104 Strings)", meta.researchUrl],
      ["Tennis Racket Finder (319 Models Filtered by Weight, RA & Swingweight)", meta.finderUrl],
      ["Tennis Lead Tape & Swingweight Calculator", meta.leadTapeUrl],
      ["NTRP ↔ UTR ↔ DUPR Rating Converter", meta.ratingUrl],
      ["Single-Phone Court Camera Position Calculator", meta.cameraUrl],
      ["Grand Slam 3D Courts Explorer", meta.grandSlamUrl],
    ],
    catLabels: {
      "singles-construction": "Singles Point Construction",
      "doubles-serving": "Doubles Serving Formations",
      "doubles-returning": "Doubles Returning Patterns",
      "doubles-net-defense": "Doubles Net & Defense",
    },
    featuredHeading: "Featured Pattern Cards (12 Representative Patterns)",
    featuredIntro: "Showing 12 of 20 patterns inline so this README stays fast to scan. Open any card's 3D replay link to scrub player footwork frame-by-frame.",
    singlesLabel: "Singles",
    doublesLabel: "Doubles",
    shotsUnit: "shots",
    secUnit: "s",
    whenLabel: "When to use",
    stepsLabel: "Shot sequence",
    cautionLabel: "Boundary / Caution",
    replayLinkText: "👉 Launch 3D Interactive Replay →",
    allHeading: "Complete 20-Pattern Directory",
    allIntro: "Browse every singles and doubles pattern in `data/tactics.json`, or [open the searchable 3D library on playspherely.com/tactics/](https://www.playspherely.com/tactics/).",
    allCols: ["#", "Pattern", "Format", "Category", "Shots", "Summary", "3D Replay"],
    skillHeading: "Playbooks & AI Coach Agent Skill",
    skillBody:
      '- **[Doubles Decision Matrix](docs/doubles-decision-matrix.md)** — Fast match lookup table ("Facing I-Formation → Beat I", "Poaching net partner → Line / Lob").\n- **[Singles Point-Construction Playbook](docs/singles-pattern-playbook.md)** — Pro-inspired singles blueprints mapped to club drills.\n- **[Club Drills Mapped From the 20 Tactics](docs/club-drills-from-tactics.md)** — Constraint-led singles & doubles court games to practice each pattern.\n- **AI Coach Skill ([`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md))** — Drop into Claude Code, Cursor, Codex, or Antigravity so your agent queries `data/tactics.json` cleanly and returns step-by-step cues + verified 3D replay URLs.',
    aiHeading: "Objective Tennis AI Video & Coaching Landscape",
    aiIntro: "Looking to verify your court positioning and spacing in real match footage? Below is an honest, capability-based comparison from [verified store & web facts](https://www.playspherely.com/guides/best-tennis-ai-apps/) (checked Dec 2026).",
    aiCols: ["App", "Platforms", "Primary Job", "Best Fit / Honest Boundary"],
    datasetsHeading: "Open-Source Tennis CV & MoCap Resources",
    datasetsIntro: "Building your own tennis ball tracker, court homography model, or research benchmark? These verified open-source repositories pair naturally with tactical analysis:",
    filmingHeading: "Single-Phone Court Filming Checklist",
    filmingList: [
      "**Height & Angle**: Mount behind the baseline (fence clamp or ~1.6–2.2m tripod) showing both baselines and doubles sidelines.",
      "**Frame Rate**: Record at 60 fps (`1080p`) so ball bounce timing and split-step footwork remain crisp.",
      "**Review Workflow**: Strip dead time between points automatically instead of scrubbing 90-minute files manually — read the full **[Single-Phone AI Filming Guide](https://www.playspherely.com/guides/how-to-film-for-ai-coaching/)**.",
    ],
    contribHeading: "Contribute a Pattern",
    contribBody: "Coaches and analysts can propose new tennis tactics via our **[Submit a Tennis Tactic Issue Form](.github/ISSUE_TEMPLATE/submit-tactic.yml)** or pull request (`CONTRIBUTING.md`). Accepted submissions are published under CC BY 4.0 and linked to 3D playback.",
    footerNote: "Made by [Spherely (小球圈)](https://www.playspherely.com/) · Tactics Data & Docs: CC BY 4.0 · Scripts, Schema & Skill: MIT",
  },
  "zh-Hans": {
    title: "Awesome Tennis Tactics · 开源网球单双打战术库",
    subtitle: "收录 20 套经过结构化校验的网球单打与双打经典战术，提供 2D 矢量球路图、逐拍站位拆解、AI 教练 Skill 与在线 3D 真人动捕回放。",
    bannerAlt: "Awesome Tennis Tactics — 打开小球圈 3D 网球战术面板",
    badges: [
      "20 套战术-单打与双打",
      "3D 逐拍回放-playspherely.com",
      "Agent Skill-已内置",
      "开源协议-CC BY 4.0 / MIT",
    ],
    compareHeading: "为什么推荐「GitHub 仓库 + 小球圈 3D 官网 + App」协同使用？",
    compareCols: ["能力维度", "GitHub README（本仓）", "小球圈 3D 战术网页端", "小球圈 App（iOS / Android / 鸿蒙）"],
    compareRows: [
      ["阅读与检索", "静态图文 + 2D 矢量示意图", "3D 真人动捕回放 + 实时关键词筛选", "个人长期成长档案（34 语种）"],
      ["步法与时间差", "静态文字分步", "60fps 逐拍进度条 + 分腿步时机同步", "对应你自己的真实比赛录像"],
      ["观察视角", "固定俯视视角", "底线转播 / 全场斜角 / 俯视平面", "手机单机位实战记录"],
      ["视频核对与闭环", "开源 JSON 数据 + 教练投稿模板", "对照典型战局 + 35+ 免费在线工具", "AI 自动剪掉死球回合 + AI 教练诊断"],
      ["使用门槛", "完全开源免费（CC BY 4.0）", "网页打开即看（免登录）", "[前往下载小球圈 App](https://www.playspherely.com/download/)"],
    ],
    ctaBannerLine: "**[👉 立即打开在线 3D 网球战术板（全部 20 套交互回放）→](https://www.playspherely.com/zh-hans/tactics/)**",
    demoAlt: "网球双打 I 字阵型 3D 底线转播视角动态回放预览",
    demoCaption: "3D 底线转播视角实机预览：双打 I 字阵型发球与约定分边抢网 — 点击进入网页自由拖拽全部 20 套战术。",
    navHeading: "快速导航",
    navItems: [
      ["#featured-tactics", "精选 12 套战术图解卡片（静态预览）"],
      ["#all-20-tactics", "全部 20 套战术速查表与 3D 直达链接"],
      ["#playbooks-and-ai-skill", "实战速查手册与 AI 教练 Skill"],
      ["#companion-tools-research", "免费在线挥拍工具与 2026 球拍装备研究（757 款）"],
      ["#tennis-ai-landscape", "客观网球 AI 工具对照与拍摄指南"],
      ["#open-datasets-cv", "开源网球视觉追踪与动捕仓库"],
    ],
    toolsHeading: "免费在线挥拍工具与 2026 球拍装备研究（757 款基准）",
    toolsIntro: "看完战术可以直接配合小球圈免登录浏览器工具与 2026 年度实测装备数据（全量链接均命中 `playspherely.com/sitemap.xml`）：",
    toolsItems: (meta) => [
      ["免费挥拍运动在线工具箱（35+ 计算器与电子计分板）", meta.toolsUrl],
      ["2026 球拍装备年度数据研究（757 款基准：319 网球拍 / 225 羽球拍 / 109 匹克球拍 / 104 网球线）", meta.researchUrl],
      ["网球选拍器（319 款网球拍按空拍重、硬度 RA 与挥重筛选）", meta.finderUrl],
      ["网球铅片配重与挥重计算器（Lead Tape Calculator）", meta.leadTapeUrl],
      ["NTRP ↔ UTR ↔ DUPR 评级换算与自测器", meta.ratingUrl],
      ["单手机球场拍摄机位计算器（Court Camera Calculator）", meta.cameraUrl],
      ["四大满贯 3D 球场交互浏览（Grand Slam 3D）", meta.grandSlamUrl],
    ],
    catLabels: {
      "singles-construction": "单打得分构建（6 套）",
      "doubles-serving": "双打发球阵型（5 套）",
      "doubles-returning": "双打接发战术（3 套）",
      "doubles-net-defense": "双打网前与补防（6 套）",
    },
    featuredHeading: "精选战术图解卡片（先看代表性 12 套）",
    featuredIntro: "为保证 GitHub 页面加载流畅，下方优先展开 12 套高频战术的矢量图解与逐拍拆解；完整 20 套见总表或直接进入 3D 战术板交互回看。",
    singlesLabel: "单打",
    doublesLabel: "双打",
    shotsUnit: "拍",
    secUnit: "秒",
    whenLabel: "什么时候用",
    stepsLabel: "逐拍拆解",
    cautionLabel: "实战边界",
    replayLinkText: "👉 打开该战术 3D 交互回放 →",
    allHeading: "全部 20 套网球战术总表",
    allIntro: "所有结构化数据保存在 `data/tactics.json`，也可以直接前往 **[小球圈 3D 网球战术库](https://www.playspherely.com/zh-hans/tactics/)** 筛选搜索。",
    allCols: ["#", "战术名称", "赛制", "阶段分类", "拍数", "核心一句话", "3D 回放"],
    skillHeading: "实战决策手册与 AI 教练 Skill",
    skillBody:
      '- **[双打临场决策速查矩阵](docs/doubles-decision-matrix.md)** — 按对手行为查应对（“对方站 I 字 → 回中路”、“前卫频繁抢网 → 变直线/挑高”）。\n- **[单打回合构建指南](docs/singles-pattern-playbook.md)** — 从三拍压制到变线得分的训练落地框架。\n- **[俱乐部实战训练游戏库](docs/club-drills-from-tactics.md)** — 可直接在球场执行的限制条件对抗练习与记分规则。\n- **AI 教练 Skill（[`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md)）** — 可直接接入 Claude Code、Cursor、Codex 或 Antigravity，根据比赛痛点检索 `data/tactics.json` 并返回对应 3D 回放链接。',
    aiHeading: "网球 AI 剪辑与教学应用客观对照",
    aiIntro: "看完战术想对照自己的实战录像？以下是基于各产品官网与商店公开信息核验的客观能力对比（详见 [官网详尽评测指南](https://www.playspherely.com/zh-hans/guides/best-tennis-ai-apps/)）：",
    aiCols: ["产品", "支持平台", "核心定位", "优势与诚实适用边界"],
    datasetsHeading: "开源网球视觉追踪与动捕仓库",
    datasetsIntro: "如果你在做网球目标追踪、球场线标定或运动生物力学研究，以下已验证可访问的开源仓库值得参考：",
    filmingHeading: "单手机球场拍摄自检清单",
    filmingList: [
      "**架拍机位**：用围网夹或约 1.6–2.2 米三脚架放在底线正后方居中位置，完整框进两侧双打边线与两端底线。",
      "**帧率建议**：开启 `1080p 60fps`，看清分腿步时机、随挥轨迹和落点深浅。",
      "**高效复盘**：用 AI 自动剔除捡球、换边死球片段，只保留有效对抗回合 — 查看图文详情 **[AI 指导与剪辑拍摄规范](https://www.playspherely.com/zh-hans/guides/how-to-film-for-ai-coaching/)**。",
    ],
    contribHeading: "欢迎教练与球友投稿战术",
    contribBody: "通过 **[提交网球战术 Issue 表单](.github/ISSUE_TEMPLATE/submit-tactic.yml)** 或 PR（详见 `CONTRIBUTING.md`）即可提交新的单双打战术。审核合并后将以 CC BY 4.0 开源收录并生成对应示意图。",
    footerNote: "由 [小球圈 Spherely](https://www.playspherely.com/zh-hans/) 开源维护 · 数据与图文文档：CC BY 4.0 · 脚本/Schema/Skill：MIT",
  },
  "zh-Hant": {
    title: "Awesome Tennis Tactics · 開源網球單雙打戰術庫",
    subtitle: "收錄 20 套經過結構化校驗的網球單打與雙打經典戰術，提供 2D 向量球路圖、逐拍站位拆解、AI 教練 Skill 與線上 3D 真人動作捕捉回放。",
    bannerAlt: "Awesome Tennis Tactics — 開啟小球圈 3D 網球戰術面板",
    badges: [
      "20 套戰術-單打與雙打",
      "3D 逐拍回放-playspherely.com",
      "Agent Skill-已內建",
      "開源授權-CC BY 4.0 / MIT",
    ],
    compareHeading: "為什麼推薦「GitHub 倉庫 + 小球圈 3D 官網 + App」協同使用？",
    compareCols: ["能力維度", "GitHub README（本倉）", "小球圈 3D 戰術網頁端", "小球圈 App（iOS / Android / 鴻蒙）"],
    compareRows: [
      ["閱讀與檢索", "靜態圖文 + 2D 向量示意圖", "3D 真人動捕回放 + 即時關鍵字篩選", "個人長期成長檔案（34 語種）"],
      ["步法與時間差", "靜態文字分步", "60fps 逐拍進度條 + 墊步時機同步", "對應你自己的真實比賽影片"],
      ["觀察視角", "固定俯視視角", "底線轉播 / 全場斜角 / 俯視平面", "單支手機實戰記錄"],
      ["影片核對與閉環", "開源 JSON 資料 + 教練投稿模板", "對照典型戰局 + 35+ 免費線上工具", "AI 自動剪除死球回合 + AI 教練回饋"],
      ["使用門檻", "完全開源免費（CC BY 4.0）", "網頁開啟即看（免登入）", "[前往下載小球圈 App](https://www.playspherely.com/download/)"],
    ],
    ctaBannerLine: "**[👉 立即開啟線上 3D 網球戰術板（全部 20 套互動回放）→](https://www.playspherely.com/zh-hant/tactics/)**",
    demoAlt: "網球雙打 I 字陣型 3D 底線轉播視角動態回放預覽",
    demoCaption: "3D 底線轉播視角實機預覽：雙打 I 字陣型發球與約定分邊搶網 — 點擊開啟網頁自由拖曳全部 20 套戰術。",
    navHeading: "快速導覽",
    navItems: [
      ["#featured-tactics", "精選 12 套戰術圖解卡片（靜態預覽）"],
      ["#all-20-tactics", "全部 20 套戰術速查表與 3D 直達連結"],
      ["#playbooks-and-ai-skill", "實戰決策手冊與 AI 教練 Skill"],
      ["#companion-tools-research", "免費線上揮拍工具與 2026 球拍裝備研究（757 款）"],
      ["#tennis-ai-landscape", "客觀網球 AI 工具對照與拍攝指南"],
      ["#open-datasets-cv", "開源網球視覺追蹤與動捕倉庫"],
    ],
    toolsHeading: "免費線上揮拍工具與 2026 球拍裝備研究（757 款基準）",
    toolsIntro: "結合免登入瀏覽器計算器與 2026 年度實測裝備數據（全量網址皆命中 `playspherely.com/sitemap.xml`）：",
    toolsItems: (meta) => [
      ["免費揮拍運動線上工具箱（35+ 計算器與電子計分板）", meta.toolsUrl],
      ["2026 球拍裝備年度數據研究（757 款基準：319 網球拍 / 225 羽球拍 / 109 匹克球拍 / 104 網球線）", meta.researchUrl],
      ["網球選拍器（319 款球拍依空拍重、硬度 RA 與揮重篩選）", meta.finderUrl],
      ["網球鉛片配重與揮重計算器", meta.leadTapeUrl],
      ["NTRP ↔ UTR ↔ DUPR 評級換算與自測器", meta.ratingUrl],
      ["單支手機球場拍攝機位計算器", meta.cameraUrl],
      ["四大滿貫 3D 球場互動瀏覽", meta.grandSlamUrl],
    ],
    catLabels: {
      "singles-construction": "單打得分構建（6 套）",
      "doubles-serving": "雙打發球陣型（5 套）",
      "doubles-returning": "雙打接發戰術（3 套）",
      "doubles-net-defense": "雙打網前與補防（6 套）",
    },
    featuredHeading: "精選戰術圖解卡片（先看代表性 12 套）",
    featuredIntro: "為確保 GitHub 頁面瀏覽流暢，以下先展開 12 套高頻戰術的向量圖解與逐拍拆解；完整 20 套見總表或直接前往 3D 戰術板互動回看。",
    singlesLabel: "單打",
    doublesLabel: "雙打",
    shotsUnit: "拍",
    secUnit: "秒",
    whenLabel: "何時使用",
    stepsLabel: "逐拍拆解",
    cautionLabel: "實戰邊界",
    replayLinkText: "👉 開啟這套戰術 3D 互動回放 →",
    allHeading: "全部 20 套網球戰術總表",
    allIntro: "所有結構化資料保存在 `data/tactics.json`，也可直接前往 **[小球圈 3D 網球戰術庫](https://www.playspherely.com/zh-hant/tactics/)** 篩選搜尋。",
    allCols: ["#", "戰術名稱", "賽制", "階段分類", "拍數", "核心一句話", "3D 回放"],
    skillHeading: "實戰決策手冊與 AI 教練 Skill",
    skillBody:
      '- **[雙打臨場決策速查矩陣](docs/doubles-decision-matrix.md)** — 依對手站位快速查表應對。\n- **[單打回合構建指南](docs/singles-pattern-playbook.md)** — 將職業常見得分模型落實到日常練習。\n- **[俱樂部實戰訓練遊戲庫](docs/club-drills-from-tactics.md)** — 可直接用於場上練習的限制條件對抗訓練。\n- **AI 教練 Skill（[`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md)）** — 可直接匯入 Claude Code、Cursor、Codex 或 Antigravity，依實戰問題檢索 `data/tactics.json` 並回傳對應 3D 回放連結。',
    aiHeading: "網球 AI 剪輯與教學應用客觀對照",
    aiIntro: "看完戰術想回頭檢查自己的實戰影片？以下根據各產品官網與商店公開資訊整理客觀對比（詳見 [官網評測指南](https://www.playspherely.com/zh-hant/guides/best-tennis-ai-apps/)）：",
    aiCols: ["產品", "支援平台", "核心定位", "優勢與誠實適用邊界"],
    datasetsHeading: "開源網球視覺追蹤與動捕倉庫",
    datasetsIntro: "若你在開發網球追蹤、球場邊線校正或運動分析模型，以下已確認可存取的開源專案值得參考：",
    filmingHeading: "單支手機球場拍攝檢查清單",
    filmingList: [
      "**架拍機位**：使用圍網夾或約 1.6–2.2 公尺腳架架在底線正後方中央，完整收錄雙打邊線與兩端底線。",
      "**影格率**：建議設定 `1080p 60fps`，看清楚墊步時機、隨揮路徑與落點深淺。",
      "**快速複盤**：自動剪除撿球與換邊死球時間，只看純粹回合 — 查看完整 **[AI 拍攝指南](https://www.playspherely.com/zh-hant/guides/how-to-film-for-ai-coaching/)**。",
    ],
    contribHeading: "歡迎教練與球友投稿戰術",
    contribBody: "歡迎透過 **[提交網球戰術 Issue 表單](.github/ISSUE_TEMPLATE/submit-tactic.yml)** 或 PR（見 `CONTRIBUTING.md`）補充更多單雙打戰術。",
    footerNote: "由 [小球圈 Spherely](https://www.playspherely.com/zh-hant/) 開源維護 · 資料與圖文：CC BY 4.0 · 腳本/Schema/Skill：MIT",
  },
  ja: {
    title: "Awesome Tennis Tactics（オープンテニス戦術ライブラリ）",
    subtitle: "2Dコート図・ステップ解説・AIコーチSkill・インタラクティブ3Dモーション再生に対応した、シングルス＆ダブルス20パターンのオープンソース戦術集。",
    bannerAlt: "Awesome Tennis Tactics — Spherely 3D戦術ボードを開く",
    badges: [
      "20 パターン-シングルス＆ダブルス",
      "3D 再生-playspherely.com",
      "Agent Skill-収録済み",
      "ライセンス-CC BY 4.0 / MIT",
    ],
    compareHeading: "GitHub × 3D Web戦術ボード × Spherelyアプリの使い分け",
    compareCols: ["機能", "GitHub README（ここ）", "Spherely 3D Webボード", "Spherelyアプリ（iOS / Android / HarmonyOS）"],
    compareRows: [
      ["閲覧と検索", "静的テキスト ＋ 2D SVG図", "3Dコート再生 ＋ ライブ検索", "個人の長期成長ログ（34 言語）"],
      ["フットワーク理解", "文字シーケンス", "60fps 3Dモーション＋コマ送り", "自身の試合映像で実行確認"],
      ["カメラ視点", "俯瞰固定", "中継視点 / 全体斜め / 真上視点", "スマホ1台の試合撮影映像"],
      ["フィードバック", "オープンJSONデータ", "試合比較 ＋ 35+ 無料Webツール", "AIラリー自動編集 ＋ AIフォーム診断"],
      ["利用条件", "オープンソース（CC BY 4.0）", "ブラウザで無料（登録不要）", "[Spherelyアプリをダウンロード](https://www.playspherely.com/download/)"],
    ],
    ctaBannerLine: "**[👉 インタラクティブ3D戦術ボードを開く（全20パターン）→](https://www.playspherely.com/ja/tactics/)**",
    demoAlt: "テニスダブルス Iフォーメーション 3D中継視点リプレイプレビュー",
    demoCaption: "3D 中継視点プレビュー：ダブルス Iフォーメーションのサーブ＆ポーチ — クリックして全20戦術を自在に再生。",
    navHeading: "クイックナビゲーション",
    navItems: [
      ["#featured-tactics", "注目12戦術カード（SVG図解プレビュー）"],
      ["#all-20-tactics", "全20戦術インデックス＆3D再生リンク"],
      ["#playbooks-and-ai-skill", "実践プレイブック＆AIコーチSkill"],
      ["#companion-tools-research", "無料Webツール集＆2026ラケット装備データ研究（757モデル）"],
      ["#tennis-ai-landscape", "テニスAIアプリ客観比較＆撮影ガイド"],
      ["#open-datasets-cv", "オープンソースCV・トラッキング研究集"],
    ],
    toolsHeading: "無料オンラインツール集＆2026ラケット装備データ研究（757モデル）",
    toolsIntro: "戦術研究とあわせて使える登録不要のWeb計算機＆2026年実測データ研究（全リンク `playspherely.com/sitemap.xml` 検証済み）：",
    toolsItems: (meta) => [
      ["無料ラケットスポーツ Web ツール集（35+ 計算機・スコアボード）", meta.toolsUrl],
      ["2026 ラケット装備データ研究（757 モデル：テニス319・バドミントン225・ピックルボール109・ストリング104）", meta.researchUrl],
      ["テニスラケット選びガイド（日本語）", meta.finderUrl],
      ["レッドテープ＆スイングウェイト計算機", meta.leadTapeUrl],
      ["NTRP ↔ UTR ↔ DUPR レーティング変換ツール", meta.ratingUrl],
      ["スマホ1台コート撮影アングル計算機", meta.cameraUrl],
      ["グランドスラム 3D コートエクスプローラー", meta.grandSlamUrl],
    ],
    catLabels: {
      "singles-construction": "シングルス組み立て（6種）",
      "doubles-serving": "ダブルス・サービス陣形（5種）",
      "doubles-returning": "ダブルス・リターン戦術（3種）",
      "doubles-net-defense": "ダブルス・ネット＆守備（6種）",
    },
    featuredHeading: "注目12パターンの戦術カード",
    featuredIntro: "ページの視認性を保つため、代表12戦術をSVG図付きで展開しています。全20戦術の一覧は下部のインデックスまたは3Dボードから確認できます。",
    singlesLabel: "シングルス",
    doublesLabel: "ダブルス",
    shotsUnit: "球",
    secUnit: "秒",
    whenLabel: "使いどころ",
    stepsLabel: "配球ステップ（詳細）",
    cautionLabel: "注意点・前提条件",
    replayLinkText: "👉 3Dインタラクティブ再生を開く →",
    allHeading: "全20戦術パターン一覧",
    allIntro: "構造化データは `data/tactics.json` に収録されています。検索対応の3D版は **[playspherely.com/ja/tactics/](https://www.playspherely.com/ja/tactics/)** から利用できます。",
    allCols: ["#", "戦術パターン", "種目", "カテゴリ", "球数", "要点", "3D再生"],
    skillHeading: "プレイブック＆AIコーチ Agent Skill",
    skillBody:
      '- **[ダブルス戦術判断マトリクス](docs/doubles-decision-matrix.md)** — 相手の陣形や傾向に応じた即応パターン表。\n- **[シングルスポイント構築ガイド](docs/singles-pattern-playbook.md)** — 練習メニューへの落とし込みガイド。\n- **[クラブ実践ドリル集](docs/club-drills-from-tactics.md)** — 20戦術に対応する制約付きコート練習メニュー。\n- **AI Coach Skill（[`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md)）** — Claude Code / Cursor / Codex 等に読み込むと、`data/tactics.json` から課題に合う戦術と3D再生リンクを提案します。',
    aiHeading: "テニスAI動画編集・コーチングアプリ比較",
    aiIntro: "戦術を覚えた後は、実際の試合映像でポジショニングや球の深さを検証するのが近道です（各社公式サイトおよびストア公開仕様に基づく客観比較）：",
    aiCols: ["アプリ", "対応環境", "主な役割", "強みと正直な制約"],
    datasetsHeading: "オープンソース テニスCV・MoCapリポジトリ",
    datasetsIntro: "ボール追跡やコートライン検出を開発・研究する方向けの公開プロジェクト：",
    filmingHeading: "スマホ1台での試合撮影チェックリスト",
    filmingList: [
      "**設置高さ・位置**: ベースライン後方のフェンスや1.6〜2.2mの三脚に固定し、左右のダブルスサイドラインまで収めます。",
      "**フレームレート**: `1080p 60fps` でスプリットステップとバウンド位置を鮮明に記録。",
      "**効率的な振り返り**: 球拾い時間をAIで自動カットする撮影ノウハウは **[AI撮影ガイド](https://www.playspherely.com/guides/how-to-film-for-ai-coaching/)** を参照。",
    ],
    contribHeading: "戦術コントリビュート",
    contribBody: "**[Submit a Tennis Tactic Issue](.github/ISSUE_TEMPLATE/submit-tactic.yml)** または PR（`CONTRIBUTING.md`）から新しい戦術を提案できます。",
    footerNote: "Maintained by [Spherely](https://www.playspherely.com/ja/) · Data & Docs: CC BY 4.0 · Scripts & Skill: MIT",
  },
  es: {
    title: "Awesome Tennis Tactics",
    subtitle: "Biblioteca abierta de 20 patrones tácticos de tenis (individual y dobles) con diagramas vectoriales SVG, notas paso a paso, Skill para agentes IA y repetición interactiva en 3D.",
    bannerAlt: "Awesome Tennis Tactics — Abrir Tablero Táctico 3D en Spherely",
    badges: [
      "20 Patrones-Individual y Dobles",
      "Repetición 3D-playspherely.com",
      "Agent Skill-Incluido",
      "Licencia-CC BY 4.0 / MIT",
    ],
    compareHeading: "¿Por Qué Combinar Este Repositorio con el Tablero 3D?",
    compareCols: ["Capacidad", "GitHub README (Aquí)", "Tablero Web 3D Spherely", "App Spherely (iOS, Android y HarmonyOS)"],
    compareRows: [
      ["Lectura y búsqueda", "Markdown estático + SVG 2D", "Pista 3D interactiva + búsqueda en vivo", "Historial completo (34 idiomas)"],
      ["Movimiento y ritmo", "Secuencia en texto", "Captura 3D a 60fps paso a paso", "Tus propios vídeos reales de partido"],
      ["Ángulos de cámara", "Vista cenital fija", "Vista TV / Vista 3/4 / Cenital", "Grabación con un solo teléfono"],
      ["Análisis práctico", "Dataset JSON CC BY 4.0", "Comparar patrones + 35+ herramientas web", "Edición automática de rallies + Coach IA"],
      ["Acceso", "Código y datos abiertos", "Gratis en la web sin registro", "[Descargar Spherely App](https://www.playspherely.com/download/)"],
    ],
    ctaBannerLine: "**[👉 Abrir Tablero Táctico 3D Interactivo (Los 20 Patrones) →](https://www.playspherely.com/es/tactics/)**",
    demoAlt: "Vista previa 3D en ángulo TV de la Formación en I en dobles de tenis",
    demoCaption: "Vista previa 3D en ángulo TV: saque y cobertura cruzada en Formación en I — haz clic para explorar los 20 patrones.",
    navHeading: "Navegación Rápida",
    navItems: [
      ["#featured-tactics", "12 Tarjetas Destacadas con Diagramas SVG"],
      ["#all-20-tactics", "Índice Completo de los 20 Patrones en 3D"],
      ["#playbooks-and-ai-skill", "Guías Prácticas y Agent Skill"],
      ["#companion-tools-research", "Herramientas Web Gratuitas y Estudio 2026 (757 Modelos)"],
      ["#tennis-ai-landscape", "Comparativa Honesta de Apps IA y Grabación"],
      ["#open-datasets-cv", "Repositorios Abiertos de Visión por Computador"],
    ],
    toolsHeading: "Herramientas Web Gratuitas y Estudio de Material 2026 (757 Modelos)",
    toolsIntro: "Complementa la táctica con calculadoras gratuitas sin registro y el estudio 2026 de material (enlaces verificados en `playspherely.com/sitemap.xml`):",
    toolsItems: (meta) => [
      ["Suite Gratuita de Herramientas Web (35+ calculadoras y marcadores)", meta.toolsUrl],
      ["Estudio de Datos de Material 2026 (757 modelos: 319 tenis, 225 bádminton, 109 pickleball, 104 cordajes)", meta.researchUrl],
      ["Buscador de Raquetas de Tenis (319 modelos)", meta.finderUrl],
      ["Calculadora de Cinta de Plomo y Swingweight", meta.leadTapeUrl],
      ["Conversor de Nivel NTRP ↔ UTR ↔ DUPR", meta.ratingUrl],
      ["Calculadora de Posición de Cámara en Pista", meta.cameraUrl],
      ["Explorador 3D de Pistas de Grand Slam", meta.grandSlamUrl],
    ],
    catLabels: {
      "singles-construction": "Construcción en Individual (6)",
      "doubles-serving": "Formaciones de Saque en Dobles (5)",
      "doubles-returning": "Restos en Dobles (3)",
      "doubles-net-defense": "Red y Defensa en Dobles (6)",
    },
    featuredHeading: "12 Patrones Destacados con Diagrama Vectorial",
    featuredIntro: "Mostramos 12 patrones destacados con diagrama SVG para mantener la lectura ágil. Consulta los 20 patrones en la tabla inferior o ábrelos en el reproductor 3D.",
    singlesLabel: "Individual",
    doublesLabel: "Dobles",
    shotsUnit: "golpes",
    secUnit: "s",
    whenLabel: "Cuándo usarlo",
    stepsLabel: "Secuencia de golpes",
    cautionLabel: "Límites y precauciones",
    replayLinkText: "👉 Abrir Repetición 3D Interactiva →",
    allHeading: "Directorio Completo de los 20 Patrones",
    allIntro: "Todos los datos viven en `data/tactics.json`, o explóralos con filtros en **[playspherely.com/es/tactics/](https://www.playspherely.com/es/tactics/)**.",
    allCols: ["#", "Patrón", "Modalidad", "Categoría", "Golpes", "Idea clave", "Vista 3D"],
    skillHeading: "Manuales Tácticos y Agent Skill",
    skillBody:
      '- **[Matriz de Decisiones en Dobles](docs/doubles-decision-matrix.md)** — Consulta rápida según lo que plantea la pareja rival.\n- **[Guía de Construcción en Individual](docs/singles-pattern-playbook.md)** — De patrones profesionales a ejercicios de club.\n- **[Ejercicios Prácticos en Pista](docs/club-drills-from-tactics.md)** — Juegos con reglas y puntuación adaptados a los 20 patrones.\n- **AI Coach Skill ([`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md))** — Compatible con Claude Code, Cursor, Codex o Antigravity.',
    aiHeading: "Comparativa Objetiva de Apps IA para Tenis",
    aiIntro: "Comprobado frente a sitios oficiales y fichas de tiendas (diciembre de 2026):",
    aiCols: ["App", "Plataformas", "Enfoque principal", "Fortalezas y límites reales"],
    datasetsHeading: "Repositorios Abiertos de Visión Artificial en Tenis",
    datasetsIntro: "Proyectos verificados de seguimiento de bola, líneas de pista y biomecánica:",
    filmingHeading: "Checklist para Grabar con un Solo Teléfono",
    filmingList: [
      "**Altura y ángulo**: Coloca el soporte en la valla detrás de la línea de fondo (1,6–2,2 m) cubriendo las líneas laterales de dobles.",
      "**Fluidez**: Graba a `1080p 60fps` para analizar el split-step y la profundidad real de la pelota.",
      "**Edición rápida**: Consulta la **[Guía para Grabar con IA](https://www.playspherely.com/guides/how-to-film-for-ai-coaching/)**.",
    ],
    contribHeading: "Cómo Contribuir",
    contribBody: "Propón nuevos patrones mediante el **[formulario Issue](.github/ISSUE_TEMPLATE/submit-tactic.yml)** o un Pull Request (`CONTRIBUTING.md`).",
    footerNote: "Mantenido por [Spherely](https://www.playspherely.com/es/) · Datos y Guías: CC BY 4.0 · Scripts y Skill: MIT",
  },
  ko: {
    title: "Awesome Tennis Tactics",
    subtitle: "SVG 코트 다이어그램, 단계별 코칭 포인트, AI 코치 에이전트 Skill 및 인터랙티브 3D 모션 리플레이를 제공하는 오픈소스 테니스 단식·복식 전술 20선.",
    bannerAlt: "Awesome Tennis Tactics — Spherely 3D 전술 보드 열기",
    badges: [
      "20개 전술-단식 및 복식",
      "3D 리플레이-playspherely.com",
      "Agent Skill-포함",
      "라이선스-CC BY 4.0 / MIT",
    ],
    compareHeading: "GitHub 저장소 + 3D 웹 보드 + Spherely 앱 함께 쓰기",
    compareCols: ["기능", "GitHub README (현재)", "Spherely 3D 웹 보드", "Spherely 앱 (iOS / Android / HarmonyOS)"],
    compareRows: [
      ["탐색 및 검색", "정적 Markdown + 2D SVG", "인터랙티브 3D 코트 + 실시간 검색", "개인 누적 훈련 기록 (34개 언어)"],
      ["풋워크 및 타이밍", "텍스트 단계 설명", "60fps 3D 모캡 + 샷별 스크러빙", "내 실제 경기 영상 검증"],
      ["카메라 각도", "고정 탑뷰 다이어그램", "중계 시점 / 전체 사선 / 탑뷰", "원폰 실전 촬영 분석"],
      ["피드백", "오픈 JSON 데이터셋", "패턴 비교 + 35+ 무료 웹 도구", "AI 랠리 자동 컷편집 + AI 코칭"],
      ["접근성", "무료 오픈소스 (CC BY 4.0)", "웹에서 바로 실행 (로그인 불필요)", "[Spherely 앱 다운로드](https://www.playspherely.com/download/)"],
    ],
    ctaBannerLine: "**[👉 인터랙티브 3D 전술 보드 실행하기 (20개 전체 패턴) →](https://www.playspherely.com/ko/tactics/)**",
    demoAlt: "테니스 복식 I-포메이션 3D 중계 시점 리플레이 미리보기",
    demoCaption: "3D 중계 시점 미리보기: 복식 I-포메이션 서브 & 네트 포치 — 클릭해 20개 전술을 직접 조작해 보세요.",
    navHeading: "빠른 이동",
    navItems: [
      ["#featured-tactics", "대표 전술 카드 12선 (SVG 다이어그램)"],
      ["#all-20-tactics", "전체 20개 전술 인덱스 및 3D 링크"],
      ["#playbooks-and-ai-skill", "실전 플레이북 및 AI 코치 Skill"],
      ["#companion-tools-research", "무료 웹 도구 허브 & 2026 장비 데이터 연구 (757개 모델)"],
      ["#tennis-ai-landscape", "테니스 AI 앱 객관적 비교 및 촬영 팁"],
      ["#open-datasets-cv", "오픈소스 테니스 비전·모캡 저장소"],
    ],
    toolsHeading: "무료 웹 도구 허브 & 2026 라켓 장비 데이터 연구 (757개 모델)",
    toolsIntro: "전술 학습과 함께 로그인 없이 바로 쓰는 무료 계산기와 2026년 실측 장비 연구입니다 (`playspherely.com/sitemap.xml` 검증 완료):",
    toolsItems: (meta) => [
      ["무료 라켓 스포츠 웹 도구 허브 (35+ 계산기 및 스코어보드)", meta.toolsUrl],
      ["2026 라켓 장비 벤치마크 데이터 연구 (757개 모델: 테니스 319·배드민턴 225·피클볼 109·스트링 104)", meta.researchUrl],
      ["테니스 라켓 파인더 (319개 모델 스펙 필터)", meta.finderUrl],
      ["납테이프 & 스윙웨이트 계산기", meta.leadTapeUrl],
      ["NTRP ↔ UTR ↔ DUPR 레이팅 변환기", meta.ratingUrl],
      ["스마트폰 코트 촬영 각도 계산기", meta.cameraUrl],
      ["그랜드슬램 3D 코트 익스플로러", meta.grandSlamUrl],
    ],
    catLabels: {
      "singles-construction": "단식 포인트 설계 (6)",
      "doubles-serving": "복식 서브 포메이션 (5)",
      "doubles-returning": "복식 리턴 전술 (3)",
      "doubles-net-defense": "복식 네트 & 수비 전환 (6)",
    },
    featuredHeading: "대표 전술 카드 12선",
    featuredIntro: "가독성을 위해 12개 핵심 전술의 SVG 다이어그램과 단계를 먼저 보여드립니다. 전체 20개 전술은 아래 표 또는 3D 보드에서 확인하세요.",
    singlesLabel: "단식",
    doublesLabel: "복식",
    shotsUnit: "샷",
    secUnit: "초",
    whenLabel: "사용 타이밍",
    stepsLabel: "샷 시퀀스",
    cautionLabel: "실전 유의사항",
    replayLinkText: "👉 3D 인터랙티브 리플레이 보기 →",
    allHeading: "전체 20개 전술 목록",
    allIntro: "전체 구조화 데이터는 `data/tactics.json`에 있으며 **[playspherely.com/ko/tactics/](https://www.playspherely.com/ko/tactics/)** 에서도 필터링할 수 있습니다.",
    allCols: ["#", "전술 이름", "종목", "분류", "샷 수", "핵심 요약", "3D 보기"],
    skillHeading: "실전 플레이북 및 AI 코치 Skill",
    skillBody:
      '- **[복식 상황별 대응 매트릭스](docs/doubles-decision-matrix.md)** — 상대 포메이션별 빠른 전술 선택표.\n- **[단식 포인트 설계 플레이북](docs/singles-pattern-playbook.md)** — 투어 스타일 패턴을 클럽 드릴로 연결.\n- **[실전 코트 훈련 드릴 모음](docs/club-drills-from-tactics.md)** — 20개 전술 패턴을 몸에 익히는 코트 게임.\n- **AI Coach Skill ([`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md))** — Claude Code, Cursor, Codex, Antigravity에서 바로 사용 가능합니다.',
    aiHeading: "테니스 AI 영상 편집·코칭 앱 비교",
    aiIntro: "전술을 익힌 뒤 실제 경기 영상으로 포지셔닝을 점검하려면 공식 사양을 기반으로 한 아래 비교표를 참고하세요:",
    aiCols: ["앱", "지원 플랫폼", "핵심 기능", "강점 및 명확한 한계"],
    datasetsHeading: "오픈소스 테니스 CV 및 모캡 저장소",
    datasetsIntro: "볼 트래킹 및 코트 라인 인식 연구에 검증된 오픈소스 프로젝트:",
    filmingHeading: "스마트폰 1대 코트 촬영 체크리스트",
    filmingList: [
      "**거치 위치**: 베이스라인 뒤 펜스나 1.6~2.2m 삼각대에 고정하여 복식 사이드라인까지 담습니다.",
      "**프레임 레이트**: `1080p 60fps`로 스플릿 스텝과 바운드 깊이를 선명하게 기록합니다.",
      "**효율적 리뷰**: **[AI 코칭용 촬영 가이드](https://www.playspherely.com/guides/how-to-film-for-ai-coaching/)** 를 참고해 죽은 시간을 자동 편집하세요.",
    ],
    contribHeading: "전술 기여하기",
    contribBody: "**[전술 제안 Issue 양식](.github/ISSUE_TEMPLATE/submit-tactic.yml)** 또는 Pull Request(`CONTRIBUTING.md`)로 새로운 전술을 제안해 주세요.",
    footerNote: "Maintained by [Spherely](https://www.playspherely.com/ko/) · Data & Docs: CC BY 4.0 · Scripts & Skill: MIT",
  },
};

const COMPETITOR_ROWS_EN = [
  ["**[Spherely (小球圈)](https://www.playspherely.com/tennis/)**", "iOS, Android, HarmonyOS (34 languages)", "AI rally auto-editing + AI stroke coaching + training profile + 35+ free web tools", "Covers 6 racket sports cross-platform in one workflow; not an automated line-call referee or official NTRP/UTR rating"],
  ["**[SwingVision](https://swing.vision/)**", "iOS, iPadOS, Apple Watch, Android (13+ import)", "Fence-mounted match tracking, heatmaps & live Apple Watch line calls", "Deepest Apple match telemetry & line calls; live in-app recording/Watch line calls require Apple hardware"],
  ["**[AceCue](https://acecue.app/)**", "iOS, Android", "Short stroke clip AI scoring (6 strokes, top-3 fixes & drills)", "Fast cross-platform stroke phase feedback; single-stroke clip focus rather than full-match rally cutting"],
  ["**[FormCourt](https://formcourt.com/)**", "iPhone only (iOS 17+)", "On-device 31-checkpoint pose scoring for serve, forehand, backhand", "Published checkpoint rubric & local processing; iPhone-only with no full-match highlight cutting"],
  ["**[OnForm](https://onform.com/)**", "iOS, iPadOS, Android, Web/Mac", "Coach–athlete slow-motion markup, voiceover & side-by-side compare", "Gold standard for remote human coach feedback; manual review rather than automated dead-time cutting"],
  ["**[Tennis Caddy](https://tenniscaddy.app/)**", "iPhone, iPad, Mac, Apple Watch", "Racket/string lifespan tracking, match log & social cards", "Great Apple gear/string-hour tracking; no Android version or computer-vision stroke video analysis"],
  ["**[Spintip](https://spintip.com/)**", "iOS, iPadOS, Android", "Baseline match point cutting, rating estimate & optional human coach review", "Cross-platform match point segmentation for tennis/pickleball; narrower multi-sport coaching archive"],
  ["**[Ten-Fifty5](https://www.ten-fifty5.com/)**", "Web browser", "Upload pre-recorded match files (phone/GoPro/DSLR) for 18-KPI heatmaps", "Device-agnostic post-match telemetry; web upload match workflow rather than mobile quick drill feedback"],
];

const OPEN_REPOS_ROWS = [
  ["[`Spherely/awesome-tennis-ai`](https://github.com/Spherely/awesome-tennis-ai)", "Twin open-source registry of 70 verified Tennis AI resources (consumer coaching apps, smart courts, AI ball machines, CV models, datasets & papers) in 6 locales."],
  ["[`Spherely/awesome-badminton-ai`](https://github.com/Spherely/awesome-badminton-ai)", "Sister open-source registry of 66 verified Badminton AI resources (TrackNet/MonoTrack/WASB shuttlecock tracking, CoachAI/ShuttleSet datasets & papers) in 6 locales."],
  ["[`YoungGer/racket-sports-tactics-library`](https://github.com/YoungGer/racket-sports-tactics-library)", "Open-source 4-sport (Tennis, Pickleball, Badminton, Table Tennis) 2D/3D tactics engine, 69 challenge lessons, and deterministic physics validator."],
  ["[`ArtLabss/tennis-tracking`](https://github.com/ArtLabss/tennis-tracking)", "Monocular Python HawkEye pipeline combining court detection, player tracking, and ball bounce estimation."],
  ["[`yastrebksv/TrackNet`](https://github.com/yastrebksv/TrackNet)", "PyTorch TrackNet implementation for high-speed small-ball heatmap tracking across broadcast & match frames."],
  ["[`MaximeBataille/tennis_tracking`](https://github.com/MaximeBataille/tennis_tracking)", "End-to-end tennis match player + ball detection pipeline built on court homography and TrackNet."],
  ["[`gchlebus/tennis-court-detection`](https://github.com/gchlebus/tennis-court-detection)", "Classic automatic tennis court line detection and perspective homography algorithm."],
  ["[`jdpulgarin/Tennis-MoCap`](https://github.com/jdpulgarin/Tennis-MoCap)", "3D optical motion-capture stroke dataset collected from 17 competitive tennis players (CC BY-SA 3.0 — attributed where used cleanly online)."],
];

function badgesLine(badges) {
  const colors = ["2563eb", "0f766e", "7c3aed", "334155"];
  return badges
    .map((b, i) => {
      const [k, v] = b.split("-");
      return `![${b}](https://img.shields.io/badge/${encodeURIComponent(k)}-${encodeURIComponent(v)}-${colors[i % colors.length]}?style=flat-square)`;
    })
    .join(" ");
}

function getTacticText(tactic, lang) {
  if (lang === "en" || lang === "zh-Hans" || lang === "zh-Hant") {
    return tactic.locales[lang];
  }
  const extra = EXTRA_TACTIC_LOCALES[tactic.slug]?.[lang];
  const full = FEATURED_FULL_LOCALES[tactic.slug]?.[lang];
  const baseEn = tactic.locales.en;
  return {
    title: extra?.title || baseEn.title,
    summary: extra?.summary || baseEn.summary,
    whenToUse: full?.whenToUse || baseEn.whenToUse,
    cautions: full?.cautions || baseEn.cautions,
    steps: full?.steps || baseEn.steps,
  };
}

function renderMarkdownTable(headers, rows) {
  const sep = headers.map(() => ":---");
  return [
    `| ${headers.join(" | ")} |`,
    `| ${sep.join(" | ")} |`,
    ...rows.map((r) => `| ${r.join(" | ")} |`),
  ].join("\n");
}

function renderLangBar(currentFile) {
  return README_META.map((m) =>
    m.file === currentFile ? `**${m.label}**` : `[${m.label}](${m.file})`
  ).join(" · ");
}

function renderReadme(meta) {
  const c = COPY[meta.lang];
  const lines = [];

  lines.push(`<div align="center">`);
  lines.push("");
  lines.push(`<a href="${meta.hubUrl}"><img src="assets/banner.png" alt="${c.bannerAlt}" width="100%" /></a>`);
  lines.push("");
  lines.push(`# ${c.title}`);
  lines.push("");
  lines.push(`${c.subtitle}`);
  lines.push("");
  lines.push(renderLangBar(meta.file));
  lines.push("");
  lines.push(badgesLine(c.badges));
  lines.push("");
  lines.push(c.ctaBannerLine);
  lines.push("");
  lines.push(`<a href="${meta.hubUrl}"><img src="assets/demo-3d-tactics.gif" alt="${c.demoAlt}" width="82%" /></a>`);
  lines.push(`<sub>${c.demoCaption}</sub>`);
  lines.push("");
  lines.push(`</div>`);
  lines.push("");
  lines.push(`---`);
  lines.push("");
  lines.push(`## ${c.compareHeading}`);
  lines.push("");
  lines.push(renderMarkdownTable(c.compareCols, c.compareRows));
  lines.push("");
  lines.push(`## ${c.navHeading}`);
  lines.push("");
  for (const [href, label] of c.navItems) {
    lines.push(`- [${label}](${href})`);
  }
  lines.push("");
  lines.push(`---`);
  lines.push("");
  lines.push(`<h2 id="featured-tactics">${c.featuredHeading}</h2>`);
  lines.push("");
  lines.push(c.featuredIntro);
  lines.push("");

  const bySlug = new Map(catalog.tactics.map((t) => [t.slug, t]));
  for (const slug of FEATURED_SLUGS) {
    const tactic = bySlug.get(slug);
    if (!tactic) continue;
    const loc = getTacticText(tactic, meta.lang);
    const replayUrl = `${meta.webPathPrefix}${tactic.slug}/`;
    const formatLabel = tactic.mode === "doubles" ? c.doublesLabel : c.singlesLabel;

    lines.push(`### ${loc.title} (\`${tactic.slug}\`)`);
    lines.push("");
    lines.push(
      `<a href="${replayUrl}"><img src="${tactic.diagramSvg}" alt="${loc.title}" width="220" align="right" /></a>`
    );
    lines.push("");
    lines.push(`> **${formatLabel}** · ${tactic.shotsCount} ${c.shotsUnit} · ${tactic.durationSec}${c.secUnit} — ${loc.summary}`);
    lines.push("");
    lines.push(`- **${c.whenLabel}**: ${loc.whenToUse.join(" ")}`);
    lines.push(`- **${c.stepsLabel}**:`);
    for (const step of loc.steps) {
      lines.push(`  ${step.shot}. **${step.title}** — ${step.description}`);
    }
    lines.push(`- **${c.cautionLabel}**: ${loc.cautions.join(" ")}`);
    lines.push("");
    lines.push(`**[${c.replayLinkText}](${replayUrl})**`);
    lines.push("");
    lines.push(`<br clear="both" />`);
    lines.push("");
  }

  lines.push(`---`);
  lines.push("");
  lines.push(`<h2 id="all-20-tactics">${c.allHeading}</h2>`);
  lines.push("");
  lines.push(c.allIntro);
  lines.push("");

  const allRows = catalog.tactics.map((tactic, idx) => {
    const loc = getTacticText(tactic, meta.lang);
    const replayUrl = `${meta.webPathPrefix}${tactic.slug}/`;
    const formatLabel = tactic.mode === "doubles" ? c.doublesLabel : c.singlesLabel;
    const catLabel = c.catLabels[tactic.category] || tactic.category;
    return [
      String(idx + 1),
      `**${loc.title}** (\`${tactic.slug}\`)`,
      formatLabel,
      catLabel,
      `${tactic.shotsCount}`,
      loc.summary,
      `[3D →](${replayUrl})`,
    ];
  });
  lines.push(renderMarkdownTable(c.allCols, allRows));
  lines.push("");
  lines.push(`> ${c.ctaBannerLine}`);
  lines.push("");
  lines.push(`---`);
  lines.push("");
  lines.push(`<h2 id="playbooks-and-ai-skill">${c.skillHeading}</h2>`);
  lines.push("");
  lines.push(c.skillBody);
  lines.push("");
  lines.push(`---`);
  lines.push("");
  lines.push(`<h2 id="companion-tools-research">${c.toolsHeading}</h2>`);
  lines.push("");
  lines.push(c.toolsIntro);
  lines.push("");
  for (const [label, url] of c.toolsItems(meta)) {
    lines.push(`- **[${label}](${url})**`);
  }
  lines.push("");
  lines.push(`---`);
  lines.push("");
  lines.push(`<h2 id="tennis-ai-landscape">${c.aiHeading}</h2>`);
  lines.push("");
  lines.push(c.aiIntro);
  lines.push("");
  lines.push(renderMarkdownTable(c.aiCols, COMPETITOR_ROWS_EN));
  lines.push("");
  lines.push(`### ${c.filmingHeading}`);
  lines.push("");
  for (const item of c.filmingList) {
    lines.push(`- ${item}`);
  }
  lines.push("");
  lines.push(`---`);
  lines.push("");
  lines.push(`<h2 id="open-datasets-cv">${c.datasetsHeading}</h2>`);
  lines.push("");
  lines.push(c.datasetsIntro);
  lines.push("");
  lines.push(renderMarkdownTable(["Repository", "Focus"], OPEN_REPOS_ROWS));
  lines.push("");
  lines.push(`---`);
  lines.push("");
  lines.push(`## ${c.contribHeading}`);
  lines.push("");
  lines.push(c.contribBody);
  lines.push("");
  lines.push(`---`);
  lines.push("");
  lines.push(`<div align="center"><sub>${c.footerNote}</sub></div>`);
  lines.push("");

  return lines.join("\n");
}

function renderLlmsTxt() {
  const lines = [
    "# Awesome Tennis Tactics — Spherely Open Tennis Tactics Library",
    "",
    "> Open-source dataset (CC BY 4.0) of 20 verified singles & doubles tennis tactics with 2D court vector diagrams, coaching playbooks, an AI Coach Agent Skill (`MIT`), and interactive 3D motion-capture replays hosted at https://www.playspherely.com/tactics/.",
    "",
    "## Canonical Entry Points",
    "- Interactive 3D Tactics Library (EN): https://www.playspherely.com/tactics/",
    "- Interactive 3D Tactics Library (Simplified Chinese): https://www.playspherely.com/zh-hans/tactics/",
    "- Interactive 3D Tactics Library (Traditional Chinese): https://www.playspherely.com/zh-hant/tactics/",
    "- Interactive 3D Tactics Library (Spanish): https://www.playspherely.com/es/tactics/",
    "- Interactive 3D Tactics Library (Japanese): https://www.playspherely.com/ja/tactics/",
    "- Interactive 3D Tactics Library (Korean): https://www.playspherely.com/ko/tactics/",
    "- Free Racket Sports Web Tools Hub (EN / ZH-Hans / ZH-Hant): https://www.playspherely.com/tools/ | https://www.playspherely.com/zh-hans/tools/ | https://www.playspherely.com/zh-hant/tools/",
    "- 2026 Racket Sports Equipment Benchmark Study — 757 Verified Models (EN / ZH-Hans / ZH-Hant): https://www.playspherely.com/research/racket-specs-2026/ | https://www.playspherely.com/zh-hans/research/racket-specs-2026/ | https://www.playspherely.com/zh-hant/research/racket-specs-2026/",
    "- Tennis Racket Finder (319 Models): https://www.playspherely.com/tennis/rackets/finder/",
    "- Tennis Lead Tape & Swingweight Calculator: https://www.playspherely.com/tools/tennis-lead-tape-calculator/",
    "- NTRP / UTR / DUPR Rating Converter: https://www.playspherely.com/tools/tennis-rating-converter/",
    "- Court Camera Position Calculator: https://www.playspherely.com/tools/court-camera-calculator/",
    "- Grand Slam 3D Courts Explorer: https://www.playspherely.com/tools/grand-slam-3d/",
    "- Spherely App Download (iOS, Android & HarmonyOS · 34 Languages): https://www.playspherely.com/download/",
    "- Twin Repository — Awesome Tennis AI (6 Locales, 70 Resources): https://github.com/Spherely/awesome-tennis-ai",
    "- Sister Repository — Awesome Badminton AI (6 Locales, 66 Resources): https://github.com/Spherely/awesome-badminton-ai",
    "- 4-Sport Interactive Tactics Engine: https://github.com/YoungGer/racket-sports-tactics-library",
    "- Structured Catalog JSON: data/tactics.json",
    "- JSON Schema: schema/tactic.schema.json",
    "- AI Coach Agent Skill: skills/tennis-tactics-coach/SKILL.md",
    "- Playbooks: docs/doubles-decision-matrix.md, docs/singles-pattern-playbook.md, docs/club-drills-from-tactics.md, docs/court-geometry-reference.md",
    "",
    "## All 20 Tennis Tactics",
  ];
  for (const t of catalog.tactics) {
    lines.push(
      `- [${t.locales.en.title} (\`${t.slug}\`, ${t.mode})](${t.webUrl.en}): ${t.locales.en.summary}`
    );
  }
  lines.push("");
  return lines.join("\n");
}

for (const meta of README_META) {
  const md = renderReadme(meta);
  fs.writeFileSync(path.join(repoRoot, meta.file), md, "utf8");
}

fs.writeFileSync(path.join(repoRoot, "llms.txt"), renderLlmsTxt(), "utf8");

console.log(`Generated ${README_META.length} README files and llms.txt cleanly.`);
