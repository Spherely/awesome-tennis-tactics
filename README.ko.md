<div align="center">

<a href="https://www.playspherely.com/tactics/"><img src="assets/banner.svg" alt="Awesome Tennis Tactics — Spherely 3D 전술 보드 열기" width="100%" /></a>

# Awesome Tennis Tactics

SVG 코트 다이어그램, 단계별 코칭 포인트, AI 코치 에이전트 Skill 및 인터랙티브 3D 모션 리플레이를 제공하는 오픈소스 테니스 단식·복식 전술 20선.

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · **한국어**

![20개 전술-단식 및 복식](https://img.shields.io/badge/20%EA%B0%9C%20%EC%A0%84%EC%88%A0-%EB%8B%A8%EC%8B%9D%20%EB%B0%8F%20%EB%B3%B5%EC%8B%9D-2563eb?style=flat-square) ![3D 리플레이-playspherely.com](https://img.shields.io/badge/3D%20%EB%A6%AC%ED%94%8C%EB%A0%88%EC%9D%B4-playspherely.com-0f766e?style=flat-square) ![Agent Skill-포함](https://img.shields.io/badge/Agent%20Skill-%ED%8F%AC%ED%95%A8-7c3aed?style=flat-square) ![라이선스-CC BY 4.0 / MIT](https://img.shields.io/badge/%EB%9D%BC%EC%9D%B4%EC%84%A0%EC%8A%A4-CC%20BY%204.0%20%2F%20MIT-334155?style=flat-square)

**[👉 인터랙티브 3D 전술 보드 실행하기 (20개 전체 패턴) →](https://www.playspherely.com/tactics/)**

</div>

---

## GitHub 저장소 + 3D 웹 보드 + Spherely 앱 함께 쓰기

| 기능 | GitHub README (현재) | Spherely 3D 웹 보드 | Spherely 앱 (iOS / Android) |
| :--- | :--- | :--- | :--- |
| 탐색 및 검색 | 정적 Markdown + 2D SVG | 인터랙티브 3D 코트 + 실시간 검색 | 개인 누적 훈련 기록 |
| 풋워크 및 타이밍 | 텍스트 단계 설명 | 60fps 3D 모캡 + 샷별 스크러빙 | 내 실제 경기 영상 검증 |
| 카메라 각도 | 고정 탑뷰 다이어그램 | 전체 / 베이스라인 / 탑뷰 전환 | 원폰 실전 촬영 분석 |
| 피드백 | 오픈 JSON 데이터셋 | 상황별 전술 패턴 비교 | AI 랠리 자동 컷편집 + AI 코칭 |
| 접근성 | 무료 오픈소스 (CC BY 4.0) | 웹에서 바로 실행 (로그인 불필요) | [Spherely 앱 다운로드](https://www.playspherely.com/download/) |

## 빠른 이동

- [대표 전술 카드 12선 (SVG 다이어그램)](#featured-tactics)
- [전체 20개 전술 인덱스 및 3D 링크](#all-20-tactics)
- [실전 플레이북 및 AI 코치 Skill](#playbooks-and-ai-skill)
- [테니스 AI 앱 객관적 비교 및 촬영 팁](#tennis-ai-landscape)
- [오픈소스 테니스 비전·모캡 저장소](#open-datasets-cv)

---

<h2 id="featured-tactics">대표 전술 카드 12선</h2>

가독성을 위해 12개 핵심 전술의 SVG 다이어그램과 단계를 먼저 보여드립니다. 전체 20개 전술은 아래 표 또는 3D 보드에서 확인하세요.

### 깊은 리턴 위치를 공략하는 서브 앤 발리 (`serve-volley`)

<a href="https://www.playspherely.com/tactics/tennis/serve-volley/"><img src="assets/diagrams/serve-volley.svg" alt="깊은 리턴 위치를 공략하는 서브 앤 발리" width="220" align="right" /></a>

> **단식** · 3 샷 · 7.69초 — 리터너가 베이스라인 뒤로 깊게 설수록 네트 앞 오픈 코트가 넓어집니다.

- **사용 타이밍**: Your opponent stands unusually deep on return, leaving wide space forward after your serve.
- **샷 시퀀스**:
  1. **Serve and Move Forward** — Hit a legal diagonal serve while Red returns 4–5m behind the baseline; Blue advances immediately toward the service line.
  2. **Absorb the Return** — Return lands toward Blue's middle; Blue adjusts footwork into the volley while Red tries to recover centrally.
  3. **Short-Angle Volley** — Angled volley into the opposite forecourt forces Red to sprint diagonally from deep behind the baseline.
- **실전 유의사항**: This is a positioning model; serve quality and the actual incoming return determine whether rushing the net is safe.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/serve-volley/)**

<br clear="both" />

### 깊게 밀어낸 뒤 드롭샷으로 마무리 (`alcaraz`)

<a href="https://www.playspherely.com/tactics/tennis/alcaraz/"><img src="assets/diagrams/alcaraz.svg" alt="깊게 밀어낸 뒤 드롭샷으로 마무리" width="220" align="right" /></a>

> **단식** · 5 샷 · 12.64초 — 깊은 톱스핀으로 상대를 뒤로 밀어낸 뒤 앞 공간에 드롭샷을 떨어뜨립니다.

- **사용 타이밍**: Repeated deep balls push the opponent well behind the baseline, opening the forecourt. You arrive balanced on the incoming ball and can still cover the next reply after dropping short.
- **샷 시퀀스**:
  1. **Heavy Depth to Backhand** — Deep topspin lands near the backhand baseline; Red steps back behind the line while Blue recovers centrally.
  2. **Opponent Reply** — Ball returns near Blue's middle; Blue prepares on balance while Red tries to recover.
  3. **Second Deep Push** — A second ball lands even closer to the baseline, pushing Red further back as Blue steps inside the court.
  4. **Defended Reply** — Red hits back from deep behind the baseline, leaving the front court unguarded.
  5. **Disguised Drop Shot** — From the same preparation, Blue drops short to the open side, forcing Red into a long diagonal sprint.
- **실전 유의사항**: Earn space with depth first; never force a drop shot when jammed or off balance. Adjust your follow-up position based on the opponent's actual reply rather than rushing blindly.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/alcaraz/)**

<br clear="both" />

### 한쪽 코너를 묶고 오픈 다운더라인 공략 (`nadal`)

<a href="https://www.playspherely.com/tactics/tennis/nadal/"><img src="assets/diagrams/nadal.svg" alt="한쪽 코너를 묶고 오픈 다운더라인 공략" width="220" align="right" /></a>

> **단식** · 7 샷 · 17.66초 — 포핸드 인사이드아웃으로 한쪽을 고정한 뒤 비어 있는 직선 코스로 공격합니다.

- **사용 타이밍**: Incoming ball gives you time to run around to your inside-out forehand and pressure one side. The opponent's recovery clearly biases the backhand corner, exposing the opposite sideline.
- **샷 시퀀스**:
  1. **Run-Around Inside-Out** — Blue steps left to hit an inside-out forehand crosscourt, pulling Red toward the backhand corner.
  2. **Opponent Reply** — Ball returns toward middle; Red attempts to recover toward center.
  3. **Repeat Corner Pressure** — Another heavy inside-out forehand forces Red to reverse back into the same corner.
  4. **Opponent Reply** — Red is stretched again and struggles to reclaim central court.
  5. **Lock the Position** — A third ball into the same corner pins Red's stance further off-center.
  6. **Late Partial Recovery** — Red takes only half a step back toward center, still shaded toward the backhand side.
  7. **Inside-In Line Strike** — Blue accelerates inside-in down the open left line, forcing Red to sprint across the entire baseline.
- **실전 유의사항**: Running around your backhand exposes your own wide forehand side—judge ball quality and recover quickly. Choose a balanced ball for the down-the-line change and keep margin inside the lines.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/nadal/)**

<br clear="both" />

### 반복 크로스로 리커버리 리듬 무너뜨리기 (`djokovic`)

<a href="https://www.playspherely.com/tactics/tennis/djokovic/"><img src="assets/diagrams/djokovic.svg" alt="반복 크로스로 리커버리 리듬 무너뜨리기" width="220" align="right" /></a>

> **단식** · 7 샷 · 17.77초 — 일정한 크로스 랠리로 예측을 유도한 뒤 직선 전환으로 타이밍을 빼앗습니다.

- **사용 타이밍**: Your backhand crosscourt rally is steady enough to repeatedly drive balls deep into the same zone. You spot the opponent cheating early toward center after each shot, opening the line.
- **샷 시퀀스**:
  1. **Deep Backhand Crosscourt** — Blue establishes a steady deep backhand crosscourt and recovers one step toward center.
  2. **Opponent Reply** — Red answers crosscourt and begins standard recovery toward the middle.
  3. **Repeat the Crosscourt** — Same direction and tempo lock both players into a predictable crosscourt exchange.
  4. **Opponent Reply** — Red continues recovering automatically toward the middle after contact.
  5. **Lock the Expectation** — A third crosscourt deepens Red's habit of anticipating another diagonal ball.
  6. **Early Recovery Tell** — Red takes an early step toward the middle, exposing the backhand line.
  7. **Backhand Line Strike** — With identical preparation, Blue redirects sharply down the line as Red freezes on the wrong foot.
- **실전 유의사항**: Changing direction requires solid balance, clean contact out in front, and safe net/sideline margin. Read the opponent's actual recovery trigger instead of forcing the line change after a fixed shot count.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/djokovic/)**

<br clear="both" />

### 와이드 서브 + 파트너 포치 (`wide-poach`)

<a href="https://www.playspherely.com/tactics/tennis/wide-poach/"><img src="assets/diagrams/wide-poach.svg" alt="와이드 서브 + 파트너 포치" width="220" align="right" /></a>

> **복식** · 3 샷 · 7.51초 — 와이드 서브로 리터너를 바깥으로 끌어내고 네트 파트너가 중앙을 가로질러 발리합니다.

- **사용 타이밍**: The returner favors crosscourt returns and your wide serve reliably pulls them off the court.
- **샷 시퀀스**:
  1. **Wide Serve** — A serves wide into the diagonal box while net partner C watches the returner's contact.
  2. **C Cuts Diagonally** — C poaches across the middle while A slides laterally to cover the left sideline left by C.
  3. **Angled Volley to Open Forecourt** — With the returner still pinned deep, C volleys into the open short angle while A guards behind.
- **실전 유의사항**: Once the net partner poaches, the server must slide across to cover the vacated sideline against a down-the-line reply.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/wide-poach/)**

<br clear="both" />

### 바디 서브 + 중앙 압박 (`body-poach`)

<a href="https://www.playspherely.com/tactics/tennis/body-poach/"><img src="assets/diagrams/body-poach.svg" alt="바디 서브 + 중앙 압박" width="220" align="right" /></a>

> **복식** · 3 샷 · 7.55초 — 몸쪽 서브로 스윙 공간을 줄여 두 선수가 함께 중앙 코스를 차단합니다.

- **사용 타이밍**: The returner uses a big backswing and struggles when jammed by a serve into the body.
- **샷 시퀀스**:
  1. **Body Serve** — A serves directly at the returner's hip/body while C stays low and balanced at the net.
  2. **Middle Volley Intercept** — C steps from the left to cut off the jammed middle reply while A holds the right lane without switching early.
  3. **Finish Into Open Space** — C punches the volley into the open space ahead of the returner and resets left while A tracks forward.
- **실전 유의사항**: A short, weak body serve invites an aggressive swing; the net player should stay still until contact so they don't tip their move.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/body-poach/)**

<br clear="both" />

### I 포메이션 + 사전 약속된 커버 분담 (`i-formation`)

<a href="https://www.playspherely.com/tactics/tennis/i-formation/"><img src="assets/diagrams/i-formation.svg" alt="I 포메이션 + 사전 약속된 커버 분담" width="220" align="right" /></a>

> **복식** · 3 샷 · 7.51초 — 네트 플레이어가 중앙에 낮게 웅크린 뒤 서브 후 약속된 좌우 코스를 분담합니다.

- **사용 타이밍**: The returner is too comfortable against standard doubles positioning and you can signal moves beforehand.
- **샷 시퀀스**:
  1. **Center Serve Over Low Partner** — C crouches low in the middle out of the serve path as A serves diagonally.
  2. **Pre-Planned Left Coverage** — C breaks left to take the left half while A covers the right side and deep lane behind.
  3. **Short-Angle Finish** — Holding the left lane, C punches a volley into the open short angle as A maintains lateral spacing.
- **실전 유의사항**: The net player must stay low below the serve trajectory and both partners must never cover the same side.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/i-formation/)**

<br clear="both" />

### 오스트레일리안 포메이션 + 직선 리턴 유도 (`australian`)

<a href="https://www.playspherely.com/tactics/tennis/australian/"><img src="assets/diagrams/australian.svg" alt="오스트레일리안 포메이션 + 직선 리턴 유도" width="220" align="right" /></a>

> **복식** · 4 샷 · 8.29초 — 서버와 파트너가 같은 쪽에 서서 상대가 선호하는 크로스 리턴을 차단합니다.

- **사용 타이밍**: The opponent hits steady crosscourt returns but lacks comfort redirecting down the line.
- **샷 시퀀스**:
  1. **Same-Side Serve Setup** — C starts on the same side as server A; A immediately moves left after contact.
  2. **Cover the Line Return** — A intercepts the forced down-the-line return on the left while C pinches toward center.
  3. **Test Crosscourt vs Net** — A sends a crosscourt ball toward D at net while C stays ready on the right side.
  4. **Net Volley Reply** — D volleys back toward A's side, requiring both sides to adjust for the next exchange.
- **실전 유의사항**: The server must sprint across immediately after serving to cover the exposed down-the-line alley.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/australian/)**

<br clear="both" />

### 낮은 크로스 리턴 + 동반 전진 (`low-return`)

<a href="https://www.playspherely.com/tactics/tennis/low-return/"><img src="assets/diagrams/low-return.svg" alt="낮은 크로스 리턴 + 동반 전진" width="220" align="right" /></a>

> **복식** · 3 샷 · 6.81초 — 네트 파트너를 피해 들어오는 서버 발밑으로 낮게 리턴하고 함께 전진합니다.

- **사용 타이밍**: Facing a serve-and-volleyer when the net partner has not sealed the crosscourt return lane.
- **샷 시퀀스**:
  1. **Crosscourt to the Server** — A steers the return past net player D toward incoming server B as C steps up the left lane.
  2. **Absorb the First Volley** — A handles B's reply on the right while C guards the left and center without crossing lanes.
  3. **Drive Through the Middle** — With both opponents up at net, A drives the reply firmly deep between them while C covers the open side.
- **실전 유의사항**: A crosscourt return does not guarantee a low volley—watch the server's contact and split-step before closing in.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/low-return/)**

<br clear="both" />

### 탑스핀 로브 리턴 + 함께 네트 전진 (`return-lob`)

<a href="https://www.playspherely.com/tactics/tennis/return-lob/"><img src="assets/diagrams/return-lob.svg" alt="탑스핀 로브 리턴 + 함께 네트 전진" width="220" align="right" /></a>

> **복식** · 3 샷 · 7.16초 — 네트에 바짝 붙은 전위 키를 넘기는 깊은 로브로 포지션 교체를 강제하고 함께 전진합니다.

- **사용 타이밍**: The opposing net player crowds the net tightly, leaving high space overhead for a deep lob.
- **샷 시퀀스**:
  1. **Lob Over the Net Player** — B scrambles across to chase the lob as D switches back; A and C advance together once the ball clears.
  2. **Step In on the Defensive Reply** — A meets the scrambled reply inside the court while C covers left and center.
  3. **Short-Angle Volley Finish** — Before B can recover forward, A punches a volley into the open short angle in front of them.
- **실전 유의사항**: A short or low lob will be put away with an overhead—confirm the ball clears the net player before moving forward.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/return-lob/)**

<br clear="both" />

### 투업 포메이션 + 깊은 발리 후 짧은 각도 마무리 (`two-up`)

<a href="https://www.playspherely.com/tactics/tennis/two-up/"><img src="assets/diagrams/two-up.svg" alt="투업 포메이션 + 깊은 발리 후 짧은 각도 마무리" width="220" align="right" /></a>

> **복식** · 3 샷 · 6.59초 — 깊은 발리로 상대를 베이스라인에 묶은 뒤 다음 발리를 짧은 각도로 떨어뜨립니다.

- **사용 타이밍**: Your pair holds both spots at the net while the opponents remain pinned near the baseline.
- **샷 시퀀스**:
  1. **Deep Pinning Volley** — A punches a deep volley to hold the opponents back as C slides gently toward center.
  2. **Partner Covers Middle Reply** — C handles the middle reply on their side while A protects the opposite half.
  3. **Short-Angle Putaway** — With the opponents still stuck deep, C angles the next volley softly into the open forecourt.
- **실전 유의사항**: Avoid crowding right on top of the net together—stay alert for lobs and protect the center gap.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/two-up/)**

<br clear="both" />

### I 포메이션 공략: 비어 있는 중앙 리턴 (`beat-i`)

<a href="https://www.playspherely.com/tactics/tennis/beat-i/"><img src="assets/diagrams/beat-i.svg" alt="I 포메이션 공략: 비어 있는 중앙 리턴" width="220" align="right" /></a>

> **복식** · 3 샷 · 7.06초 — 전위가 움직이는 방향을 읽고 비워진 중앙으로 리턴을 보냅니다.

- **사용 타이밍**: Against an I-formation where the net player visibly commits toward one sideline after the serve.
- **샷 시퀀스**:
  1. **Drive Into the Vacated Middle** — With D committing wide, A sends the return past D's reach so deep server B has to play from the center.
  2. **Partner Closes on the High Reply** — Spotting a lifted reply from B, C steps forward to intercept while A watches for a lob.
  3. **Angled Putaway** — With D still pinned on the far side, C volleys into the open short angle ahead of B.
- **실전 유의사항**: If the net player holds the middle instead of breaking wide, adjust to the open wing rather than hitting mechanically.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/beat-i/)**

