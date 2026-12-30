<div align="center">

<a href="https://www.playspherely.com/ja/tactics/"><img src="assets/banner.png" alt="Awesome Tennis Tactics — Spherely 3D戦術ボードを開く" width="100%" /></a>

# Awesome Tennis Tactics（オープンテニス戦術ライブラリ）

2Dコート図・ステップ解説・AIコーチSkill・インタラクティブ3Dモーション再生に対応した、シングルス＆ダブルス20パターンのオープンソース戦術集。

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [Español](README.es.md) · [한국어](README.ko.md)

![20 パターン-シングルス＆ダブルス](https://img.shields.io/badge/20%20%E3%83%91%E3%82%BF%E3%83%BC%E3%83%B3-%E3%82%B7%E3%83%B3%E3%82%B0%E3%83%AB%E3%82%B9%EF%BC%86%E3%83%80%E3%83%96%E3%83%AB%E3%82%B9-2563eb?style=flat-square) ![3D 再生-playspherely.com](https://img.shields.io/badge/3D%20%E5%86%8D%E7%94%9F-playspherely.com-0f766e?style=flat-square) ![Agent Skill-収録済み](https://img.shields.io/badge/Agent%20Skill-%E5%8F%8E%E9%8C%B2%E6%B8%88%E3%81%BF-7c3aed?style=flat-square) ![ライセンス-CC BY 4.0 / MIT](https://img.shields.io/badge/%E3%83%A9%E3%82%A4%E3%82%BB%E3%83%B3%E3%82%B9-CC%20BY%204.0%20%2F%20MIT-334155?style=flat-square)

**[👉 インタラクティブ3D戦術ボードを開く（全20パターン）→](https://www.playspherely.com/ja/tactics/)**

<a href="https://www.playspherely.com/ja/tactics/"><img src="assets/demo-3d-tactics.gif" alt="テニスダブルス Iフォーメーション 3D中継視点リプレイプレビュー" width="82%" /></a>
<sub>3D 中継視点プレビュー：ダブルス Iフォーメーションのサーブ＆ポーチ — クリックして全20戦術を自在に再生。</sub>

</div>

---

## GitHub × 3D Web戦術ボード × Spherelyアプリの使い分け

| 機能 | GitHub README（ここ） | Spherely 3D Webボード | Spherelyアプリ（iOS / Android / HarmonyOS） |
| :--- | :--- | :--- | :--- |
| 閲覧と検索 | 静的テキスト ＋ 2D SVG図 | 3Dコート再生 ＋ ライブ検索 | 個人の長期成長ログ（34 言語） |
| フットワーク理解 | 文字シーケンス | 60fps 3Dモーション＋コマ送り | 自身の試合映像で実行確認 |
| カメラ視点 | 俯瞰固定 | 中継視点 / 全体斜め / 真上視点 | スマホ1台の試合撮影映像 |
| フィードバック | オープンJSONデータ | 試合比較 ＋ 35+ 無料Webツール | AIラリー自動編集 ＋ AIフォーム診断 |
| 利用条件 | オープンソース（CC BY 4.0） | ブラウザで無料（登録不要） | [Spherelyアプリをダウンロード](https://www.playspherely.com/download/) |

## クイックナビゲーション

- [注目12戦術カード（SVG図解プレビュー）](#featured-tactics)
- [全20戦術インデックス＆3D再生リンク](#all-20-tactics)
- [実践プレイブック＆AIコーチSkill](#playbooks-and-ai-skill)
- [無料Webツール集＆2026ラケット装備データ研究（757モデル）](#companion-tools-research)
- [テニスAIアプリ客観比較＆撮影ガイド](#tennis-ai-landscape)
- [オープンソースCV・トラッキング研究集](#open-datasets-cv)

---

<h2 id="featured-tactics">注目12パターンの戦術カード</h2>

ページの視認性を保つため、代表12戦術をSVG図付きで展開しています。全20戦術の一覧は下部のインデックスまたは3Dボードから確認できます。

### 深いリターン位置を突くサーブ＆ボレー (`serve-volley`)

<a href="https://www.playspherely.com/tactics/tennis/serve-volley/"><img src="assets/diagrams/serve-volley.svg" alt="深いリターン位置を突くサーブ＆ボレー" width="220" align="right" /></a>

> **シングルス** · 3 球 · 7.69秒 — リターナーがベースライン後方に深く構えるほど、ネット前のオープンスペースは広がる。

- **使いどころ**: 相手のリターン立ち位置がベースラインよりかなり後ろで、サーブ後に前方のスペースが大きく空いているとき。
- **配球ステップ（詳細）**:
  1. **サーブ＆前進** — 対角へ正確なサーブを打ち、赤がベースライン後方4〜5mで構える間に、青がサービスライン方向へ素早く前進します。
  2. **リターンを受け止める** — リターンが青のミドル付近へ返り、青がボレー体制を整える一方、赤は中央へ戻ろうとします。
  3. **ショートアングル・ボレー** — 逆サイドの浅い角度へボレーを落とし、深く下がった赤に長い斜め走りを強います。
- **注意点・前提条件**: これはポジショニングの戦術モデルです。実際にネットへ詰める安全度はサーブの質と返球次第です。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/serve-volley/)**

<br clear="both" />

### 深く押し込んでからのドロップショット (`alcaraz`)

<a href="https://www.playspherely.com/tactics/tennis/alcaraz/"><img src="assets/diagrams/alcaraz.svg" alt="深く押し込んでからのドロップショット" width="220" align="right" /></a>

> **シングルス** · 5 球 · 12.64秒 — 深い球で下げさせ、前のスペースを作ってドロップで仕留める。

- **使いどころ**: 連続した深いボールで相手をベースライン後方に押し込み、前衛側コートが空いたとき。 バランスを保って打球でき、ドロップ後も次の返球を十分にカバーできるとき。
- **配球ステップ（詳細）**:
  1. **バック側へ重い深球** — 深いトップスピンをバックハンド側ベースライン付近へ送り、赤を後ろに下げつつ青は中央へリカバリー。
  2. **相手の返球** — 青のミドル付近へボールが戻り、青はバランスを整え、赤も中央復帰を試みます。
  3. **2本目の深い押し込み** — さらにライン際へ深い一撃を送り、赤を後退させながら青がベースライン内へ入ります。
  4. **防戦一方の返球** — 赤がベースライン遠く後ろから苦し紛れに返し、前方のコートが無防備になります。
  5. **同モーションのドロップショット** — 同じテイクバックから逆サイド前方にドロップを落とし、赤に長い斜めダッシュを強います。
- **注意点・前提条件**: まず深さでスペースを作ってから使い、体勢が崩れた状態では無理にドロップを打たないでください。 盲目的に前へ詰めるのではなく、相手の実際の返球を見て次のポジショニングを決めます。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/alcaraz/)**

<br clear="both" />

### 片サイドを固定してオープンコートへ展開 (`nadal`)

<a href="https://www.playspherely.com/tactics/tennis/nadal/"><img src="assets/diagrams/nadal.svg" alt="片サイドを固定してオープンコートへ展開" width="220" align="right" /></a>

> **シングルス** · 7 球 · 17.66秒 — 回り込みフォアで片隅へ釘付けにし、空いたストレートを打ち抜く。

- **使いどころ**: 回り込みフォアハンド（逆クロス）を打つ時間があり、片側へ連続して圧力をかけられるとき。 相手の戻りがバックハンド角へ偏り、逆のサイドラインが空いたとき。
- **配球ステップ（詳細）**:
  1. **回り込み逆クロス** — 青が左へ回り込んで逆クロスを打ち、赤をバックハンド角へ引き出します。
  2. **相手の返球** — ボールがミドルへ返り、赤は中央へリカバリーを試みます。
  3. **同サイドへの連続加圧** — 重い逆クロスをもう一度送り、戻りかけた赤を再び同じコーナーへ釘付けにします。
  4. **相手の返球** — 赤は再び外へ振られ、中央のポジションを奪い返せません。
  5. **立ち位置を完全固定** — 3本目も同じ角へ送り、赤の構えをさらに外側へ固定します。
  6. **遅れた不完全リカバリー** — 赤は中央へ半歩しか戻れず、依然としてバック側へ寄ったままになります。
  7. **インサイドイン（ストレート）決定打** — 青が空いた左サイドのストレートへ鋭く加速し、赤にベースライン横断ダッシュを強います。
- **注意点・前提条件**: バック側へ回り込むと自身のフォア側が大きく空きます。打球の質を見極めて素早く戻りましょう。 ストレート展開はバランスの良い球を選び、ライン際のマージンを残します。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/nadal/)**

<br clear="both" />

### クロスラリーの反復からリカバリーを逆手に取る (`djokovic`)

<a href="https://www.playspherely.com/tactics/tennis/djokovic/"><img src="assets/diagrams/djokovic.svg" alt="クロスラリーの反復からリカバリーを逆手に取る" width="220" align="right" /></a>

> **シングルス** · 7 球 · 17.77秒 — 一定のクロスリズムで予測を固定し、タイミングをずらすダウンザラインで崩す。

- **使いどころ**: バックハンドクロスを安定して同じ深さ・コースに打ち続けられるとき。 相手が毎球の直後に中央へ早く戻り始め、ストレートが空く兆候が見えたとき。
- **配球ステップ（詳細）**:
  1. **深いバックハンドクロス** — 青が安定した深いバッククロスを打ち、中央方向へ一歩戻ります。
  2. **相手の返球** — 赤がクロスへ返球し、通常のセンターリカバリーを始めます。
  3. **同方向・同テンポの反復** — 同じコースとリズムを続け、双方とも予測可能なクロスラリーに入ります。
  4. **相手の返球** — 赤はインパクト後、無意識に中央方向へ戻る癖を続けます。
  5. **予測を固定する3球目** — 3本目のクロスにより、赤は「次も斜めに来る」と強く思い込みます。
  6. **早いリカバリーの癖** — 赤が中央へ早めにステップし、バック側のストレートが大きく空きます。
  7. **バックハンド・ダウンザライン** — 同じ構えから青がストレートへ鋭く切り替え、逆を突かれた赤の足を止めます。
- **注意点・前提条件**: コース変更には確かなバランス、前でのクリーンな打点、ネットとサイドラインの余裕が必要です。 決まった球数にこだわらず、相手の実際の動き出しを見てタイミングを選びます。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/djokovic/)**

<br clear="both" />

### ワイドサーブ ＋ パートナーのポーチ (`wide-poach`)

<a href="https://www.playspherely.com/tactics/tennis/wide-poach/"><img src="assets/diagrams/wide-poach.svg" alt="ワイドサーブ ＋ パートナーのポーチ" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 7.51秒 — ワイドサーブでリターナーを外へ引き出し、前衛が斜め前にポーチして決める。

- **使いどころ**: リターナーがクロスリターンを好み、ワイドサーブで確実にコート外へ引き出せるとき。
- **配球ステップ（詳細）**:
  1. **ワイドサーブ** — Aがサービスボックス外角へサーブを打ち、前衛Cがリターナーのインパクトを見極めます。
  2. **Cが斜めにポーチ** — Cがセンターを横切ってポーチに出る同時に、AはCが空けた左側アレーへスライドしてカバーします。
  3. **オープン前場へのアングルボレー** — リターナーがまだ後方に残る間に、Cが逆の浅い角度へボレーを決め、Aが後方を守ります。
- **注意点・前提条件**: 前衛がポーチに出たら、サーバーは必ず空いたストレートアレーをカバーするため横移動してください。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/wide-poach/)**

<br clear="both" />

### ボディサーブ ＋ センター締め (`body-poach`)

<a href="https://www.playspherely.com/tactics/tennis/body-poach/"><img src="assets/diagrams/body-poach.svg" alt="ボディサーブ ＋ センター締め" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 7.55秒 — ボディサーブでスイングを詰まらせ、ペアでセンターコースを封鎖する。

- **使いどころ**: 相手リターナーのテイクバックが大きく、ボディサーブでスイングが詰まりやすいとき。
- **配球ステップ（詳細）**:
  1. **ボディサーブ** — Aがリターナーの腰・身体正面へサーブを打ち、Cはネットで低く構えて待機します。
  2. **ミドルボレーで迎撃** — Cが左側から踏み込んで詰まった中央返球をカットし、Aは早まってスイッチせず右側を守ります。
  3. **オープンへ打ち込みリセット** — Cがリターナー前方のスペースへボレーを決め、左へ戻りながらAが前進して陣形を整えます。
- **注意点・前提条件**: 甘くて浅いボディサーブは強打を招きます。前衛はインパクトまで動かず気配を消しましょう。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/body-poach/)**

<br clear="both" />

### Iフォーメーション ＋ 事前のサイド分担 (`i-formation`)

<a href="https://www.playspherely.com/tactics/tennis/i-formation/"><img src="assets/diagrams/i-formation.svg" alt="Iフォーメーション ＋ 事前のサイド分担" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 7.51秒 — 前衛がセンターT付近に低く構え、サーブ後に事前サイン通り左右へ動く。

- **使いどころ**: 通常のダブルス陣形に相手が慣れてしまい、事前にパートナーと動く方向をサインで共有できるとき。
- **配球ステップ（詳細）**:
  1. **低く構えた味方越しにセンターサーブ** — Cがセンター付近に低くしゃがみサーブ軌道を避けるなか、Aが対角へサーブします。
  2. **事前サイン通りの左側カバー** — Cが左へ動いて左半面を担当し、Aは右側と後方をカバーします。
  3. **ショートアングル・フィニッシュ** — 左レーンを守ったままCが浅いオープンアングルへボレーを打ち、Aも横間隔を保ちます。
- **注意点・前提条件**: 前衛はサーブ軌道を妨げないよう低くかがみ、2人が同じサイドへ動かないよう必ず事前合意します。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/i-formation/)**

<br clear="both" />

### オーストラリアン陣形 ＋ ストレート強制 (`australian`)

<a href="https://www.playspherely.com/tactics/tennis/australian/"><img src="assets/diagrams/australian.svg" alt="オーストラリアン陣形 ＋ ストレート強制" width="220" align="right" /></a>

> **ダブルス** · 4 球 · 8.29秒 — 同サイドスタートで得意なクロスリターンを消し、ストレートへ打たせる。

- **使いどころ**: 相手がクロスリターンは安定している一方、ストレートへの配球を苦手としているとき。
- **配球ステップ（詳細）**:
  1. **同サイドからサーブ** — CがサーバーAと同じサイドに立ち、Aは打球直後に左サイドへ素早く移動します。
  2. **強制したストレートリターンを拾う** — Aが左側へ打たれたストレートリターンを受け止め、Cはセンター方向へ絞ります。
  3. **クロスで相手前衛Dを試す** — Aが前衛D方向へクロスを送球し、Cは右側で次の返球に備えます。
  4. **ネットボレーの応酬へ備える** — DがA側へボレーを返球し、双方が次のラリーに向けてポジションを調整します。
- **注意点・前提条件**: サーバーは打球後すぐ横へダッシュし、空いたストレートアレーを確実にカバーする必要があります。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/australian/)**

<br clear="both" />

### 低いクロスリターン ＋ 連動アプローチ (`low-return`)

<a href="https://www.playspherely.com/tactics/tennis/low-return/"><img src="assets/diagrams/low-return.svg" alt="低いクロスリターン ＋ 連動アプローチ" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 6.81秒 — 前衛を避けてサーバーの足元へ低く返し、ペアで前へ詰める。

- **使いどころ**: サーブ＆ボレーヤーに対し、相手前衛がクロスコースをまだ封じ切れていないとき。
- **配球ステップ（詳細）**:
  1. **前衛を避けてサーバーへ低く返す** — Aが相手前衛Dを避けて前進するサーバーBの足元へ返し、Cも左レーンを前へ詰めます。
  2. **最初のボレーを受け止める** — Aが右側でBのボレーを処理し、Cはレーンを越えずに左側と中央を守ります。
  3. **センターを打ち抜く** — 相手2人が前にいる状況でAが2人の間へ力強く深く打ち、Cがオープン側をケアします。
- **注意点・前提条件**: クロスに返しても必ずローボレーになるわけではありません。前へ詰める前に相手の打点を見てスプリットステップを踏みましょう。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/low-return/)**

