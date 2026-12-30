<div align="center">

<a href="https://www.playspherely.com/zh-hant/tactics/"><img src="assets/banner.png" alt="Awesome Tennis Tactics — 開啟小球圈 3D 網球戰術面板" width="100%" /></a>

# Awesome Tennis Tactics · 開源網球單雙打戰術庫

收錄 20 套經過結構化校驗的網球單打與雙打經典戰術，提供 2D 向量球路圖、逐拍站位拆解、AI 教練 Skill 與線上 3D 真人動作捕捉回放。

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [Español](README.es.md) · [한국어](README.ko.md)

![20 套戰術-單打與雙打](https://img.shields.io/badge/20%20%E5%A5%97%E6%88%B0%E8%A1%93-%E5%96%AE%E6%89%93%E8%88%87%E9%9B%99%E6%89%93-2563eb?style=flat-square) ![3D 逐拍回放-playspherely.com](https://img.shields.io/badge/3D%20%E9%80%90%E6%8B%8D%E5%9B%9E%E6%94%BE-playspherely.com-0f766e?style=flat-square) ![Agent Skill-已內建](https://img.shields.io/badge/Agent%20Skill-%E5%B7%B2%E5%85%A7%E5%BB%BA-7c3aed?style=flat-square) ![開源授權-CC BY 4.0 / MIT](https://img.shields.io/badge/%E9%96%8B%E6%BA%90%E6%8E%88%E6%AC%8A-CC%20BY%204.0%20%2F%20MIT-334155?style=flat-square)

**[👉 立即開啟線上 3D 網球戰術板（全部 20 套互動回放）→](https://www.playspherely.com/zh-hant/tactics/)**

<a href="https://www.playspherely.com/zh-hant/tactics/"><img src="assets/demo-3d-tactics.gif" alt="網球雙打 I 字陣型 3D 底線轉播視角動態回放預覽" width="82%" /></a>
<sub>3D 底線轉播視角實機預覽：雙打 I 字陣型發球與約定分邊搶網 — 點擊開啟網頁自由拖曳全部 20 套戰術。</sub>

</div>

---

## 為什麼推薦「GitHub 倉庫 + 小球圈 3D 官網 + App」協同使用？

| 能力維度 | GitHub README（本倉） | 小球圈 3D 戰術網頁端 | 小球圈 App（iOS / Android / 鴻蒙） |
| :--- | :--- | :--- | :--- |
| 閱讀與檢索 | 靜態圖文 + 2D 向量示意圖 | 3D 真人動捕回放 + 即時關鍵字篩選 | 個人長期成長檔案（34 語種） |
| 步法與時間差 | 靜態文字分步 | 60fps 逐拍進度條 + 墊步時機同步 | 對應你自己的真實比賽影片 |
| 觀察視角 | 固定俯視視角 | 底線轉播 / 全場斜角 / 俯視平面 | 單支手機實戰記錄 |
| 影片核對與閉環 | 開源 JSON 資料 + 教練投稿模板 | 對照典型戰局 + 35+ 免費線上工具 | AI 自動剪除死球回合 + AI 教練回饋 |
| 使用門檻 | 完全開源免費（CC BY 4.0） | 網頁開啟即看（免登入） | [前往下載小球圈 App](https://www.playspherely.com/download/) |

## 快速導覽

- [精選 12 套戰術圖解卡片（靜態預覽）](#featured-tactics)
- [全部 20 套戰術速查表與 3D 直達連結](#all-20-tactics)
- [實戰決策手冊與 AI 教練 Skill](#playbooks-and-ai-skill)
- [免費線上揮拍工具與 2026 球拍裝備研究（757 款）](#companion-tools-research)
- [客觀網球 AI 工具對照與拍攝指南](#tennis-ai-landscape)
- [開源網球視覺追蹤與動捕倉庫](#open-datasets-cv)

---

<h2 id="featured-tactics">精選戰術圖解卡片（先看代表性 12 套）</h2>

為確保 GitHub 頁面瀏覽流暢，以下先展開 12 套高頻戰術的向量圖解與逐拍拆解；完整 20 套見總表或直接前往 3D 戰術板互動回看。

### 懲罰過深的接發站位 (`serve-volley`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/serve-volley/"><img src="assets/diagrams/serve-volley.svg" alt="懲罰過深的接發站位" width="220" align="right" /></a>

> **單打** · 3 拍 · 7.69秒 — 接發站得越深，前場空檔就越大。

- **何時使用**: 對手接發站位明顯偏深，發球後擁有充足向前壓進空間。
- **逐拍拆解**:
  1. **發球後向前** — 合法對角發球；紅方在底線後四至五公尺接發；藍方立刻向發球線推進。
  2. **對手回球** — 球回到藍方中路；藍方調整腳步迎球；紅方嘗試向中央恢復。
  3. **短角截擊** — 截擊放到另一側前場；紅方從深後場斜向衝刺；藍方繼續向網前壓進。
- **實戰邊界**: 這是站位選擇的教學示意；發球品質與實際來球決定能否上網。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/serve-volley/)**

<br clear="both" />

### 先推後，再拉前 (`alcaraz`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/alcaraz/"><img src="assets/diagrams/alcaraz.svg" alt="先推後，再拉前" width="220" align="right" /></a>

> **單打** · 5 拍 · 12.64秒 — 後 → 更後 → 拉到前場 → 球到身後。

- **何時使用**: 對手被連續深球壓到底線後方，前場出現可利用空間。 自身能在平衡站位下處理來球，具備放短後繼續覆蓋下一拍的條件。
- **逐拍拆解**:
  1. **深壓反手** — 深球落在反手底線內；紅方橫移並退到底線後；藍方回到中路。
  2. **對手回球** — 回到藍方中路；藍方調整腳步迎球；紅方嘗試向中央恢復。
  3. **再次壓深** — 第二球更接近底線；紅方進一步退後；藍方開始進入底線。
  4. **對手回球** — 回到藍方中路；藍方調整腳步迎球；紅方嘗試向中央恢復。
  5. **突然放短** — 從相同準備位置改放另一側前場；紅方從右後場斜向加速；藍方進入底線內約兩公尺。
- **實戰邊界**: 先以深度建立優勢；被來球頂住或失去平衡時不強行放短。 放短後依對手實際回球決定上前或回位，畫面追球路徑為教學示意。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/alcaraz/)**

<br clear="both" />

### 壓偏一側，再打直線 (`nadal`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/nadal/"><img src="assets/diagrams/nadal.svg" alt="壓偏一側，再打直線" width="220" align="right" /></a>

> **單打** · 7 拍 · 17.66秒 — 先讓站位偏移，再利用另一側空檔。

- **何時使用**: 來球留有繞到正手擊球的時間，能持續壓住對手同一側。 對手站位明顯偏向反手角，另一側出現可利用空間。
- **逐拍拆解**:
  1. **繞正手・反斜線** — 藍方向左繞到反手位打出正手斜線；紅方被帶向右側反手角；藍方僅向中央恢復部分站位。
  2. **對手回球** — 回到藍方中路；藍方調整腳步迎球；紅方嘗試向中央恢復。
  3. **再壓反手** — 重複正手反斜線；紅方剛回中又被迫折返；維持繞正手準備位置。
  4. **對手回球** — 回到藍方中路；藍方調整腳步迎球；紅方嘗試向中央恢復。
  5. **固定站位** — 第三次攻擊相同角落；紅方站位越來越偏右；藍方維持相同準備動作。
  6. **對手回球** — 回到藍方中路；藍方調整腳步迎球；紅方受壓後僅向內回位半步，仍偏在反手側。
  7. **正手直線搶攻** — 沿藍方左側直線加速攻擊空檔；紅方橫跨整條底線追球；藍方向中央恢復。
- **實戰邊界**: 繞正手會暴露自身另一側；須判斷來球品質並及時回位覆蓋。 直線進攻應挑選平衡機會，保留落點餘量而非只求貼邊。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/nadal/)**

<br clear="both" />

### 重複斜線，打破恢復節奏 (`djokovic`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/djokovic/"><img src="assets/diagrams/djokovic.svg" alt="重複斜線，打破恢復節奏" width="220" align="right" /></a>

> **單打** · 7 拍 · 17.77秒 — 重複建立預期，變線打破節奏。

- **何時使用**: 反手斜線相持較穩定，能連續將球送到同一深區。 觀察到對手提前向中央恢復，直線一側出現空間。
- **逐拍拆解**:
  1. **反手斜線** — 穩定的反手深斜線；紅方在反手側迎球；藍方向中央恢復一步。
  2. **對手回球** — 回到藍方中路；藍方調整腳步迎球；紅方嘗試向中央恢復。
  3. **重複斜線** — 同方向、同節奏施壓；紅方再次回到反手角；雙方形成擊球後回中的節奏。
  4. **對手回球** — 回到藍方中路；藍方調整腳步迎球；紅方嘗試向中央恢復。
  5. **鎖住反手** — 繼續維持斜線交換；紅方開始慣性向中央恢復；藍方仍在反手位準備。
  6. **對手回球** — 回到藍方中路；藍方調整腳步迎球；紅方先穩定受壓回球，再向中路恢復半步。
  7. **反手直線搶攻** — 相同準備，向空出來的直線加速；紅方停頓判斷後再向另一側啟動；藍方保持平衡。
- **實戰邊界**: 變線需要站位平衡、擊球點合適，並為邊線與球網留出餘量。 依對手實際恢復方向選擇時機，不機械地打滿固定拍數才變線。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/djokovic/)**

<br clear="both" />

### 外角發球 + 搭檔搶網 (`wide-poach`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/wide-poach/"><img src="assets/diagrams/wide-poach.svg" alt="外角發球 + 搭檔搶網" width="220" align="right" /></a>

> **雙打** · 3 拍 · 7.51秒 — 發球拉開接發人，搭檔向前斜切截擊。

- **何時使用**: 接發人習慣回斜線，發球能穩定拉開角度。
- **逐拍拆解**:
  1. **外角發球** — A 發向對角發球區，C 觀察接發人的觸球。
  2. **C 斜向搶網** — C 向前斜切，A 橫移補住 C 留出的左側。
  3. **斜截開放前場** — 接發人仍在後場，C 把截擊送向其前方的短角空檔，A 繼續覆蓋後場。
- **實戰邊界**: 搭檔搶網後，發球人必須補到另一側，防範直線回球。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/wide-poach/)**

<br clear="both" />

### 追身發球 + 封中路 (`body-poach`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/body-poach/"><img src="assets/diagrams/body-poach.svg" alt="追身發球 + 封中路" width="220" align="right" /></a>

> **雙打** · 3 拍 · 7.55秒 — 限制接發揮拍空間，兩人一起壓縮中路。

- **何時使用**: 對手接發準備幅度大，追身發球能限制角度。
- **逐拍拆解**:
  1. **追身發球** — A 發向對手身體方向，C 保持低重心等待。
  2. **中路截擊** — C 從左側封住中路回球，A 留在右側覆蓋直線與身後，不提前換邊。
  3. **封中路後截向空檔** — C 截向接發人前方的空檔後回到左側，A 沿右側跟進，兩人保持左右分工。
- **實戰邊界**: 發球落點過淺會給對手搶攻機會，網前人不要過早暴露方向。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/body-poach/)**

<br clear="both" />

### I 字陣型 + 約定分邊 (`i-formation`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/i-formation/"><img src="assets/diagrams/i-formation.svg" alt="I 字陣型 + 約定分邊" width="220" align="right" /></a>

> **雙打** · 3 拍 · 7.51秒 — 網前人居中蹲守，發球後依約定分邊。

- **何時使用**: 接發人已適應常規站位，兩人能提前約定移動方向。
- **逐拍拆解**:
  1. **中路發球** — C 以低姿態避開球路，A 發向對角發球區。
  2. **依約定守左側** — C 封左半場，A 守右側與身後空間。
  3. **截擊打開短角** — C 守住約定的左側後加速截向開放短角，A 在右側補位並保留橫向間距。
- **實戰邊界**: 網前人起身與移動要避開發球線路，不能兩人同時守同一側。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/i-formation/)**

<br clear="both" />

### 澳式站位 + 逼直線 (`australian`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/australian/"><img src="assets/diagrams/australian.svg" alt="澳式站位 + 逼直線" width="220" align="right" /></a>

> **雙打** · 4 拍 · 8.29秒 — 發球人與搭檔同側，打破習慣性斜線接發。

- **何時使用**: 對手斜線接發很穩定，但直線變化較弱。
- **逐拍拆解**:
  1. **同側站位發球** — C 留在 A 同側，A 發球後立即向左移動。
  2. **覆蓋直線接發** — A 接住左側直線球，C 向中路靠攏。
  3. **斜線試壓網前** — A 從左側打回斜線，D 能在網前截回；C 留在右側準備下一拍，A 保留後場覆蓋。
  4. **網前截擊回壓** — D 在網前截擊，將球回壓 A 一側；對手需要調整站位並準備下一拍。
- **實戰邊界**: 發球人必須及時覆蓋開放的直線通道。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/australian/)**

<br clear="both" />

### 斜線接發 + 跟進 (`low-return`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/low-return/"><img src="assets/diagrams/low-return.svg" alt="斜線接發 + 跟進" width="220" align="right" /></a>

> **雙打** · 3 拍 · 6.81秒 — 接發繞開網前搭檔，沿斜線找到發球人，再隨回球推進。

- **何時使用**: 面對發球上網，網前搭檔沒有封住斜線接發通道。
- **逐拍拆解**:
  1. **斜線找到發球人** — A 繞開 D，將接發送向正在上網的 B；C 沿自己的左側通道前移。
  2. **跟進接住回截** — A 在右側接住 B 的回截，C 守左側與中路，不跨進 A 的通道。
  3. **加速截穿中路** — 兩名對手都在前場，A 把回截加速送進兩人之間的深區，C 守住另一側。
- **實戰邊界**: 斜線接發不保證對手只能低位截擊；跟進前觀察回球，在對手擊球前完成墊步。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/low-return/)**

