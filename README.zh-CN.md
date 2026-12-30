<div align="center">

<a href="https://www.playspherely.com/zh-hans/tactics/"><img src="assets/banner.png" alt="Awesome Tennis Tactics — 打开小球圈 3D 网球战术面板" width="100%" /></a>

# Awesome Tennis Tactics · 开源网球单双打战术库

收录 20 套经过结构化校验的网球单打与双打经典战术，提供 2D 矢量球路图、逐拍站位拆解、AI 教练 Skill 与在线 3D 真人动捕回放。

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · [한국어](README.ko.md)

![20 套战术-单打与双打](https://img.shields.io/badge/20%20%E5%A5%97%E6%88%98%E6%9C%AF-%E5%8D%95%E6%89%93%E4%B8%8E%E5%8F%8C%E6%89%93-2563eb?style=flat-square) ![3D 逐拍回放-playspherely.com](https://img.shields.io/badge/3D%20%E9%80%90%E6%8B%8D%E5%9B%9E%E6%94%BE-playspherely.com-0f766e?style=flat-square) ![Agent Skill-已内置](https://img.shields.io/badge/Agent%20Skill-%E5%B7%B2%E5%86%85%E7%BD%AE-7c3aed?style=flat-square) ![开源协议-CC BY 4.0 / MIT](https://img.shields.io/badge/%E5%BC%80%E6%BA%90%E5%8D%8F%E8%AE%AE-CC%20BY%204.0%20%2F%20MIT-334155?style=flat-square)

**[👉 立即打开在线 3D 网球战术板（全部 20 套交互回放）→](https://www.playspherely.com/zh-hans/tactics/)**

<a href="https://www.playspherely.com/zh-hans/tactics/"><img src="assets/demo-3d-tactics.gif" alt="网球双打 I 字阵型 3D 底线转播视角动态回放预览" width="82%" /></a>
<sub>3D 底线转播视角实机预览：双打 I 字阵型发球与约定分边抢网 — 点击进入网页自由拖拽全部 20 套战术。</sub>

</div>

---

## 为什么推荐「GitHub 仓库 + 小球圈 3D 官网 + App」协同使用？

| 能力维度 | GitHub README（本仓） | 小球圈 3D 战术网页端 | 小球圈 App（iOS / Android / 鸿蒙） |
| :--- | :--- | :--- | :--- |
| 阅读与检索 | 静态图文 + 2D 矢量示意图 | 3D 真人动捕回放 + 实时关键词筛选 | 个人长期成长档案（34 语种） |
| 步法与时间差 | 静态文字分步 | 60fps 逐拍进度条 + 分腿步时机同步 | 对应你自己的真实比赛录像 |
| 观察视角 | 固定俯视视角 | 底线转播 / 全场斜角 / 俯视平面 | 手机单机位实战记录 |
| 视频核对与闭环 | 开源 JSON 数据 + 教练投稿模板 | 对照典型战局 + 35+ 免费在线工具 | AI 自动剪掉死球回合 + AI 教练诊断 |
| 使用门槛 | 完全开源免费（CC BY 4.0） | 网页打开即看（免登录） | [前往下载小球圈 App](https://www.playspherely.com/download/) |

## 快速导航

- [精选 12 套战术图解卡片（静态预览）](#featured-tactics)
- [全部 20 套战术速查表与 3D 直达链接](#all-20-tactics)
- [实战速查手册与 AI 教练 Skill](#playbooks-and-ai-skill)
- [免费在线挥拍工具与 2026 球拍装备研究（757 款）](#companion-tools-research)
- [客观网球 AI 工具对照与拍摄指南](#tennis-ai-landscape)
- [开源网球视觉追踪与动捕仓库](#open-datasets-cv)

---

<h2 id="featured-tactics">精选战术图解卡片（先看代表性 12 套）</h2>

为保证 GitHub 页面加载流畅，下方优先展开 12 套高频战术的矢量图解与逐拍拆解；完整 20 套见总表或直接进入 3D 战术板交互回看。

### 惩罚过深的接发站位 (`serve-volley`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/serve-volley/"><img src="assets/diagrams/serve-volley.svg" alt="惩罚过深的接发站位" width="220" align="right" /></a>

> **单打** · 3 拍 · 7.69秒 — 接发站得更深，前场就更远

- **什么时候用**: 对手接发站位明显偏深，发球后有前压空间。
- **逐拍拆解**:
  1. **发球后向前** — 合法对角发球；红方在底线后四至五米接发；蓝方立刻向发球线前进
  2. **对手回球** — 回到蓝方中路；蓝方调整脚步迎球；红方尝试向中央恢复
  3. **短角截击** — 截击放到另一侧前场；红方从深后场斜向冲刺；蓝方继续向网前压进
- **实战边界**: 这是站位选择的教学示意；发球质量和实际来球决定能否上网。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/serve-volley/)**

<br clear="both" />

### 先推后，再拉前 (`alcaraz`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/alcaraz/"><img src="assets/diagrams/alcaraz.svg" alt="先推后，再拉前" width="220" align="right" /></a>

> **单打** · 5 拍 · 12.64秒 — 后 → 更后 → 冲到前场 → 球到身后

- **什么时候用**: 对手被连续深球压到底线后，前场出现可利用的空间。 自己能在平衡的站位下处理来球，具备放短后继续覆盖下一拍的条件。
- **逐拍拆解**:
  1. **深压反手** — 深球落在反手底线内；红方横移并退到底线后；蓝方回到中路
  2. **对手回球** — 回到蓝方中路；蓝方调整脚步迎球；红方尝试向中央恢复
  3. **再次压深** — 第二球更接近底线；红方进一步退后；蓝方开始进入底线
  4. **对手回球** — 回到蓝方中路；蓝方调整脚步迎球；红方尝试向中央恢复
  5. **突然放短** — 从相同准备位置改放另一侧前场；红方从右后场斜向加速；蓝方进入底线内约两米
- **实战边界**: 先用深度建立优势；被来球顶住或失去平衡时，不强行放短。 放短后根据对手实际回球决定上前或恢复；动画中的追球路线是教学示意。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/alcaraz/)**

<br clear="both" />

### 压偏一侧，再打直线 (`nadal`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/nadal/"><img src="assets/diagrams/nadal.svg" alt="压偏一侧，再打直线" width="220" align="right" /></a>

> **单打** · 7 拍 · 17.66秒 — 先让站位偏移，再利用另一侧

- **什么时候用**: 来球给自己留下绕到正手击球的时间，能持续压住对手的一侧。 对手站位明显偏向反手角，另一侧出现可利用的空档。
- **逐拍拆解**:
  1. **绕正手 · 反斜线** — 蓝方向左绕到反手位，用正手斜线；红方被带向右侧反手角；蓝方只向中央恢复一部分
  2. **对手回球** — 回到蓝方中路；蓝方调整脚步迎球；红方尝试向中央恢复
  3. **再压反手** — 重复正手反斜线；红方刚回中又被迫折返；保持绕正手准备位置
  4. **对手回球** — 回到蓝方中路；蓝方调整脚步迎球；红方尝试向中央恢复
  5. **固定站位** — 第三次攻击相同角落；红方站位越来越偏右；蓝方准备同样的绕正手动作
  6. **对手回球** — 回到蓝方中路；蓝方调整脚步迎球；红方受压后向内回位半步，仍偏在反手侧
  7. **正手直线抢攻** — 沿蓝方左侧直线加速攻击空档；红方横跨整个底线追球；蓝方向中央恢复
- **实战边界**: 绕正手会暴露自己的另一侧；需判断来球质量，并及时恢复覆盖。 直线进攻应选择平衡的击球机会，保留落点余量，不只追求贴边。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/nadal/)**

<br clear="both" />

### 重复斜线，打破恢复节奏 (`djokovic`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/djokovic/"><img src="assets/diagrams/djokovic.svg" alt="重复斜线，打破恢复节奏" width="220" align="right" /></a>

> **单打** · 7 拍 · 17.77秒 — 重复建立预期，变线打破节奏

- **什么时候用**: 反手斜线相持较稳定，能连续把球送到同一深区。 观察到对手提前向中央恢复，直线一侧出现空间。
- **逐拍拆解**:
  1. **反手斜线** — 稳定的反手深斜线；红方在反手侧迎球；蓝方向中央恢复一步
  2. **对手回球** — 回到蓝方中路；蓝方调整脚步迎球；红方尝试向中央恢复
  3. **重复斜线** — 同方向、同节奏施压；红方再次回到反手角；双方形成击球后回中的节奏
  4. **对手回球** — 回到蓝方中路；蓝方调整脚步迎球；红方尝试向中央恢复
  5. **锁住反手** — 继续维持斜线交换；红方开始惯性向中央恢复；蓝方仍在反手位准备
  6. **对手回球** — 回到蓝方中路；蓝方调整脚步迎球；红方先稳定受压回球，再向中路恢复半步
  7. **反手直线抢攻** — 相同准备，向空出来的直线加速；红方停顿判断，再向另一侧启动；蓝方保持平衡
- **实战边界**: 变线需要站位平衡、击球点合适，并给边线和球网留出余量。 根据对手的实际恢复方向选择时机，不机械地打满固定拍数后变线。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/djokovic/)**

<br clear="both" />

### 外角发球 + 搭档抢网 (`wide-poach`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/wide-poach/"><img src="assets/diagrams/wide-poach.svg" alt="外角发球 + 搭档抢网" width="220" align="right" /></a>

> **双打** · 3 拍 · 7.51秒 — 发球拉开接发人，搭档向前斜切截击。

- **什么时候用**: 接发人习惯回斜线，发球能稳定拉开角度。
- **逐拍拆解**:
  1. **外角发球** — A 发向对角发球区，C 观察接发人的触球。
  2. **C 斜向抢网** — C 向前斜切，A 横移补住 C 留出的左侧。
  3. **斜截开放前场** — 接发人仍在后场，C 把截击送向其前方的短角空档，A 继续覆盖后场。
- **实战边界**: 搭档抢网后，发球人必须补到另一侧，警惕直线回球。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/wide-poach/)**

<br clear="both" />

### 追身发球 + 封中路 (`body-poach`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/body-poach/"><img src="assets/diagrams/body-poach.svg" alt="追身发球 + 封中路" width="220" align="right" /></a>

> **双打** · 3 拍 · 7.55秒 — 限制接发挥拍空间，两人一起压缩中路。

- **什么时候用**: 对手接发准备幅度大，追身发球能限制角度。
- **逐拍拆解**:
  1. **追身发球** — A 发向对手身体方向，C 保持低重心等待。
  2. **中路截击** — C 从左侧封住中路回球，A 留在右侧覆盖直线和身后，不提前换边。
  3. **封中路后截向空档** — C 截向接发人前方的空档后回到左侧，A 沿右侧跟进，两人保持左右分工。
- **实战边界**: 发球落点过浅会给对手抢攻机会，网前人不要过早暴露方向。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/body-poach/)**

<br clear="both" />

### I 字阵型 + 约定分边 (`i-formation`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/i-formation/"><img src="assets/diagrams/i-formation.svg" alt="I 字阵型 + 约定分边" width="220" align="right" /></a>

> **双打** · 3 拍 · 7.51秒 — 网前人居中蹲守，发球后按约定分边。

- **什么时候用**: 接发人已适应常规站位，两人能提前约定移动方向。
- **逐拍拆解**:
  1. **中路发球** — C 以低姿态避开球路，A 发向对角发球区。
  2. **按约定守左侧** — C 封左半场，A 守右侧和身后空间。
  3. **截击打开短角** — C 守住约定的左侧后加速截向开放短角，A 在右侧补位并保留横向间距。
- **实战边界**: 网前人起身和移动要避开发球线路，不能两人同时守同一侧。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/i-formation/)**

<br clear="both" />

### 澳式站位 + 逼直线 (`australian`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/australian/"><img src="assets/diagrams/australian.svg" alt="澳式站位 + 逼直线" width="220" align="right" /></a>

> **双打** · 4 拍 · 8.29秒 — 发球人与搭档同侧，打破习惯性斜线接发。

- **什么时候用**: 对手斜线接发很稳定，但直线变化较弱。
- **逐拍拆解**:
  1. **同侧站位发球** — C 留在 A 同侧，A 发球后立即向左移动。
  2. **覆盖直线接发** — A 接住左侧直线球，C 向中路靠拢。
  3. **斜线试压网前** — A 从左侧打回斜线，D 能在网前截回；C 留在右侧准备下一拍，A 保留后场覆盖。
  4. **网前截击回压** — D 在网前截击，将球回压 A 一侧；对手需要调整站位并准备下一拍。
- **实战边界**: 发球人必须及时覆盖开放的直线通道。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/australian/)**

<br clear="both" />

### 斜线接发 + 跟进 (`low-return`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/low-return/"><img src="assets/diagrams/low-return.svg" alt="斜线接发 + 跟进" width="220" align="right" /></a>

> **双打** · 3 拍 · 6.81秒 — 接发绕开网前搭档，沿斜线找到发球人，再随回球推进。

- **什么时候用**: 面对发球上网，网前搭档没有封住斜线接发通道。
- **逐拍拆解**:
  1. **斜线找到发球人** — A 绕开 D，将接发送向正在上网的 B；C 沿自己的左侧通道前移。
  2. **跟进接住回截** — A 在右侧接住 B 的回截，C 守左侧与中路，不跨进 A 的通道。
  3. **加速截穿中路** — 两名对手都在前场，A 把回截加速送进两人之间的深区，C 守住另一侧。
- **实战边界**: 斜线接发不保证对手只能低位截击；跟进前观察回球，在对手击球前完成垫步。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/low-return/)**