<br clear="both" />

### トップスピンロブのリターン ＋ 同時前進 (`return-lob`)

<a href="https://www.playspherely.com/tactics/tennis/return-lob/"><img src="assets/diagrams/return-lob.svg" alt="トップスピンロブのリターン ＋ 同時前進" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 7.16秒 — 詰める前衛の頭上をロブで越してスイッチを強要し、ペアでネットを取る。

- **使いどころ**: 相手前衛がネット際まで極端に詰めており、頭上に高いロブの空間があるとき。
- **配球ステップ（詳細）**:
  1. **前衛を越えるロブ** — ロブに対してBが横へ走りDがスイッチで下がる間、通過を確認してAとCが同時に前へ詰めます。
  2. **苦しい返球をコート内で叩く** — Aがコート内側でBの苦しい返球を迎撃し、Cが左側と中央を守ります。
  3. **オープン短角へボレー決定** — Bが戻る前にAが空いた目の前のショートアングルへボレーを差し込みます。
- **注意点・前提条件**: 浅い・低いロブはスマッシュの餌食になります。相手前衛の頭を確実に越えたのを確認してからペアで前へ出ましょう。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/return-lob/)**

<br clear="both" />

### ダブル前衛 ＋ 深いボレーからの短角フィニッシュ (`two-up`)