<br clear="both" />

### 接發挑高 + 共同前壓 (`return-lob`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/return-lob/"><img src="assets/diagrams/return-lob.svg" alt="接發挑高 + 共同前壓" width="220" align="right" /></a>

> **雙打** · 3 拍 · 7.16秒 — 挑過網前人，讓對手轉身，搭檔一起向前。

- **何時使用**: 對方網前人壓得很近，有足夠空間打出有高度的挑高。
- **逐拍拆解**:
  1. **挑高越過網前** — B 從後場橫移去接挑高，D 換到另一側並退到發球線後；A 與 C 隨已越過對手的挑高前壓。
  2. **轉身救球後跟進** — A 在場內接球，C 守住左側與中間；對方 D 留在換邊後的後側，等待 B 的救球結果。
  3. **挑高后再截短角** — B 剛從後場救回挑高，A 截到其前方的短角空檔，C 與 A 保持橫向間距。
- **實戰邊界**: 挑高不夠深或不夠高會被高壓，先確認球已越過對手再前壓。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/return-lob/)**

<br clear="both" />

### 雙上網 + 深淺結合 (`two-up`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/two-up/"><img src="assets/diagrams/two-up.svg" alt="雙上網 + 深淺結合" width="220" align="right" /></a>

> **雙打** · 3 拍 · 6.59秒 — 先用深截擊把對手留在底線，再把下一拍送進短角空檔。