<br clear="both" />

### 接发挑高 + 共同前压 (`return-lob`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/return-lob/"><img src="assets/diagrams/return-lob.svg" alt="接发挑高 + 共同前压" width="220" align="right" /></a>

> **双打** · 3 拍 · 7.16秒 — 挑过网前人，让对手转身，搭档一起向前。

- **什么时候用**: 对方网前人压得很近，有足够空间打出有高度的挑高。
- **逐拍拆解**:
  1. **挑高越过网前** — B 从后场横移去接挑高，D 换到另一侧并退到发球线后；A 与 C 随已越过对手的挑高前压。
  2. **转身救球后跟进** — A 在场内接球，C 守住左侧与中间；对方 D 留在换边后的后侧，等待 B 的救球结果。
  3. **挑高后再截短角** — B 刚从后场救回挑高，A 截到其前方的短角空档，C 与 A 保持横向间距。
- **实战边界**: 挑高不够深或不够高会被高压，先确认球已越过对手再前压。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/return-lob/)**

<br clear="both" />

### 双上网 + 深浅结合 (`two-up`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/two-up/"><img src="assets/diagrams/two-up.svg" alt="双上网 + 深浅结合" width="220" align="right" /></a>

> **双打** · 3 拍 · 6.59秒 — 先用深截击把对手留在底线，再把下一拍送进短角空档。