<br clear="both" />

---

<h2 id="all-20-tactics">전체 20개 전술 목록</h2>

전체 구조화 데이터는 `data/tactics.json`에 있으며 **[playspherely.com/tactics/](https://www.playspherely.com/tactics/)** 에서도 필터링할 수 있습니다.

| # | 전술 이름 | 종목 | 분류 | 샷 수 | 핵심 요약 | 3D 보기 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **깊은 리턴 위치를 공략하는 서브 앤 발리** (`serve-volley`) | 단식 | 단식 포인트 설계 (6) | 3 | 리터너가 베이스라인 뒤로 깊게 설수록 네트 앞 오픈 코트가 넓어집니다. | [3D →](https://www.playspherely.com/tactics/tennis/serve-volley/) |
| 2 | **깊게 밀어낸 뒤 드롭샷으로 마무리** (`alcaraz`) | 단식 | 단식 포인트 설계 (6) | 5 | 깊은 톱스핀으로 상대를 뒤로 밀어낸 뒤 앞 공간에 드롭샷을 떨어뜨립니다. | [3D →](https://www.playspherely.com/tactics/tennis/alcaraz/) |
| 3 | **한쪽 코너를 묶고 오픈 다운더라인 공략** (`nadal`) | 단식 | 단식 포인트 설계 (6) | 7 | 포핸드 인사이드아웃으로 한쪽을 고정한 뒤 비어 있는 직선 코스로 공격합니다. | [3D →](https://www.playspherely.com/tactics/tennis/nadal/) |
| 4 | **반복 크로스로 리커버리 리듬 무너뜨리기** (`djokovic`) | 단식 | 단식 포인트 설계 (6) | 7 | 일정한 크로스 랠리로 예측을 유도한 뒤 직선 전환으로 타이밍을 빼앗습니다. | [3D →](https://www.playspherely.com/tactics/tennis/djokovic/) |
| 5 | **매 샷마다 상대의 시간을 빼앗는 라이징 압박** (`sinner`) | 단식 | 단식 포인트 설계 (6) | 5 | 베이스라인 안쪽에서 빠른 타이밍으로 타구해 상대의 준비 시간을 줄입니다. | [3D →](https://www.playspherely.com/tactics/tennis/sinner/) |
| 6 | **사이드라인 밖으로 끌어낸 뒤 오픈 코트 공략** (`swiatek`) | 단식 | 단식 포인트 설계 (6) | 5 | 중앙 → 사이드라인 → 코트 밖으로 끌어낸 후 반대쪽 넓은 공간을 노립니다. | [3D →](https://www.playspherely.com/tactics/tennis/swiatek/) |
| 7 | **와이드 서브 + 파트너 포치** (`wide-poach`) | 복식 | 복식 서브 포메이션 (5) | 3 | 와이드 서브로 리터너를 바깥으로 끌어내고 네트 파트너가 중앙을 가로질러 발리합니다. | [3D →](https://www.playspherely.com/tactics/tennis/wide-poach/) |
| 8 | **바디 서브 + 중앙 압박** (`body-poach`) | 복식 | 복식 서브 포메이션 (5) | 3 | 몸쪽 서브로 스윙 공간을 줄여 두 선수가 함께 중앙 코스를 차단합니다. | [3D →](https://www.playspherely.com/tactics/tennis/body-poach/) |
| 9 | **I 포메이션 + 사전 약속된 커버 분담** (`i-formation`) | 복식 | 복식 서브 포메이션 (5) | 3 | 네트 플레이어가 중앙에 낮게 웅크린 뒤 서브 후 약속된 좌우 코스를 분담합니다. | [3D →](https://www.playspherely.com/tactics/tennis/i-formation/) |
| 10 | **오스트레일리안 포메이션 + 직선 리턴 유도** (`australian`) | 복식 | 복식 서브 포메이션 (5) | 4 | 서버와 파트너가 같은 쪽에 서서 상대가 선호하는 크로스 리턴을 차단합니다. | [3D →](https://www.playspherely.com/tactics/tennis/australian/) |
| 11 | **페이크 포치 + 직선 수비** (`fake-poach`) | 복식 | 복식 서브 포메이션 (5) | 3 | 중앙으로 움직이는 척해 직선 리턴을 유도한 뒤 빠르게 돌아와 알리를 막습니다. | [3D →](https://www.playspherely.com/tactics/tennis/fake-poach/) |
| 12 | **낮은 크로스 리턴 + 동반 전진** (`low-return`) | 복식 | 복식 리턴 전술 (3) | 3 | 네트 파트너를 피해 들어오는 서버 발밑으로 낮게 리턴하고 함께 전진합니다. | [3D →](https://www.playspherely.com/tactics/tennis/low-return/) |
| 13 | **직선 리턴 + 중앙 커버** (`return-line`) | 복식 | 복식 리턴 전술 (3) | 3 | 상대 네트 플레이어가 일찍 움직이면 직선으로 뚫고 파트너가 즉시 중앙을 메웁니다. | [3D →](https://www.playspherely.com/tactics/tennis/return-line/) |
| 14 | **탑스핀 로브 리턴 + 함께 네트 전진** (`return-lob`) | 복식 | 복식 리턴 전술 (3) | 3 | 네트에 바짝 붙은 전위 키를 넘기는 깊은 로브로 포지션 교체를 강제하고 함께 전진합니다. | [3D →](https://www.playspherely.com/tactics/tennis/return-lob/) |
| 15 | **투업 포메이션 + 깊은 발리 후 짧은 각도 마무리** (`two-up`) | 복식 | 복식 네트 & 수비 전환 (6) | 3 | 깊은 발리로 상대를 베이스라인에 묶은 뒤 다음 발리를 짧은 각도로 떨어뜨립니다. | [3D →](https://www.playspherely.com/tactics/tennis/two-up/) |
| 16 | **지속적인 중앙 압박** (`middle-pressure`) | 복식 | 복식 네트 & 수비 전환 (6) | 3 | 두 상대 사이로 공을 보내 각도를 좁히면서 좌우 수비 균형을 유지합니다. | [3D →](https://www.playspherely.com/tactics/tennis/middle-pressure/) |
| 17 | **투백 수비 + 짧은 볼 동시 전진** (`two-back`) | 복식 | 복식 네트 & 수비 전환 (6) | 4 | 두 선수가 베이스라인에서 균형 있게 수비하다가 짧은 볼이 오면 함께 전진합니다. | [3D →](https://www.playspherely.com/tactics/tennis/two-back/) |
| 18 | **로브 허용 후 스위치 커버** (`lob-switch`) | 복식 | 복식 네트 & 수비 전환 (6) | 3 | 한 선수가 대각선 뒤로 로브를 쫓아가고 넘겨진 전위는 반대쪽 후방을 커버합니다. | [3D →](https://www.playspherely.com/tactics/tennis/lob-switch/) |
| 19 | **I 포메이션 공략: 비어 있는 중앙 리턴** (`beat-i`) | 복식 | 복식 네트 & 수비 전환 (6) | 3 | 전위가 움직이는 방향을 읽고 비워진 중앙으로 리턴을 보냅니다. | [3D →](https://www.playspherely.com/tactics/tennis/beat-i/) |
| 20 | **원업 원백: 로브 후 스위치 백업** (`lob-cover`) | 복식 | 복식 네트 & 수비 전환 (6) | 3 | 후위 파트너가 로브를 처리하는 동안 전위는 반대편 서비스라인으로 물러나 빈틈을 메웁니다. | [3D →](https://www.playspherely.com/tactics/tennis/lob-cover/) |

> **[👉 인터랙티브 3D 전술 보드 실행하기 (20개 전체 패턴) →](https://www.playspherely.com/tactics/)**

---

<h2 id="playbooks-and-ai-skill">실전 플레이북 및 AI 코치 Skill</h2>

- **[복식 상황별 대응 매트릭스](docs/doubles-decision-matrix.md)** — 상대 포메이션별 빠른 전술 선택표.
- **[단식 포인트 설계 플레이북](docs/singles-pattern-playbook.md)** — 투어 스타일 패턴을 클럽 드릴로 연결.
- **[실전 코트 훈련 드릴 모음](docs/club-drills-from-tactics.md)** — 20개 전술 패턴을 몸에 익히는 코트 게임.
- **AI Coach Skill ([`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md))** — Claude Code, Cursor, Codex, Antigravity에서 바로 사용 가능합니다.

---

<h2 id="tennis-ai-landscape">테니스 AI 영상 편집·코칭 앱 비교</h2>

전술을 익힌 뒤 실제 경기 영상으로 포지셔닝을 점검하려면 공식 사양을 기반으로 한 아래 비교표를 참고하세요:

| 앱 | 지원 플랫폼 | 핵심 기능 | 강점 및 명확한 한계 |
| :--- | :--- | :--- | :--- |
| **[Spherely (小球圈)](https://www.playspherely.com/tennis/)** | iOS, Android | AI rally auto-editing + AI stroke coaching + training profile | Covers 6 racket sports cross-platform in one workflow; not an automated line-call referee or official NTRP/UTR rating |
| **[SwingVision](https://swing.vision/)** | iOS, iPadOS, Apple Watch, Android (13+ import) | Fence-mounted match tracking, heatmaps & live Apple Watch line calls | Deepest Apple match telemetry & line calls; live in-app recording/Watch line calls require Apple hardware |
| **[AceCue](https://acecue.app/)** | iOS, Android | Short stroke clip AI scoring (6 strokes, top-3 fixes & drills) | Fast cross-platform stroke phase feedback; single-stroke clip focus rather than full-match rally cutting |
| **[FormCourt](https://formcourt.com/)** | iPhone only (iOS 17+) | On-device 31-checkpoint pose scoring for serve, forehand, backhand | Published checkpoint rubric & local processing; iPhone-only with no full-match highlight cutting |
| **[OnForm](https://onform.com/)** | iOS, iPadOS, Android, Web/Mac | Coach–athlete slow-motion markup, voiceover & side-by-side compare | Gold standard for remote human coach feedback; manual review rather than automated dead-time cutting |
| **[Tennis Caddy](https://tenniscaddy.app/)** | iPhone, iPad, Mac, Apple Watch | Racket/string lifespan tracking, match log & social cards | Great Apple gear/string-hour tracking; no Android version or computer-vision stroke video analysis |
| **[Spintip](https://spintip.com/)** | iOS, iPadOS, Android | Baseline match point cutting, rating estimate & optional human coach review | Cross-platform match point segmentation for tennis/pickleball; narrower multi-sport coaching archive |
| **[Ten-Fifty5](https://www.ten-fifty5.com/)** | Web browser | Upload pre-recorded match files (phone/GoPro/DSLR) for 18-KPI heatmaps | Device-agnostic post-match telemetry; web upload match workflow rather than mobile quick drill feedback |

### 스마트폰 1대 코트 촬영 체크리스트

- **거치 위치**: 베이스라인 뒤 펜스나 1.6~2.2m 삼각대에 고정하여 복식 사이드라인까지 담습니다.
- **프레임 레이트**: `1080p 60fps`로 스플릿 스텝과 바운드 깊이를 선명하게 기록합니다.
- **효율적 리뷰**: **[AI 코칭용 촬영 가이드](https://www.playspherely.com/guides/how-to-film-for-ai-coaching/)** 를 참고해 죽은 시간을 자동 편집하세요.

---

<h2 id="open-datasets-cv">오픈소스 테니스 CV 및 모캡 저장소</h2>

볼 트래킹 및 코트 라인 인식 연구에 검증된 오픈소스 프로젝트:

| Repository | Focus |
| :--- | :--- |
| [`ArtLabss/tennis-tracking`](https://github.com/ArtLabss/tennis-tracking) | Monocular Python HawkEye pipeline combining court detection, player tracking, and ball bounce estimation. |
| [`yastrebksv/TrackNet`](https://github.com/yastrebksv/TrackNet) | PyTorch TrackNet implementation for high-speed small-ball heatmap tracking across broadcast & match frames. |
| [`MaximeBataille/tennis_tracking`](https://github.com/MaximeBataille/tennis_tracking) | End-to-end tennis match player + ball detection pipeline built on court homography and TrackNet. |
| [`gchlebus/tennis-court-detection`](https://github.com/gchlebus/tennis-court-detection) | Classic automatic tennis court line detection and perspective homography algorithm. |
| [`jdpulgarin/Tennis-MoCap`](https://github.com/jdpulgarin/Tennis-MoCap) | 3D optical motion-capture stroke dataset collected from 17 competitive tennis players (CC BY-SA 3.0 — attributed where used cleanly online). |

---

## 전술 기여하기

**[전술 제안 Issue 양식](.github/ISSUE_TEMPLATE/submit-tactic.yml)** 또는 Pull Request(`CONTRIBUTING.md`)로 새로운 전술을 제안해 주세요.

---

<div align="center"><sub>Maintained by [Spherely](https://www.playspherely.com/) · Data & Docs: CC BY 4.0 · Scripts & Skill: MIT</sub></div>