<a href="https://www.playspherely.com/tactics/tennis/two-up/"><img src="assets/diagrams/two-up.svg" alt="ダブル前衛 ＋ 深いボレーからの短角フィニッシュ" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 6.59秒 — 深いボレーで相手をベースラインに釘付けにし、次のボールを短角に落とす。

- **使いどころ**: 自分たちのペアが2人ともネットを取り、相手がベースライン後方に押し込められているとき。
- **配球ステップ（詳細）**:
  1. **深く押さえるボレー** — Aが深いボレーで相手を後ろに釘付けにし、Cが無理のない範囲で中央へ寄ります。
  2. **味方がミドル返球を処理** — Cが自分寄りのセンター返球を捌き、Aが逆サイドをカバーします。
  3. **ショートアングルで仕留める** — 相手がまだ後ろに残っている間に、Cが次のボレーを浅い前方の角へ柔らかく落とします。
- **注意点・前提条件**: 2人同時にネットへ詰め過ぎないでください。ロブへの警戒とセンターの隙間を常に意識しましょう。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/two-up/)**

<br clear="both" />

### Iフォーメーション攻略：空いたセンター返し (`beat-i`)

<a href="https://www.playspherely.com/tactics/tennis/beat-i/"><img src="assets/diagrams/beat-i.svg" alt="Iフォーメーション攻略：空いたセンター返し" width="220" align="right" /></a>

