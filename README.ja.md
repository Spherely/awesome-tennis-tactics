<div align="center">

<a href="https://www.playspherely.com/tactics/"><img src="assets/banner.svg" alt="Awesome Tennis Tactics — Spherely 3D戦術ボードを開く" width="100%" /></a>

# Awesome Tennis Tactics（オープンテニス戦術ライブラリ）

2Dコート図・ステップ解説・AIコーチSkill・インタラクティブ3Dモーション再生に対応した、シングルス＆ダブルス20パターンのオープンソース戦術集。

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [Español](README.es.md) · [한국어](README.ko.md)

![20 パターン-シングルス＆ダブルス](https://img.shields.io/badge/20%20%E3%83%91%E3%82%BF%E3%83%BC%E3%83%B3-%E3%82%B7%E3%83%B3%E3%82%B0%E3%83%AB%E3%82%B9%EF%BC%86%E3%83%80%E3%83%96%E3%83%AB%E3%82%B9-2563eb?style=flat-square) ![3D 再生-playspherely.com](https://img.shields.io/badge/3D%20%E5%86%8D%E7%94%9F-playspherely.com-0f766e?style=flat-square) ![Agent Skill-収録済み](https://img.shields.io/badge/Agent%20Skill-%E5%8F%8E%E9%8C%B2%E6%B8%88%E3%81%BF-7c3aed?style=flat-square) ![ライセンス-CC BY 4.0 / MIT](https://img.shields.io/badge/%E3%83%A9%E3%82%A4%E3%82%BB%E3%83%B3%E3%82%B9-CC%20BY%204.0%20%2F%20MIT-334155?style=flat-square)

**[👉 インタラクティブ3D戦術ボードを開く（全20パターン）→](https://www.playspherely.com/tactics/)**

</div>

---

## GitHub × 3D Web戦術ボード × Spherelyアプリの使い分け

| 機能 | GitHub README（ここ） | Spherely 3D Webボード | Spherelyアプリ（iOS / Android） |
| :--- | :--- | :--- | :--- |
| 閲覧と検索 | 静的テキスト ＋ 2D SVG図 | 3Dコート再生 ＋ ライブ検索 | 個人の長期成長ログ |
| フットワーク理解 | 文字シーケンス | 60fps 3Dモーション＋コマ送り | 自身の試合映像で実行確認 |
| カメラ視点 | 俯瞰固定 | 俯瞰 / ベースライン / 全体 切替 | スマホ1台の試合撮影映像 |
| フィードバック | オープンJSONデータ | 試合シチュエーション比較 | AIラリー自動編集 ＋ AIフォーム診断 |
| 利用条件 | オープンソース（CC BY 4.0） | ブラウザで無料（登録不要） | [Spherelyアプリをダウンロード](https://www.playspherely.com/download/) |

## クイックナビゲーション

- [注目12戦術カード（SVG図解プレビュー）](#featured-tactics)
- [全20戦術インデックス＆3D再生リンク](#all-20-tactics)
- [実践プレイブック＆AIコーチSkill](#playbooks-and-ai-skill)
- [テニスAIアプリ客観比較＆撮影ガイド](#tennis-ai-landscape)
- [オープンソースCV・トラッキング研究集](#open-datasets-cv)

---

<h2 id="featured-tactics">注目12パターンの戦術カード</h2>

ページの視認性を保つため、代表12戦術をSVG図付きで展開しています。全20戦術の一覧は下部のインデックスまたは3Dボードから確認できます。

### 深いリターン位置を突くサーブ＆ボレー (`serve-volley`)

<a href="https://www.playspherely.com/tactics/tennis/serve-volley/"><img src="assets/diagrams/serve-volley.svg" alt="深いリターン位置を突くサーブ＆ボレー" width="220" align="right" /></a>

> **シングルス** · 3 球 · 7.69秒 — リターナーがベースライン後方に深く構えるほど、ネット前のオープンスペースは広がる。

- **使いどころ**: Your opponent stands unusually deep on return, leaving wide space forward after your serve.
- **配球ステップ（詳細）**:
  1. **Serve and Move Forward** — Hit a legal diagonal serve while Red returns 4–5m behind the baseline; Blue advances immediately toward the service line.
  2. **Absorb the Return** — Return lands toward Blue's middle; Blue adjusts footwork into the volley while Red tries to recover centrally.
  3. **Short-Angle Volley** — Angled volley into the opposite forecourt forces Red to sprint diagonally from deep behind the baseline.
- **注意点・前提条件**: This is a positioning model; serve quality and the actual incoming return determine whether rushing the net is safe.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/serve-volley/)**

<br clear="both" />

### 深く押し込んでからのドロップショット (`alcaraz`)

<a href="https://www.playspherely.com/tactics/tennis/alcaraz/"><img src="assets/diagrams/alcaraz.svg" alt="深く押し込んでからのドロップショット" width="220" align="right" /></a>

> **シングルス** · 5 球 · 12.64秒 — 深い球で下げさせ、前のスペースを作ってドロップで仕留める。

- **使いどころ**: Repeated deep balls push the opponent well behind the baseline, opening the forecourt. You arrive balanced on the incoming ball and can still cover the next reply after dropping short.
- **配球ステップ（詳細）**:
  1. **Heavy Depth to Backhand** — Deep topspin lands near the backhand baseline; Red steps back behind the line while Blue recovers centrally.
  2. **Opponent Reply** — Ball returns near Blue's middle; Blue prepares on balance while Red tries to recover.
  3. **Second Deep Push** — A second ball lands even closer to the baseline, pushing Red further back as Blue steps inside the court.
  4. **Defended Reply** — Red hits back from deep behind the baseline, leaving the front court unguarded.
  5. **Disguised Drop Shot** — From the same preparation, Blue drops short to the open side, forcing Red into a long diagonal sprint.
- **注意点・前提条件**: Earn space with depth first; never force a drop shot when jammed or off balance. Adjust your follow-up position based on the opponent's actual reply rather than rushing blindly.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/alcaraz/)**

<br clear="both" />

### 片サイドを固定してオープンコートへ展開 (`nadal`)

<a href="https://www.playspherely.com/tactics/tennis/nadal/"><img src="assets/diagrams/nadal.svg" alt="片サイドを固定してオープンコートへ展開" width="220" align="right" /></a>

> **シングルス** · 7 球 · 17.66秒 — 回り込みフォアで片隅へ釘付けにし、空いたストレートを打ち抜く。

- **使いどころ**: Incoming ball gives you time to run around to your inside-out forehand and pressure one side. The opponent's recovery clearly biases the backhand corner, exposing the opposite sideline.
- **配球ステップ（詳細）**:
  1. **Run-Around Inside-Out** — Blue steps left to hit an inside-out forehand crosscourt, pulling Red toward the backhand corner.
  2. **Opponent Reply** — Ball returns toward middle; Red attempts to recover toward center.
  3. **Repeat Corner Pressure** — Another heavy inside-out forehand forces Red to reverse back into the same corner.
  4. **Opponent Reply** — Red is stretched again and struggles to reclaim central court.
  5. **Lock the Position** — A third ball into the same corner pins Red's stance further off-center.
  6. **Late Partial Recovery** — Red takes only half a step back toward center, still shaded toward the backhand side.
  7. **Inside-In Line Strike** — Blue accelerates inside-in down the open left line, forcing Red to sprint across the entire baseline.
- **注意点・前提条件**: Running around your backhand exposes your own wide forehand side—judge ball quality and recover quickly. Choose a balanced ball for the down-the-line change and keep margin inside the lines.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/nadal/)**

<br clear="both" />

### クロスラリーの反復からリカバリーを逆手に取る (`djokovic`)

<a href="https://www.playspherely.com/tactics/tennis/djokovic/"><img src="assets/diagrams/djokovic.svg" alt="クロスラリーの反復からリカバリーを逆手に取る" width="220" align="right" /></a>

> **シングルス** · 7 球 · 17.77秒 — 一定のクロスリズムで予測を固定し、タイミングをずらすダウンザラインで崩す。

- **使いどころ**: Your backhand crosscourt rally is steady enough to repeatedly drive balls deep into the same zone. You spot the opponent cheating early toward center after each shot, opening the line.
- **配球ステップ（詳細）**:
  1. **Deep Backhand Crosscourt** — Blue establishes a steady deep backhand crosscourt and recovers one step toward center.
  2. **Opponent Reply** — Red answers crosscourt and begins standard recovery toward the middle.
  3. **Repeat the Crosscourt** — Same direction and tempo lock both players into a predictable crosscourt exchange.
  4. **Opponent Reply** — Red continues recovering automatically toward the middle after contact.
  5. **Lock the Expectation** — A third crosscourt deepens Red's habit of anticipating another diagonal ball.
  6. **Early Recovery Tell** — Red takes an early step toward the middle, exposing the backhand line.
  7. **Backhand Line Strike** — With identical preparation, Blue redirects sharply down the line as Red freezes on the wrong foot.
- **注意点・前提条件**: Changing direction requires solid balance, clean contact out in front, and safe net/sideline margin. Read the opponent's actual recovery trigger instead of forcing the line change after a fixed shot count.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/djokovic/)**

<br clear="both" />

### ワイドサーブ ＋ パートナーのポーチ (`wide-poach`)

<a href="https://www.playspherely.com/tactics/tennis/wide-poach/"><img src="assets/diagrams/wide-poach.svg" alt="ワイドサーブ ＋ パートナーのポーチ" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 7.51秒 — ワイドサーブでリターナーを外へ引き出し、前衛が斜め前にポーチして決める。

- **使いどころ**: The returner favors crosscourt returns and your wide serve reliably pulls them off the court.
- **配球ステップ（詳細）**:
  1. **Wide Serve** — A serves wide into the diagonal box while net partner C watches the returner's contact.
  2. **C Cuts Diagonally** — C poaches across the middle while A slides laterally to cover the left sideline left by C.
  3. **Angled Volley to Open Forecourt** — With the returner still pinned deep, C volleys into the open short angle while A guards behind.
- **注意点・前提条件**: Once the net partner poaches, the server must slide across to cover the vacated sideline against a down-the-line reply.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/wide-poach/)**

<br clear="both" />

### ボディサーブ ＋ センター締め (`body-poach`)

<a href="https://www.playspherely.com/tactics/tennis/body-poach/"><img src="assets/diagrams/body-poach.svg" alt="ボディサーブ ＋ センター締め" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 7.55秒 — ボディサーブでスイングを詰まらせ、ペアでセンターコースを封鎖する。

- **使いどころ**: The returner uses a big backswing and struggles when jammed by a serve into the body.
- **配球ステップ（詳細）**:
  1. **Body Serve** — A serves directly at the returner's hip/body while C stays low and balanced at the net.
  2. **Middle Volley Intercept** — C steps from the left to cut off the jammed middle reply while A holds the right lane without switching early.
  3. **Finish Into Open Space** — C punches the volley into the open space ahead of the returner and resets left while A tracks forward.
- **注意点・前提条件**: A short, weak body serve invites an aggressive swing; the net player should stay still until contact so they don't tip their move.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/body-poach/)**

<br clear="both" />

### Iフォーメーション ＋ 事前のサイド分担 (`i-formation`)

<a href="https://www.playspherely.com/tactics/tennis/i-formation/"><img src="assets/diagrams/i-formation.svg" alt="Iフォーメーション ＋ 事前のサイド分担" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 7.51秒 — 前衛がセンターT付近に低く構え、サーブ後に事前サイン通り左右へ動く。

- **使いどころ**: The returner is too comfortable against standard doubles positioning and you can signal moves beforehand.
- **配球ステップ（詳細）**:
  1. **Center Serve Over Low Partner** — C crouches low in the middle out of the serve path as A serves diagonally.
  2. **Pre-Planned Left Coverage** — C breaks left to take the left half while A covers the right side and deep lane behind.
  3. **Short-Angle Finish** — Holding the left lane, C punches a volley into the open short angle as A maintains lateral spacing.
- **注意点・前提条件**: The net player must stay low below the serve trajectory and both partners must never cover the same side.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/i-formation/)**

<br clear="both" />

### オーストラリアン陣形 ＋ ストレート強制 (`australian`)

<a href="https://www.playspherely.com/tactics/tennis/australian/"><img src="assets/diagrams/australian.svg" alt="オーストラリアン陣形 ＋ ストレート強制" width="220" align="right" /></a>

> **ダブルス** · 4 球 · 8.29秒 — 同サイドスタートで得意なクロスリターンを消し、ストレートへ打たせる。

- **使いどころ**: The opponent hits steady crosscourt returns but lacks comfort redirecting down the line.
- **配球ステップ（詳細）**:
  1. **Same-Side Serve Setup** — C starts on the same side as server A; A immediately moves left after contact.
  2. **Cover the Line Return** — A intercepts the forced down-the-line return on the left while C pinches toward center.
  3. **Test Crosscourt vs Net** — A sends a crosscourt ball toward D at net while C stays ready on the right side.
  4. **Net Volley Reply** — D volleys back toward A's side, requiring both sides to adjust for the next exchange.
- **注意点・前提条件**: The server must sprint across immediately after serving to cover the exposed down-the-line alley.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/australian/)**

<br clear="both" />

### 低いクロスリターン ＋ 連動アプローチ (`low-return`)

<a href="https://www.playspherely.com/tactics/tennis/low-return/"><img src="assets/diagrams/low-return.svg" alt="低いクロスリターン ＋ 連動アプローチ" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 6.81秒 — 前衛を避けてサーバーの足元へ低く返し、ペアで前へ詰める。

- **使いどころ**: Facing a serve-and-volleyer when the net partner has not sealed the crosscourt return lane.
- **配球ステップ（詳細）**:
  1. **Crosscourt to the Server** — A steers the return past net player D toward incoming server B as C steps up the left lane.
  2. **Absorb the First Volley** — A handles B's reply on the right while C guards the left and center without crossing lanes.
  3. **Drive Through the Middle** — With both opponents up at net, A drives the reply firmly deep between them while C covers the open side.
- **注意点・前提条件**: A crosscourt return does not guarantee a low volley—watch the server's contact and split-step before closing in.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/low-return/)**

<br clear="both" />

### トップスピンロブのリターン ＋ 同時前進 (`return-lob`)

<a href="https://www.playspherely.com/tactics/tennis/return-lob/"><img src="assets/diagrams/return-lob.svg" alt="トップスピンロブのリターン ＋ 同時前進" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 7.16秒 — 詰める前衛の頭上をロブで越してスイッチを強要し、ペアでネットを取る。

- **使いどころ**: The opposing net player crowds the net tightly, leaving high space overhead for a deep lob.
- **配球ステップ（詳細）**:
  1. **Lob Over the Net Player** — B scrambles across to chase the lob as D switches back; A and C advance together once the ball clears.
  2. **Step In on the Defensive Reply** — A meets the scrambled reply inside the court while C covers left and center.
  3. **Short-Angle Volley Finish** — Before B can recover forward, A punches a volley into the open short angle in front of them.
- **注意点・前提条件**: A short or low lob will be put away with an overhead—confirm the ball clears the net player before moving forward.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/return-lob/)**

<br clear="both" />

### ダブル前衛 ＋ 深いボレーからの短角フィニッシュ (`two-up`)

<a href="https://www.playspherely.com/tactics/tennis/two-up/"><img src="assets/diagrams/two-up.svg" alt="ダブル前衛 ＋ 深いボレーからの短角フィニッシュ" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 6.59秒 — 深いボレーで相手をベースラインに釘付けにし、次のボールを短角に落とす。

- **使いどころ**: Your pair holds both spots at the net while the opponents remain pinned near the baseline.
- **配球ステップ（詳細）**:
  1. **Deep Pinning Volley** — A punches a deep volley to hold the opponents back as C slides gently toward center.
  2. **Partner Covers Middle Reply** — C handles the middle reply on their side while A protects the opposite half.
  3. **Short-Angle Putaway** — With the opponents still stuck deep, C angles the next volley softly into the open forecourt.
- **注意点・前提条件**: Avoid crowding right on top of the net together—stay alert for lobs and protect the center gap.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/two-up/)**

<br clear="both" />

### Iフォーメーション攻略：空いたセンター返し (`beat-i`)

<a href="https://www.playspherely.com/tactics/tennis/beat-i/"><img src="assets/diagrams/beat-i.svg" alt="Iフォーメーション攻略：空いたセンター返し" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 7.06秒 — 前衛が動いた逆のオープンセンターを突き、前衛のカバー範囲を外す。

- **使いどころ**: Against an I-formation where the net player visibly commits toward one sideline after the serve.
- **配球ステップ（詳細）**:
  1. **Drive Into the Vacated Middle** — With D committing wide, A sends the return past D's reach so deep server B has to play from the center.
  2. **Partner Closes on the High Reply** — Spotting a lifted reply from B, C steps forward to intercept while A watches for a lob.
  3. **Angled Putaway** — With D still pinned on the far side, C volleys into the open short angle ahead of B.
- **注意点・前提条件**: If the net player holds the middle instead of breaking wide, adjust to the open wing rather than hitting mechanically.

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/beat-i/)**