- **什么时候用**: 已经建立双上网站位，对手仍在底线。
- **逐拍拆解**:
  1. **深截击压底线** — A 压深，C 随球向中间靠拢。
  2. **搭档接中路球** — C 处理靠自己一侧的中路球，A 守另一半。
  3. **深截击后放短角** — 先把对手留在底线，再由 C 将下一拍截向开放的短角，A 保持另一侧覆盖。
- **实战边界**: 不要两人同时贴网，留意挑高和两人中间的空档。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/two-up/)**

<br clear="both" />

### 破解 I 字阵型：回中路 (`beat-i`)

<a href="https://www.playspherely.com/zh-hans/tactics/tennis/beat-i/"><img src="assets/diagrams/beat-i.svg" alt="破解 I 字阵型：回中路" width="220" align="right" /></a>

> **双打** · 3 拍 · 7.06秒 — 观察网前人离开中央，把接发球压回中路。

- **什么时候用**: 对方 I 字阵型网前人发球后明显向一边移动；本段从接发时刻开始。
- **逐拍拆解**:
  1. **压回开放中路** — D 已经移到外侧，A 将球送过其覆盖范围，让后场 B 处理中路接发。
  2. **搭档前压拦截** — C 看见来球较高后前压，A 留意挑高。
  3. **截向反侧短角** — D 仍在另一侧前场，C 将截击送向后场 B 身前的短角，A 沿右侧保持覆盖。