- **何時使用**: 已經建立雙上網站位，對手仍在底線。
- **逐拍拆解**:
  1. **深截擊壓底線** — A 壓深，C 隨球向中間靠攏。
  2. **搭檔接中路球** — C 處理靠自己一側的中路球，A 守另一半。
  3. **深截擊後放短角** — 先把對手留在底線，再由 C 將下一拍截向開放的短角，A 保持另一側覆蓋。
- **實戰邊界**: 不要兩人同時貼網，留意挑高與兩人中間的空檔。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/two-up/)**

<br clear="both" />

### 破解 I 字陣型：回中路 (`beat-i`)

<a href="https://www.playspherely.com/zh-hant/tactics/tennis/beat-i/"><img src="assets/diagrams/beat-i.svg" alt="破解 I 字陣型：回中路" width="220" align="right" /></a>

> **雙打** · 3 拍 · 7.06秒 — 觀察網前人離開中央，把接發球壓回中路。

- **何時使用**: 對方 I 字陣型網前人發球後明顯向一邊移動；本段從接發時刻開始。
- **逐拍拆解**:
  1. **壓回開放中路** — D 已經移到外側，A 將球送過其覆蓋範圍，讓後場 B 處理中路接發。
  2. **搭檔前壓攔截** — C 看見來球較高後前壓，A 留意挑高。
  3. **截向反側短角** — D 仍在另一側前場，C 將截擊送向後場 B 身前的短角，A 沿右側保持覆蓋。