<br clear="both" />

---

<h2 id="all-20-tactics">全20戦術パターン一覧</h2>

構造化データは `data/tactics.json` に収録されています。検索対応の3D版は **[playspherely.com/tactics/](https://www.playspherely.com/tactics/)** から利用できます。

| # | 戦術パターン | 種目 | カテゴリ | 球数 | 要点 | 3D再生 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **深いリターン位置を突くサーブ＆ボレー** (`serve-volley`) | シングルス | シングルス組み立て（6種） | 3 | リターナーがベースライン後方に深く構えるほど、ネット前のオープンスペースは広がる。 | [3D →](https://www.playspherely.com/tactics/tennis/serve-volley/) |
| 2 | **深く押し込んでからのドロップショット** (`alcaraz`) | シングルス | シングルス組み立て（6種） | 5 | 深い球で下げさせ、前のスペースを作ってドロップで仕留める。 | [3D →](https://www.playspherely.com/tactics/tennis/alcaraz/) |
| 3 | **片サイドを固定してオープンコートへ展開** (`nadal`) | シングルス | シングルス組み立て（6種） | 7 | 回り込みフォアで片隅へ釘付けにし、空いたストレートを打ち抜く。 | [3D →](https://www.playspherely.com/tactics/tennis/nadal/) |
| 4 | **クロスラリーの反復からリカバリーを逆手に取る** (`djokovic`) | シングルス | シングルス組み立て（6種） | 7 | 一定のクロスリズムで予測を固定し、タイミングをずらすダウンザラインで崩す。 | [3D →](https://www.playspherely.com/tactics/tennis/djokovic/) |
| 5 | **一球ごとに時間を奪うライジング展開** (`sinner`) | シングルス | シングルス組み立て（6種） | 5 | ベースライン内側で早めの打点を維持し、相手の準備時間を削り切る。 | [3D →](https://www.playspherely.com/tactics/tennis/sinner/) |
| 6 | **ワイド角度でコート外へ引き出し、逆サイドを決める** (`swiatek`) | シングルス | シングルス組み立て（6種） | 5 | センター → サイドライン → コート外 → 広いオープンスペースへ展開。 | [3D →](https://www.playspherely.com/tactics/tennis/swiatek/) |
| 7 | **ワイドサーブ ＋ パートナーのポーチ** (`wide-poach`) | ダブルス | ダブルス・サービス陣形（5種） | 3 | ワイドサーブでリターナーを外へ引き出し、前衛が斜め前にポーチして決める。 | [3D →](https://www.playspherely.com/tactics/tennis/wide-poach/) |
| 8 | **ボディサーブ ＋ センター締め** (`body-poach`) | ダブルス | ダブルス・サービス陣形（5種） | 3 | ボディサーブでスイングを詰まらせ、ペアでセンターコースを封鎖する。 | [3D →](https://www.playspherely.com/tactics/tennis/body-poach/) |
| 9 | **Iフォーメーション ＋ 事前のサイド分担** (`i-formation`) | ダブルス | ダブルス・サービス陣形（5種） | 3 | 前衛がセンターT付近に低く構え、サーブ後に事前サイン通り左右へ動く。 | [3D →](https://www.playspherely.com/tactics/tennis/i-formation/) |
| 10 | **オーストラリアン陣形 ＋ ストレート強制** (`australian`) | ダブルス | ダブルス・サービス陣形（5種） | 4 | 同サイドスタートで得意なクロスリターンを消し、ストレートへ打たせる。 | [3D →](https://www.playspherely.com/tactics/tennis/australian/) |
| 11 | **フェイクポーチ ＋ ストレートケア** (`fake-poach`) | ダブルス | ダブルス・サービス陣形（5種） | 3 | センター寄りのフェイクでストレートを誘い、素早く戻ってアレーを封じる。 | [3D →](https://www.playspherely.com/tactics/tennis/fake-poach/) |
| 12 | **低いクロスリターン ＋ 連動アプローチ** (`low-return`) | ダブルス | ダブルス・リターン戦術（3種） | 3 | 前衛を避けてサーバーの足元へ低く返し、ペアで前へ詰める。 | [3D →](https://www.playspherely.com/tactics/tennis/low-return/) |
| 13 | **ストレートリターン ＋ センターカバー** (`return-line`) | ダブルス | ダブルス・リターン戦術（3種） | 3 | 前衛の早いポーチを見たらストレートを抜き、味方がすぐセンターを埋める。 | [3D →](https://www.playspherely.com/tactics/tennis/return-line/) |
| 14 | **トップスピンロブのリターン ＋ 同時前進** (`return-lob`) | ダブルス | ダブルス・リターン戦術（3種） | 3 | 詰める前衛の頭上をロブで越してスイッチを強要し、ペアでネットを取る。 | [3D →](https://www.playspherely.com/tactics/tennis/return-lob/) |
| 15 | **ダブル前衛 ＋ 深いボレーからの短角フィニッシュ** (`two-up`) | ダブルス | ダブルス・ネット＆守備（6種） | 3 | 深いボレーで相手をベースラインに釘付けにし、次のボールを短角に落とす。 | [3D →](https://www.playspherely.com/tactics/tennis/two-up/) |
| 16 | **継続的なセンター攻撃（ミドルプレッシャー）** (`middle-pressure`) | ダブルス | ダブルス・ネット＆守備（6種） | 3 | 相手2人の間を執拗に狙い、角度を封じながら左右の守備バランスを保つ。 | [3D →](https://www.playspherely.com/tactics/tennis/middle-pressure/) |
| 17 | **ツーバック守備 ＋ 浅い球での同時前進** (`two-back`) | ダブルス | ダブルス・ネット＆守備（6種） | 4 | 後ろで耐えて陣形を整え、相手の短い返球を合図にペアで前進する。 | [3D →](https://www.playspherely.com/tactics/tennis/two-back/) |
| 18 | **ロブを越された後のスイッチ＆カバー** (`lob-switch`) | ダブルス | ダブルス・ネット＆守備（6種） | 3 | 一方が斜め後ろへロブを追い、抜かれた前衛が反対サイドの後方へ回る。 | [3D →](https://www.playspherely.com/tactics/tennis/lob-switch/) |
| 19 | **Iフォーメーション攻略：空いたセンター返し** (`beat-i`) | ダブルス | ダブルス・ネット＆守備（6種） | 3 | 前衛が動いた逆のオープンセンターを突き、前衛のカバー範囲を外す。 | [3D →](https://www.playspherely.com/tactics/tennis/beat-i/) |
| 20 | **雁行陣：ロブを越された後のスイッチ退避** (`lob-cover`) | ダブルス | ダブルス・ネット＆守備（6種） | 3 | 後衛がロブを追う間に前衛は反対側サービスラインへ下がりギャップを閉じる。 | [3D →](https://www.playspherely.com/tactics/tennis/lob-cover/) |

> **[👉 インタラクティブ3D戦術ボードを開く（全20パターン）→](https://www.playspherely.com/tactics/)**

---

<h2 id="playbooks-and-ai-skill">プレイブック＆AIコーチ Agent Skill</h2>

- **[ダブルス戦術判断マトリクス](docs/doubles-decision-matrix.md)** — 相手の陣形や傾向に応じた即応パターン表。
- **[シングルスポイント構築ガイド](docs/singles-pattern-playbook.md)** — 練習メニューへの落とし込みガイド。
- **[クラブ実践ドリル集](docs/club-drills-from-tactics.md)** — 20戦術に対応する制約付きコート練習メニュー。
- **AI Coach Skill（[`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md)）** — Claude Code / Cursor / Codex 等に読み込むと、`data/tactics.json` から課題に合う戦術と3D再生リンクを提案します。

---

<h2 id="tennis-ai-landscape">テニスAI動画編集・コーチングアプリ比較</h2>

戦術を覚えた後は、実際の試合映像でポジショニングや球の深さを検証するのが近道です（各社公式サイトおよびストア公開仕様に基づく客観比較）：

| アプリ | 対応環境 | 主な役割 | 強みと正直な制約 |
| :--- | :--- | :--- | :--- |
| **[Spherely (小球圈)](https://www.playspherely.com/tennis/)** | iOS, Android | AI rally auto-editing + AI stroke coaching + training profile | Covers 6 racket sports cross-platform in one workflow; not an automated line-call referee or official NTRP/UTR rating |
| **[SwingVision](https://swing.vision/)** | iOS, iPadOS, Apple Watch, Android (13+ import) | Fence-mounted match tracking, heatmaps & live Apple Watch line calls | Deepest Apple match telemetry & line calls; live in-app recording/Watch line calls require Apple hardware |
| **[AceCue](https://acecue.app/)** | iOS, Android | Short stroke clip AI scoring (6 strokes, top-3 fixes & drills) | Fast cross-platform stroke phase feedback; single-stroke clip focus rather than full-match rally cutting |
| **[FormCourt](https://formcourt.com/)** | iPhone only (iOS 17+) | On-device 31-checkpoint pose scoring for serve, forehand, backhand | Published checkpoint rubric & local processing; iPhone-only with no full-match highlight cutting |
| **[OnForm](https://onform.com/)** | iOS, iPadOS, Android, Web/Mac | Coach–athlete slow-motion markup, voiceover & side-by-side compare | Gold standard for remote human coach feedback; manual review rather than automated dead-time cutting |
| **[Tennis Caddy](https://tenniscaddy.app/)** | iPhone, iPad, Mac, Apple Watch | Racket/string lifespan tracking, match log & social cards | Great Apple gear/string-hour tracking; no Android version or computer-vision stroke video analysis |
| **[Spintip](https://spintip.com/)** | iOS, iPadOS, Android | Baseline match point cutting, rating estimate & optional human coach review | Cross-platform match point segmentation for tennis/pickleball; narrower multi-sport coaching archive |
| **[Ten-Fifty5](https://www.ten-fifty5.com/)** | Web browser | Upload pre-recorded match files (phone/GoPro/DSLR) for 18-KPI heatmaps | Device-agnostic post-match telemetry; web upload match workflow rather than mobile quick drill feedback |

### スマホ1台での試合撮影チェックリスト

- **設置高さ・位置**: ベースライン後方のフェンスや1.6〜2.2mの三脚に固定し、左右のダブルスサイドラインまで収めます。
- **フレームレート**: `1080p 60fps` でスプリットステップとバウンド位置を鮮明に記録。
- **効率的な振り返り**: 球拾い時間をAIで自動カットする撮影ノウハウは **[AI撮影ガイド](https://www.playspherely.com/guides/how-to-film-for-ai-coaching/)** を参照。

---

<h2 id="open-datasets-cv">オープンソース テニスCV・MoCapリポジトリ</h2>

ボール追跡やコートライン検出を開発・研究する方向けの公開プロジェクト：

| Repository | Focus |
| :--- | :--- |
| [`ArtLabss/tennis-tracking`](https://github.com/ArtLabss/tennis-tracking) | Monocular Python HawkEye pipeline combining court detection, player tracking, and ball bounce estimation. |
| [`yastrebksv/TrackNet`](https://github.com/yastrebksv/TrackNet) | PyTorch TrackNet implementation for high-speed small-ball heatmap tracking across broadcast & match frames. |
| [`MaximeBataille/tennis_tracking`](https://github.com/MaximeBataille/tennis_tracking) | End-to-end tennis match player + ball detection pipeline built on court homography and TrackNet. |
| [`gchlebus/tennis-court-detection`](https://github.com/gchlebus/tennis-court-detection) | Classic automatic tennis court line detection and perspective homography algorithm. |
| [`jdpulgarin/Tennis-MoCap`](https://github.com/jdpulgarin/Tennis-MoCap) | 3D optical motion-capture stroke dataset collected from 17 competitive tennis players (CC BY-SA 3.0 — attributed where used cleanly online). |

---

## 戦術コントリビュート

**[Submit a Tennis Tactic Issue](.github/ISSUE_TEMPLATE/submit-tactic.yml)** または PR（`CONTRIBUTING.md`）から新しい戦術を提案できます。

---

<div align="center"><sub>Maintained by [Spherely](https://www.playspherely.com/) · Data & Docs: CC BY 4.0 · Scripts & Skill: MIT</sub></div>