> **ダブルス** · 3 球 · 7.06秒 — 前衛が動いた逆のオープンセンターを突き、前衛のカバー範囲を外す。

- **使いどころ**: Iフォーメーションで前衛がサーブ後に明確にどちらか一方のサイドへ動くとき。
- **配球ステップ（詳細）**:
  1. **空いたセンターへリターン** — Dが外側へ動いた隙を突き、AがDのリーチを外してセンター後方のサーバーBへ打ちます。
  2. **浮いた返球にパートナーが詰める** — Bから少し浮いた返球を見てCが前へ詰めてカットし、Aはロブに備えます。
  3. **逆サイドへアングル決定** — Dが遠いサイドに残されたままの状態で、CがBの前方の浅いアングルへボレーを決めます。
- **注意点・前提条件**: もし前衛がサイドへ動かずセンターに残った場合は、機械的に中央へ打たず空いたコースへ切り替えます。

**[👉 3Dインタラクティブ再生を開く →](https://www.playspherely.com/tactics/tennis/beat-i/)**

<br clear="both" />

---

<h2 id="all-20-tactics">全20戦術パターン一覧</h2>

構造化データは `data/tactics.json` に収録されています。検索対応の3D版は **[playspherely.com/ja/tactics/](https://www.playspherely.com/ja/tactics/)** から利用できます。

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

> **[👉 インタラクティブ3D戦術ボードを開く（全20パターン）→](https://www.playspherely.com/ja/tactics/)**

---

<h2 id="playbooks-and-ai-skill">プレイブック＆AIコーチ Agent Skill</h2>

- **[ダブルス戦術判断マトリクス](docs/doubles-decision-matrix.md)** — 相手の陣形や傾向に応じた即応パターン表。
- **[シングルスポイント構築ガイド](docs/singles-pattern-playbook.md)** — 練習メニューへの落とし込みガイド。
- **[クラブ実践ドリル集](docs/club-drills-from-tactics.md)** — 20戦術に対応する制約付きコート練習メニュー。
- **AI Coach Skill（[`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md)）** — Claude Code / Cursor / Codex 等に読み込むと、`data/tactics.json` から課題に合う戦術と3D再生リンクを提案します。

---

<h2 id="companion-tools-research">無料オンラインツール集＆2026ラケット装備データ研究（757モデル）</h2>

戦術研究とあわせて使える登録不要のWeb計算機＆2026年実測データ研究（全リンク `playspherely.com/sitemap.xml` 検証済み）：

- **[無料ラケットスポーツ Web ツール集（35+ 計算機・スコアボード）](https://www.playspherely.com/tools/)**
- **[2026 ラケット装備データ研究（757 モデル：テニス319・バドミントン225・ピックルボール109・ストリング104）](https://www.playspherely.com/research/racket-specs-2026/)**
- **[テニスラケット選びガイド（日本語）](https://www.playspherely.com/ja/tennis/rackets/)**
- **[レッドテープ＆スイングウェイト計算機](https://www.playspherely.com/tools/tennis-lead-tape-calculator/)**
- **[NTRP ↔ UTR ↔ DUPR レーティング変換ツール](https://www.playspherely.com/tools/tennis-rating-converter/)**
- **[スマホ1台コート撮影アングル計算機](https://www.playspherely.com/tools/court-camera-calculator/)**
- **[グランドスラム 3D コートエクスプローラー](https://www.playspherely.com/tools/grand-slam-3d/)**

---

<h2 id="tennis-ai-landscape">テニスAI動画編集・コーチングアプリ比較</h2>

戦術を覚えた後は、実際の試合映像でポジショニングや球の深さを検証するのが近道です（各社公式サイトおよびストア公開仕様に基づく客観比較）：

| アプリ | 対応環境 | 主な役割 | 強みと正直な制約 |
| :--- | :--- | :--- | :--- |
| **[Spherely (小球圈)](https://www.playspherely.com/tennis/)** | iOS, Android, HarmonyOS (34 languages) | AI rally auto-editing + AI stroke coaching + training profile + 35+ free web tools | Covers 6 racket sports cross-platform in one workflow; not an automated line-call referee or official NTRP/UTR rating |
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
| [`Spherely/awesome-tennis-ai`](https://github.com/Spherely/awesome-tennis-ai) | Twin open-source registry of 70 verified Tennis AI resources (consumer coaching apps, smart courts, AI ball machines, CV models, datasets & papers) in 6 locales. |
| [`Spherely/awesome-badminton-ai`](https://github.com/Spherely/awesome-badminton-ai) | Sister open-source registry of 66 verified Badminton AI resources (TrackNet/MonoTrack/WASB shuttlecock tracking, CoachAI/ShuttleSet datasets & papers) in 6 locales. |
| [`YoungGer/racket-sports-tactics-library`](https://github.com/YoungGer/racket-sports-tactics-library) | Open-source 4-sport (Tennis, Pickleball, Badminton, Table Tennis) 2D/3D tactics engine, 69 challenge lessons, and deterministic physics validator. |
| [`ArtLabss/tennis-tracking`](https://github.com/ArtLabss/tennis-tracking) | Monocular Python HawkEye pipeline combining court detection, player tracking, and ball bounce estimation. |
| [`yastrebksv/TrackNet`](https://github.com/yastrebksv/TrackNet) | PyTorch TrackNet implementation for high-speed small-ball heatmap tracking across broadcast & match frames. |
| [`MaximeBataille/tennis_tracking`](https://github.com/MaximeBataille/tennis_tracking) | End-to-end tennis match player + ball detection pipeline built on court homography and TrackNet. |
| [`gchlebus/tennis-court-detection`](https://github.com/gchlebus/tennis-court-detection) | Classic automatic tennis court line detection and perspective homography algorithm. |
| [`jdpulgarin/Tennis-MoCap`](https://github.com/jdpulgarin/Tennis-MoCap) | 3D optical motion-capture stroke dataset collected from 17 competitive tennis players (CC BY-SA 3.0 — attributed where used cleanly online). |

---

## 戦術コントリビュート

**[Submit a Tennis Tactic Issue](.github/ISSUE_TEMPLATE/submit-tactic.yml)** または PR（`CONTRIBUTING.md`）から新しい戦術を提案できます。

---

<div align="center"><sub>Maintained by [Spherely](https://www.playspherely.com/ja/) · Data & Docs: CC BY 4.0 · Scripts & Skill: MIT</sub></div>