- **實戰邊界**: 若網前人沒有讓出中間，要根據實際位置調整，不機械打中路。

**[👉 開啟這套戰術 3D 互動回放 →](https://www.playspherely.com/zh-hant/tactics/tennis/beat-i/)**

<br clear="both" />

---

<h2 id="all-20-tactics">全部 20 套網球戰術總表</h2>

所有結構化資料保存在 `data/tactics.json`，也可直接前往 **[小球圈 3D 網球戰術庫](https://www.playspherely.com/zh-hant/tactics/)** 篩選搜尋。

| # | 戰術名稱 | 賽制 | 階段分類 | 拍數 | 核心一句話 | 3D 回放 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **懲罰過深的接發站位** (`serve-volley`) | 單打 | 單打得分構建（6 套） | 3 | 接發站得越深，前場空檔就越大。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/serve-volley/) |
| 2 | **先推後，再拉前** (`alcaraz`) | 單打 | 單打得分構建（6 套） | 5 | 後 → 更後 → 拉到前場 → 球到身後。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/alcaraz/) |
| 3 | **壓偏一側，再打直線** (`nadal`) | 單打 | 單打得分構建（6 套） | 7 | 先讓站位偏移，再利用另一側空檔。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/nadal/) |
| 4 | **重複斜線，打破恢復節奏** (`djokovic`) | 單打 | 單打得分構建（6 套） | 7 | 重複建立預期，變線打破節奏。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/djokovic/) |
| 5 | **每一拍，都搶走一點時間** (`sinner`) | 單打 | 單打得分構建（6 套） | 5 | 藍方更靠前，紅方更靠後。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/sinner/) |
| 6 | **拉出邊線，再利用全場** (`swiatek`) | 單打 | 單打得分構建（6 套） | 5 | 中央 → 邊線 → 場外 → 全場追趕。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/swiatek/) |
| 7 | **外角發球 + 搭檔搶網** (`wide-poach`) | 雙打 | 雙打發球陣型（5 套） | 3 | 發球拉開接發人，搭檔向前斜切截擊。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/wide-poach/) |
| 8 | **追身發球 + 封中路** (`body-poach`) | 雙打 | 雙打發球陣型（5 套） | 3 | 限制接發揮拍空間，兩人一起壓縮中路。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/body-poach/) |
| 9 | **I 字陣型 + 約定分邊** (`i-formation`) | 雙打 | 雙打發球陣型（5 套） | 3 | 網前人居中蹲守，發球後依約定分邊。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/i-formation/) |
| 10 | **澳式站位 + 逼直線** (`australian`) | 雙打 | 雙打發球陣型（5 套） | 4 | 發球人與搭檔同側，打破習慣性斜線接發。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/australian/) |
| 11 | **假搶網 + 守直線** (`fake-poach`) | 雙打 | 雙打發球陣型（5 套） | 3 | 先給出搶網訊號，再回到直線通道。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/fake-poach/) |
| 12 | **斜線接發 + 跟進** (`low-return`) | 雙打 | 雙打接發戰術（3 套） | 3 | 接發繞開網前搭檔，沿斜線找到發球人，再隨回球推進。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/low-return/) |
| 13 | **接發直線 + 防中路** (`return-line`) | 雙打 | 雙打接發戰術（3 套） | 3 | 趁網前人向中間移動，變直線後及時補中路。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/return-line/) |
| 14 | **接發挑高 + 共同前壓** (`return-lob`) | 雙打 | 雙打接發戰術（3 套） | 3 | 挑過網前人，讓對手轉身，搭檔一起向前。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/return-lob/) |
| 15 | **雙上網 + 深淺結合** (`two-up`) | 雙打 | 雙打網前與補防（6 套） | 3 | 先用深截擊把對手留在底線，再把下一拍送進短角空檔。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/two-up/) |
| 16 | **連續壓中路** (`middle-pressure`) | 雙打 | 雙打網前與補防（6 套） | 3 | 連續向兩人之間回球，保持左右防守，等待更好的進攻機會。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/middle-pressure/) |
| 17 | **雙底線防守 + 等短球** (`two-back`) | 雙打 | 雙打網前與補防（6 套） | 4 | 兩人退後平衡防守，等來短球再共同推進。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/two-back/) |
| 18 | **被挑高後的換位補防** (`lob-switch`) | 雙打 | 雙打網前與補防（6 套） | 3 | 一人轉身追球，另一人換邊退守，避免同時追球。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/lob-switch/) |
| 19 | **破解 I 字陣型：回中路** (`beat-i`) | 雙打 | 雙打網前與補防（6 套） | 3 | 觀察網前人離開中央，把接發球壓回中路。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/beat-i/) |
| 20 | **一前一後：挑高後換邊退守** (`lob-cover`) | 雙打 | 雙打網前與補防（6 套） | 3 | 從一前一後開始；挑高越過 C 後，A 橫移接球，C 換邊退到發球線後。 | [3D →](https://www.playspherely.com/zh-hant/tactics/tennis/lob-cover/) |

> **[👉 立即開啟線上 3D 網球戰術板（全部 20 套互動回放）→](https://www.playspherely.com/zh-hant/tactics/)**

---

<h2 id="playbooks-and-ai-skill">實戰決策手冊與 AI 教練 Skill</h2>

- **[雙打臨場決策速查矩陣](docs/doubles-decision-matrix.md)** — 依對手站位快速查表應對。
- **[單打回合構建指南](docs/singles-pattern-playbook.md)** — 將職業常見得分模型落實到日常練習。
- **[俱樂部實戰訓練遊戲庫](docs/club-drills-from-tactics.md)** — 可直接用於場上練習的限制條件對抗訓練。
- **AI 教練 Skill（[`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md)）** — 可直接匯入 Claude Code、Cursor、Codex 或 Antigravity，依實戰問題檢索 `data/tactics.json` 並回傳對應 3D 回放連結。

---

<h2 id="companion-tools-research">免費線上揮拍工具與 2026 球拍裝備研究（757 款基準）</h2>

結合免登入瀏覽器計算器與 2026 年度實測裝備數據（全量網址皆命中 `playspherely.com/sitemap.xml`）：

- **[免費揮拍運動線上工具箱（35+ 計算器與電子計分板）](https://www.playspherely.com/zh-hant/tools/)**
- **[2026 球拍裝備年度數據研究（757 款基準：319 網球拍 / 225 羽球拍 / 109 匹克球拍 / 104 網球線）](https://www.playspherely.com/zh-hant/research/racket-specs-2026/)**
- **[網球選拍器（319 款球拍依空拍重、硬度 RA 與揮重篩選）](https://www.playspherely.com/zh-hant/tennis/rackets/finder/)**
- **[網球鉛片配重與揮重計算器](https://www.playspherely.com/zh-hant/tools/tennis-lead-tape-calculator/)**
- **[NTRP ↔ UTR ↔ DUPR 評級換算與自測器](https://www.playspherely.com/zh-hant/tools/tennis-rating-converter/)**
- **[單支手機球場拍攝機位計算器](https://www.playspherely.com/zh-hant/tools/court-camera-calculator/)**
- **[四大滿貫 3D 球場互動瀏覽](https://www.playspherely.com/zh-hant/tools/grand-slam-3d/)**

---

<h2 id="tennis-ai-landscape">網球 AI 剪輯與教學應用客觀對照</h2>

看完戰術想回頭檢查自己的實戰影片？以下根據各產品官網與商店公開資訊整理客觀對比（詳見 [官網評測指南](https://www.playspherely.com/zh-hant/guides/best-tennis-ai-apps/)）：

| 產品 | 支援平台 | 核心定位 | 優勢與誠實適用邊界 |
| :--- | :--- | :--- | :--- |
| **[Spherely (小球圈)](https://www.playspherely.com/tennis/)** | iOS, Android, HarmonyOS (34 languages) | AI rally auto-editing + AI stroke coaching + training profile + 35+ free web tools | Covers 6 racket sports cross-platform in one workflow; not an automated line-call referee or official NTRP/UTR rating |
| **[SwingVision](https://swing.vision/)** | iOS, iPadOS, Apple Watch, Android (13+ import) | Fence-mounted match tracking, heatmaps & live Apple Watch line calls | Deepest Apple match telemetry & line calls; live in-app recording/Watch line calls require Apple hardware |
| **[AceCue](https://acecue.app/)** | iOS, Android | Short stroke clip AI scoring (6 strokes, top-3 fixes & drills) | Fast cross-platform stroke phase feedback; single-stroke clip focus rather than full-match rally cutting |
| **[FormCourt](https://formcourt.com/)** | iPhone only (iOS 17+) | On-device 31-checkpoint pose scoring for serve, forehand, backhand | Published checkpoint rubric & local processing; iPhone-only with no full-match highlight cutting |
| **[OnForm](https://onform.com/)** | iOS, iPadOS, Android, Web/Mac | Coach–athlete slow-motion markup, voiceover & side-by-side compare | Gold standard for remote human coach feedback; manual review rather than automated dead-time cutting |
| **[Tennis Caddy](https://tenniscaddy.app/)** | iPhone, iPad, Mac, Apple Watch | Racket/string lifespan tracking, match log & social cards | Great Apple gear/string-hour tracking; no Android version or computer-vision stroke video analysis |
| **[Spintip](https://spintip.com/)** | iOS, iPadOS, Android | Baseline match point cutting, rating estimate & optional human coach review | Cross-platform match point segmentation for tennis/pickleball; narrower multi-sport coaching archive |
| **[Ten-Fifty5](https://www.ten-fifty5.com/)** | Web browser | Upload pre-recorded match files (phone/GoPro/DSLR) for 18-KPI heatmaps | Device-agnostic post-match telemetry; web upload match workflow rather than mobile quick drill feedback |

### 單支手機球場拍攝檢查清單

- **架拍機位**：使用圍網夾或約 1.6–2.2 公尺腳架架在底線正後方中央，完整收錄雙打邊線與兩端底線。
- **影格率**：建議設定 `1080p 60fps`，看清楚墊步時機、隨揮路徑與落點深淺。
- **快速複盤**：自動剪除撿球與換邊死球時間，只看純粹回合 — 查看完整 **[AI 拍攝指南](https://www.playspherely.com/zh-hant/guides/how-to-film-for-ai-coaching/)**。

---

<h2 id="open-datasets-cv">開源網球視覺追蹤與動捕倉庫</h2>

若你在開發網球追蹤、球場邊線校正或運動分析模型，以下已確認可存取的開源專案值得參考：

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

## 歡迎教練與球友投稿戰術

歡迎透過 **[提交網球戰術 Issue 表單](.github/ISSUE_TEMPLATE/submit-tactic.yml)** 或 PR（見 `CONTRIBUTING.md`）補充更多單雙打戰術。

---

<div align="center"><sub>由 [小球圈 Spherely](https://www.playspherely.com/zh-hant/) 開源維護 · 資料與圖文：CC BY 4.0 · 腳本/Schema/Skill：MIT</sub></div>