- **实战边界**: 若网前人没有让出中间，要根据实际位置调整，不机械打中路。

**[👉 打开该战术 3D 交互回放 →](https://www.playspherely.com/zh-hans/tactics/tennis/beat-i/)**

<br clear="both" />

---

<h2 id="all-20-tactics">全部 20 套网球战术总表</h2>

所有结构化数据保存在 `data/tactics.json`，也可以直接前往 **[小球圈 3D 网球战术库](https://www.playspherely.com/zh-hans/tactics/)** 筛选搜索。

| # | 战术名称 | 赛制 | 阶段分类 | 拍数 | 核心一句话 | 3D 回放 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **惩罚过深的接发站位** (`serve-volley`) | 单打 | 单打得分构建（6 套） | 3 | 接发站得更深，前场就更远 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/serve-volley/) |
| 2 | **先推后，再拉前** (`alcaraz`) | 单打 | 单打得分构建（6 套） | 5 | 后 → 更后 → 冲到前场 → 球到身后 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/alcaraz/) |
| 3 | **压偏一侧，再打直线** (`nadal`) | 单打 | 单打得分构建（6 套） | 7 | 先让站位偏移，再利用另一侧 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/nadal/) |
| 4 | **重复斜线，打破恢复节奏** (`djokovic`) | 单打 | 单打得分构建（6 套） | 7 | 重复建立预期，变线打破节奏 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/djokovic/) |
| 5 | **每一拍，都抢走一点时间** (`sinner`) | 单打 | 单打得分构建（6 套） | 5 | 蓝方更靠前，红方更靠后 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/sinner/) |
| 6 | **拉出边线，再利用全场** (`swiatek`) | 单打 | 单打得分构建（6 套） | 5 | 中央 → 边线 → 场外 → 全场追赶 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/swiatek/) |
| 7 | **外角发球 + 搭档抢网** (`wide-poach`) | 双打 | 双打发球阵型（5 套） | 3 | 发球拉开接发人，搭档向前斜切截击。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/wide-poach/) |
| 8 | **追身发球 + 封中路** (`body-poach`) | 双打 | 双打发球阵型（5 套） | 3 | 限制接发挥拍空间，两人一起压缩中路。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/body-poach/) |
| 9 | **I 字阵型 + 约定分边** (`i-formation`) | 双打 | 双打发球阵型（5 套） | 3 | 网前人居中蹲守，发球后按约定分边。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/i-formation/) |
| 10 | **澳式站位 + 逼直线** (`australian`) | 双打 | 双打发球阵型（5 套） | 4 | 发球人与搭档同侧，打破习惯性斜线接发。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/australian/) |
| 11 | **假抢网 + 守直线** (`fake-poach`) | 双打 | 双打发球阵型（5 套） | 3 | 先给出抢网信号，再回到直线通道。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/fake-poach/) |
| 12 | **斜线接发 + 跟进** (`low-return`) | 双打 | 双打接发战术（3 套） | 3 | 接发绕开网前搭档，沿斜线找到发球人，再随回球推进。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/low-return/) |
| 13 | **接发直线 + 防中路** (`return-line`) | 双打 | 双打接发战术（3 套） | 3 | 趁网前人向中间移动，变直线后及时补中路。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/return-line/) |
| 14 | **接发挑高 + 共同前压** (`return-lob`) | 双打 | 双打接发战术（3 套） | 3 | 挑过网前人，让对手转身，搭档一起向前。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/return-lob/) |
| 15 | **双上网 + 深浅结合** (`two-up`) | 双打 | 双打网前与补防（6 套） | 3 | 先用深截击把对手留在底线，再把下一拍送进短角空档。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/two-up/) |
| 16 | **连续压中路** (`middle-pressure`) | 双打 | 双打网前与补防（6 套） | 3 | 连续向两人之间回球，保持左右防守，等待更好的进攻机会。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/middle-pressure/) |
| 17 | **双底线防守 + 等短球** (`two-back`) | 双打 | 双打网前与补防（6 套） | 4 | 两人退后平衡防守，等来短球再共同推进。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/two-back/) |
| 18 | **被挑高后的换位补防** (`lob-switch`) | 双打 | 双打网前与补防（6 套） | 3 | 一人转身追球，另一人换边退守，避免同时追球。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/lob-switch/) |
| 19 | **破解 I 字阵型：回中路** (`beat-i`) | 双打 | 双打网前与补防（6 套） | 3 | 观察网前人离开中央，把接发球压回中路。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/beat-i/) |
| 20 | **一前一后：挑高后换边退守** (`lob-cover`) | 双打 | 双打网前与补防（6 套） | 3 | 从一前一后开始；挑高越过 C 后，A 横移接球，C 换边退到发球线后。 | [3D →](https://www.playspherely.com/zh-hans/tactics/tennis/lob-cover/) |

> **[👉 立即打开在线 3D 网球战术板（全部 20 套交互回放）→](https://www.playspherely.com/zh-hans/tactics/)**

---

<h2 id="playbooks-and-ai-skill">实战决策手册与 AI 教练 Skill</h2>

- **[双打临场决策速查矩阵](docs/doubles-decision-matrix.md)** — 按对手行为查应对（“对方站 I 字 → 回中路”、“前卫频繁抢网 → 变直线/挑高”）。
- **[单打回合构建指南](docs/singles-pattern-playbook.md)** — 从三拍压制到变线得分的训练落地框架。
- **[俱乐部实战训练游戏库](docs/club-drills-from-tactics.md)** — 可直接在球场执行的限制条件对抗练习与记分规则。
- **AI 教练 Skill（[`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md)）** — 可直接接入 Claude Code、Cursor、Codex 或 Antigravity，根据比赛痛点检索 `data/tactics.json` 并返回对应 3D 回放链接。

---

<h2 id="companion-tools-research">免费在线挥拍工具与 2026 球拍装备研究（757 款基准）</h2>

看完战术可以直接配合小球圈免登录浏览器工具与 2026 年度实测装备数据（全量链接均命中 `playspherely.com/sitemap.xml`）：

- **[免费挥拍运动在线工具箱（35+ 计算器与电子计分板）](https://www.playspherely.com/zh-hans/tools/)**
- **[2026 球拍装备年度数据研究（757 款基准：319 网球拍 / 225 羽球拍 / 109 匹克球拍 / 104 网球线）](https://www.playspherely.com/zh-hans/research/racket-specs-2026/)**
- **[网球选拍器（319 款网球拍按空拍重、硬度 RA 与挥重筛选）](https://www.playspherely.com/zh-hans/tennis/rackets/finder/)**
- **[网球铅片配重与挥重计算器（Lead Tape Calculator）](https://www.playspherely.com/zh-hans/tools/tennis-lead-tape-calculator/)**
- **[NTRP ↔ UTR ↔ DUPR 评级换算与自测器](https://www.playspherely.com/zh-hans/tools/tennis-rating-converter/)**
- **[单手机球场拍摄机位计算器（Court Camera Calculator）](https://www.playspherely.com/zh-hans/tools/court-camera-calculator/)**
- **[四大满贯 3D 球场交互浏览（Grand Slam 3D）](https://www.playspherely.com/zh-hans/tools/grand-slam-3d/)**

---

<h2 id="tennis-ai-landscape">网球 AI 剪辑与教学应用客观对照</h2>

看完战术想对照自己的实战录像？以下是基于各产品官网与商店公开信息核验的客观能力对比（详见 [官网详尽评测指南](https://www.playspherely.com/zh-hans/guides/best-tennis-ai-apps/)）：

| 产品 | 支持平台 | 核心定位 | 优势与诚实适用边界 |
| :--- | :--- | :--- | :--- |
| **[Spherely (小球圈)](https://www.playspherely.com/tennis/)** | iOS, Android, HarmonyOS (34 languages) | AI rally auto-editing + AI stroke coaching + training profile + 35+ free web tools | Covers 6 racket sports cross-platform in one workflow; not an automated line-call referee or official NTRP/UTR rating |
| **[SwingVision](https://swing.vision/)** | iOS, iPadOS, Apple Watch, Android (13+ import) | Fence-mounted match tracking, heatmaps & live Apple Watch line calls | Deepest Apple match telemetry & line calls; live in-app recording/Watch line calls require Apple hardware |
| **[AceCue](https://acecue.app/)** | iOS, Android | Short stroke clip AI scoring (6 strokes, top-3 fixes & drills) | Fast cross-platform stroke phase feedback; single-stroke clip focus rather than full-match rally cutting |
| **[FormCourt](https://formcourt.com/)** | iPhone only (iOS 17+) | On-device 31-checkpoint pose scoring for serve, forehand, backhand | Published checkpoint rubric & local processing; iPhone-only with no full-match highlight cutting |
| **[OnForm](https://onform.com/)** | iOS, iPadOS, Android, Web/Mac | Coach–athlete slow-motion markup, voiceover & side-by-side compare | Gold standard for remote human coach feedback; manual review rather than automated dead-time cutting |
| **[Tennis Caddy](https://tenniscaddy.app/)** | iPhone, iPad, Mac, Apple Watch | Racket/string lifespan tracking, match log & social cards | Great Apple gear/string-hour tracking; no Android version or computer-vision stroke video analysis |
| **[Spintip](https://spintip.com/)** | iOS, iPadOS, Android | Baseline match point cutting, rating estimate & optional human coach review | Cross-platform match point segmentation for tennis/pickleball; narrower multi-sport coaching archive |
| **[Ten-Fifty5](https://www.ten-fifty5.com/)** | Web browser | Upload pre-recorded match files (phone/GoPro/DSLR) for 18-KPI heatmaps | Device-agnostic post-match telemetry; web upload match workflow rather than mobile quick drill feedback |

### 单手机球场拍摄自检清单

- **架拍机位**：用围网夹或约 1.6–2.2 米三脚架放在底线正后方居中位置，完整框进两侧双打边线与两端底线。
- **帧率建议**：开启 `1080p 60fps`，看清分腿步时机、随挥轨迹和落点深浅。
- **高效复盘**：用 AI 自动剔除捡球、换边死球片段，只保留有效对抗回合 — 查看图文详情 **[AI 指导与剪辑拍摄规范](https://www.playspherely.com/zh-hans/guides/how-to-film-for-ai-coaching/)**。

---

<h2 id="open-datasets-cv">开源网球视觉追踪与动捕仓库</h2>

如果你在做网球目标追踪、球场线标定或运动生物力学研究，以下已验证可访问的开源仓库值得参考：

| Repository | Focus |
| :--- | :--- |
| [`Spherely/awesome-tennis-ai`](https://github.com/Spherely/awesome-tennis-ai) | Twin open-source registry of 70 verified Tennis AI resources (consumer coaching apps, smart courts, AI ball machines, CV models, datasets & papers) in 6 locales. |
| [`Spherely/awesome-badminton-ai`](https://github.com/Spherely/awesome-badminton-ai) | Sister open-source registry of 66 verified Badminton AI resources (TrackNet/MonoTrack/WASB shuttlecock tracking, CoachAI/ShuttleSet datasets & papers) in 6 locales. |
| [`YoungGer/racket-sports-tactics-library`](https://github.com/YoungGer/racket-sports-tactics-library) | Open-source 4-sport (Tennis, Pickleball, Badminton, Table Tennis) 2D/3D tactics engine, 69 challenge lessons, and deterministic physics validator. |
| [`ArtLabss/tennis-tracking`](https://github.com/ArtLabss/tennis-tracking) | Monocular Python HawkEye pipeline combining court detection, player tracking, and ball bounce estimation. |
| [`yastrebksv/TrackNet`](https://github.com/yastrebksv/TrackNet) | PyTorch TrackNet implementation for high-speed small-ball heatmap tracking across broadcast & match frames. |
| [`MaximeBataille/tennis_tracking`](https://github.com/MaximeBataille/tennis_tracking) | End-to-end tennis match player + ball detection pipeline built on court homography and TrackNet. |
| [`gchlebus/tennis-court-detection`](https://github.com/gchlebus/tennis-court-detection) | Classic automatic tennis court line detection and perspective homography algorithm. |
| [`jdpulgarin/Tennis-MoCap`](https://github.com/jdpulgarin/Tennis-MoCap) | 3D optical motion-capture stroke dataset collected from 17 competitive tennis players (CC BY-SA 3.0 — attributed where used cleanly online). |

---

## 欢迎教练与球友投稿战术

通过 **[提交网球战术 Issue 表单](.github/ISSUE_TEMPLATE/submit-tactic.yml)** 或 PR（详见 `CONTRIBUTING.md`）即可提交新的单双打战术。审核合并后将以 CC BY 4.0 开源收录并生成对应示意图。

---

<div align="center"><sub>由 [小球圈 Spherely](https://www.playspherely.com/zh-hans/) 开源维护 · 数据与图文文档：CC BY 4.0 · 脚本/Schema/Skill：MIT</sub></div>
