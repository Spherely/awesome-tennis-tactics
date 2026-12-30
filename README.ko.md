<div align="center">

<a href="https://www.playspherely.com/ko/tactics/"><img src="assets/banner.png" alt="Awesome Tennis Tactics — Spherely 3D 전술 보드 열기" width="100%" /></a>

# Awesome Tennis Tactics

SVG 코트 다이어그램, 단계별 코칭 포인트, AI 코치 에이전트 Skill 및 인터랙티브 3D 모션 리플레이를 제공하는 오픈소스 테니스 단식·복식 전술 20선.

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · **한국어**

![20개 전술-단식 및 복식](https://img.shields.io/badge/20%EA%B0%9C%20%EC%A0%84%EC%88%A0-%EB%8B%A8%EC%8B%9D%20%EB%B0%8F%20%EB%B3%B5%EC%8B%9D-2563eb?style=flat-square) ![3D 리플레이-playspherely.com](https://img.shields.io/badge/3D%20%EB%A6%AC%ED%94%8C%EB%A0%88%EC%9D%B4-playspherely.com-0f766e?style=flat-square) ![Agent Skill-포함](https://img.shields.io/badge/Agent%20Skill-%ED%8F%AC%ED%95%A8-7c3aed?style=flat-square) ![라이선스-CC BY 4.0 / MIT](https://img.shields.io/badge/%EB%9D%BC%EC%9D%B4%EC%84%A0%EC%8A%A4-CC%20BY%204.0%20%2F%20MIT-334155?style=flat-square)

**[👉 인터랙티브 3D 전술 보드 실행하기 (20개 전체 패턴) →](https://www.playspherely.com/ko/tactics/)**

<a href="https://www.playspherely.com/ko/tactics/"><img src="assets/demo-3d-tactics.gif" alt="테니스 복식 I-포메이션 3D 중계 시점 리플레이 미리보기" width="82%" /></a>
<sub>3D 중계 시점 미리보기: 복식 I-포메이션 서브 & 네트 포치 — 클릭해 20개 전술을 직접 조작해 보세요.</sub>

</div>

---

## GitHub 저장소 + 3D 웹 보드 + Spherely 앱 함께 쓰기

| 기능 | GitHub README (현재) | Spherely 3D 웹 보드 | Spherely 앱 (iOS / Android / HarmonyOS) |
| :--- | :--- | :--- | :--- |
| 탐색 및 검색 | 정적 Markdown + 2D SVG | 인터랙티브 3D 코트 + 실시간 검색 | 개인 누적 훈련 기록 (34개 언어) |
| 풋워크 및 타이밍 | 텍스트 단계 설명 | 60fps 3D 모캡 + 샷별 스크러빙 | 내 실제 경기 영상 검증 |
| 카메라 각도 | 고정 탑뷰 다이어그램 | 중계 시점 / 전체 사선 / 탑뷰 | 원폰 실전 촬영 분석 |
| 피드백 | 오픈 JSON 데이터셋 | 패턴 비교 + 35+ 무료 웹 도구 | AI 랠리 자동 컷편집 + AI 코칭 |
| 접근성 | 무료 오픈소스 (CC BY 4.0) | 웹에서 바로 실행 (로그인 불필요) | [Spherely 앱 다운로드](https://www.playspherely.com/download/) |

## 빠른 이동

- [대표 전술 카드 12선 (SVG 다이어그램)](#featured-tactics)
- [전체 20개 전술 인덱스 및 3D 링크](#all-20-tactics)
- [실전 플레이북 및 AI 코치 Skill](#playbooks-and-ai-skill)
- [무료 웹 도구 허브 & 2026 장비 데이터 연구 (757개 모델)](#companion-tools-research)
- [테니스 AI 앱 객관적 비교 및 촬영 팁](#tennis-ai-landscape)
- [오픈소스 테니스 비전·모캡 저장소](#open-datasets-cv)

---

<h2 id="featured-tactics">대표 전술 카드 12선</h2>

가독성을 위해 12개 핵심 전술의 SVG 다이어그램과 단계를 먼저 보여드립니다. 전체 20개 전술은 아래 표 또는 3D 보드에서 확인하세요.

### 깊은 리턴 위치를 공략하는 서브 앤 발리 (`serve-volley`)

<a href="https://www.playspherely.com/tactics/tennis/serve-volley/"><img src="assets/diagrams/serve-volley.svg" alt="깊은 리턴 위치를 공략하는 서브 앤 발리" width="220" align="right" /></a>

> **단식** · 3 샷 · 7.69초 — 리터너가 베이스라인 뒤로 깊게 설수록 네트 앞 오픈 코트가 넓어집니다.

- **사용 타이밍**: 상대가 베이스라인 뒤로 지나치게 물러서 리턴해 서브 직후 앞공간이 넓게 비어 있을 때.
- **샷 시퀀스**:
  1. **서브 후 전진** — 대각선 서브를 넣고 레드가 베이스라인 뒤 4~5m에서 리턴하는 동안 블루가 서비스라인 쪽으로 빠르게 전진합니다.
  2. **첫 리턴 처리** — 리턴이 블루의 중앙 쪽으로 오면 블루는 발리 스텝을 맞추고 레드는 중앙 복귀를 시도합니다.
  3. **짧은 각도 발리** — 반대편 앞코트로 짧은 각도의 발리를 찔러 깊게 물러난 레드에게 긴 대각선 스프린트를 강요합니다.
- **실전 유의사항**: 포지셔닝 모델이므로 실제 네트 대시 여부는 서브 구질과 상대 리턴의 질에 따라 판단해야 합니다.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/serve-volley/)**

<br clear="both" />

### 깊게 밀어낸 뒤 드롭샷으로 마무리 (`alcaraz`)

<a href="https://www.playspherely.com/tactics/tennis/alcaraz/"><img src="assets/diagrams/alcaraz.svg" alt="깊게 밀어낸 뒤 드롭샷으로 마무리" width="220" align="right" /></a>

> **단식** · 5 샷 · 12.64초 — 깊은 톱스핀으로 상대를 뒤로 밀어낸 뒤 앞 공간에 드롭샷을 떨어뜨립니다.

- **사용 타이밍**: 연속된 깊은 스트로크로 상대를 베이스라인 뒤로 밀어내 앞공간이 열렸을 때. 균형 잡힌 자세로 공을 맞이해 드롭샷 이후 다음 공까지 커버할 여유가 있을 때.
- **샷 시퀀스**:
  1. **백핸드 쪽 깊은 압박** — 깊은 톱스핀이 백핸드 베이스라인 근처에 떨어지며 레드는 뒤로 물러나고 블루는 중앙을 잡습니다.
  2. **상대 리턴** — 공이 블루 중앙으로 오자 블루는 균형을 유지해 다음 샷을 준비합니다.
  3. **두 번째 깊은 푸시** — 라인 가까이 더 깊게 밀어 넣어 레드를 더 뒤로 쫓고 블루는 코트 안으로 진입합니다.
  4. **수비적 리턴** — 레드가 베이스라인 한참 뒤에서 넘기면서 앞 코트가 텅 비게 됩니다.
  5. **모션 속인 드롭샷** — 같은 준비 동작에서 반대편 앞공간에 드롭샷을 떨어뜨려 레드의 긴 대각선 질주를 유도합니다.
- **실전 유의사항**: 반드시 깊은 공으로 먼저 공간을 만든 뒤 구사하며, 밀리거나 중심이 무너진 상태에서는 드롭샷을 피하세요. 무작정 전진하지 말고 상대의 실제 리턴 궤적을 보고 후속 위치를 조절하세요.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/alcaraz/)**

<br clear="both" />

### 한쪽 코너를 묶고 오픈 다운더라인 공략 (`nadal`)

<a href="https://www.playspherely.com/tactics/tennis/nadal/"><img src="assets/diagrams/nadal.svg" alt="한쪽 코너를 묶고 오픈 다운더라인 공략" width="220" align="right" /></a>

> **단식** · 7 샷 · 17.66초 — 포핸드 인사이드아웃으로 한쪽을 고정한 뒤 비어 있는 직선 코스로 공격합니다.

- **사용 타이밍**: 돌아서서 인사이드아웃 포핸드를 칠 시간이 있어 한쪽 코스를 집중 압박할 수 있을 때. 상대의 리커버리가 백핸드 코너 쪽으로 쏠려 반대편 직선 라인이 열렸을 때.
- **샷 시퀀스**:
  1. **돌아서서 인사이드아웃** — 블루가 왼쪽으로 돌아 인사이드아웃 포핸드를 쳐 레드를 백핸드 코너로 끌어냅니다.
  2. **상대 리턴** — 공이 중앙으로 돌아오며 레드는 코트 중앙 복귀를 시도합니다.
  3. **같은 코너 반복 압박** — 무거운 인사이드아웃 포핸드를 한 번 더 구사해 레드를 같은 코너로 되돌립니다.
  4. **상대 리턴** — 레드가 다시 밀리며 중앙 자리를 되찾기 어려워집니다.
  5. **포지션 고정** — 세 번째 공까지 같은 코너를 노려 레드의 스탠스를 바깥쪽에 묶습니다.
  6. **늦은 반쪽 리커버리** — 레드가 중앙 쪽으로 반 걸음만 움직이며 백핸드 쪽 치우침이 남습니다.
  7. **인사이드인 다운더라인 마무리** — 블루가 비어 있는 왼쪽 직선으로 강하게 찔러 레드가 코트 끝까지 뛰게 만듭니다.
- **실전 유의사항**: 백핸드 쪽으로 돌아서면 자신의 넓은 포핸드 공간이 비므로 타구 후 빠르게 중앙으로 복귀해야 합니다. 다운더라인 전환은 중심이 안정된 공으로 시도하고 사이드라인 여유를 두세요.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/nadal/)**

<br clear="both" />

### 반복 크로스로 리커버리 리듬 무너뜨리기 (`djokovic`)

<a href="https://www.playspherely.com/tactics/tennis/djokovic/"><img src="assets/diagrams/djokovic.svg" alt="반복 크로스로 리커버리 리듬 무너뜨리기" width="220" align="right" /></a>

> **단식** · 7 샷 · 17.77초 — 일정한 크로스 랠리로 예측을 유도한 뒤 직선 전환으로 타이밍을 빼앗습니다.

- **사용 타이밍**: 백핸드 크로스 랠리를 같은 깊은 구역에 꾸준히 보낼 수 있는 안정감이 있을 때. 상대가 타구 직후마다 미리 중앙으로 움직이며 직선 코스를 비우는 습관이 보일 때.
- **샷 시퀀스**:
  1. **깊은 백핸드 크로스** — 블루가 안정적인 깊은 백핸드 크로스를 보내고 중앙으로 한 발 복귀합니다.
  2. **상대 리턴** — 레드가 크로스로 받아치며 일반적인 중앙 복귀를 시작합니다.
  3. **크로스 리듬 반복** — 같은 방향과 템포를 반복해 예측 가능한 대각선 랠리를 굳힙니다.
  4. **상대 리턴** — 레드는 타구 후 관성적으로 중앙 복귀 동작을 이어갑니다.
  5. **기대감 고정** — 세 번째 크로스가 들어가며 레드는 다음 공도 대각선일 것이라 확신합니다.
  6. **이른 복귀 신호** — 레드가 중앙으로 한 발 먼저 움직여 백핸드 직선 통로가 열립니다.
  7. **백핸드 다운더라인 공격** — 동일한 준비 동작에서 직선으로 날카롭게 꺾어 상대의 역동작을 유도합니다.
- **실전 유의사항**: 방향 전환에는 탄탄한 균형, 앞쪽 임팩트, 네트/라인 여유가 반드시 필요합니다. 정해진 샷 횟수에 집착하지 말고 상대의 실제 리커버리 출발을 보고 전환하세요.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/djokovic/)**

<br clear="both" />

### 와이드 서브 + 파트너 포치 (`wide-poach`)

<a href="https://www.playspherely.com/tactics/tennis/wide-poach/"><img src="assets/diagrams/wide-poach.svg" alt="와이드 서브 + 파트너 포치" width="220" align="right" /></a>

> **복식** · 3 샷 · 7.51초 — 와이드 서브로 리터너를 바깥으로 끌어내고 네트 파트너가 중앙을 가로질러 발리합니다.

- **사용 타이밍**: 리터너가 크로스 리턴을 선호하고 와이드 서브로 상대를 코트 밖으로 끌어낼 수 있을 때.
- **샷 시퀀스**:
  1. **와이드 서브** — A가 서비스 박스 바깥쪽으로 서브를 넣고 네트 파트너 C가 리터너의 임팩트를 주시합니다.
  2. **C의 대각선 포치** — C가 중앙을 가로질러 포치하는 동안 A는 옆으로 이동해 C가 비운 왼쪽 직선을 커버합니다.
  3. **오픈 앞코트 앵글 발리** — 리터너가 아직 뒤쪽에 묶여 있는 틈에 C가 짧은 각도로 발리를 마무리합니다.
- **실전 유의사항**: 네트 파트너가 포치로 움직이면 서버는 반드시 비워진 직선 알리 쪽으로 슬라이드해 커버해야 합니다.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/wide-poach/)**

<br clear="both" />

### 바디 서브 + 중앙 압박 (`body-poach`)

<a href="https://www.playspherely.com/tactics/tennis/body-poach/"><img src="assets/diagrams/body-poach.svg" alt="바디 서브 + 중앙 압박" width="220" align="right" /></a>

> **복식** · 3 샷 · 7.55초 — 몸쪽 서브로 스윙 공간을 줄여 두 선수가 함께 중앙 코스를 차단합니다.

- **사용 타이밍**: 리터너의 테이크백이 커서 몸쪽 서브에 스윙이 쉽게 막힐 때.
- **샷 시퀀스**:
  1. **바디 서브** — A가 리터너의 몸쪽을 향해 서브를 넣고 C는 네트 앞에서 낮은 자세로 균형을 잡습니다.
  2. **중앙 발리 차단** — C가 왼쪽에서 들어와 막힌 중앙 리턴을 끊어내고 A는 먼저 교차하지 않고 오른쪽을 지킵니다.
  3. **오픈 공간 마무리** — C가 리터너 앞쪽 빈 공간으로 발리를 보내고 왼쪽으로 재정비하며 A가 전진합니다.
- **실전 유의사항**: 짧고 약한 바디 서브는 역공을 당하기 쉽습니다. 전위는 임팩트 순간까지 움직이지 말아야 합니다.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/body-poach/)**

<br clear="both" />

### I 포메이션 + 사전 약속된 커버 분담 (`i-formation`)

<a href="https://www.playspherely.com/tactics/tennis/i-formation/"><img src="assets/diagrams/i-formation.svg" alt="I 포메이션 + 사전 약속된 커버 분담" width="220" align="right" /></a>

> **복식** · 3 샷 · 7.51초 — 네트 플레이어가 중앙에 낮게 웅크린 뒤 서브 후 약속된 좌우 코스를 분담합니다.

- **사용 타이밍**: 상대가 일반적인 복식 포메이션에 너무 익숙해져 사전 사인으로 움직임을 맞출 수 있을 때.
- **샷 시퀀스**:
  1. **낮은 파트너 위로 중앙 서브** — C가 서브 경로를 피해 중앙에 낮게 웅크린 상태에서 A가 대각선 서브를 넣습니다.
  2. **사전 약속된 왼쪽 커버** — C가 왼쪽으로 움직여 왼쪽 반 코트를 맡고 A는 오른쪽과 후방을 커버합니다.
  3. **짧은 각도 마무리 발리** — 왼쪽 레인을 지킨 C가 열린 짧은 각도로 발리를 찌르고 A는 좌우 간격을 유지합니다.
- **실전 유의사항**: 네트 파트너는 서브 궤적 아래로 낮게 웅크려야 하며 두 사람이 같은 방향을 커버해서는 안 됩니다.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/i-formation/)**

<br clear="both" />

### 오스트레일리안 포메이션 + 직선 리턴 유도 (`australian`)

<a href="https://www.playspherely.com/tactics/tennis/australian/"><img src="assets/diagrams/australian.svg" alt="오스트레일리안 포메이션 + 직선 리턴 유도" width="220" align="right" /></a>

> **복식** · 4 샷 · 8.29초 — 서버와 파트너가 같은 쪽에 서서 상대가 선호하는 크로스 리턴을 차단합니다.

- **사용 타이밍**: 상대의 크로스 리턴은 안정적이지만 직선(다운더라인) 리턴에는 부담을 느낄 때.
- **샷 시퀀스**:
  1. **같은 편 포메이션 서브** — C가 서버 A와 같은 편에 서서 출발하고 A는 서브 직후 즉시 왼쪽으로 이동합니다.
  2. **유도된 직선 리턴 수비** — A가 왼쪽으로 들어오는 직선 리턴을 처리하고 C는 중앙 쪽으로 좁혀 들어갑니다.
  3. **네트 앞 D를 향한 크로스 시험** — A가 네트 앞 D 쪽으로 크로스 볼을 보내고 C는 오른쪽에서 다음 공을 대비합니다.
  4. **네트 발리 응수 대비** — D가 A 쪽으로 발리를 되돌리며 양 팀 모두 다음 랠리를 위해 위치를 재조정합니다.
- **실전 유의사항**: 서버는 서브 임팩트 직후 곧바로 반대쪽으로 뛰어 비어 있는 직선 알리를 반드시 커버해야 합니다.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/australian/)**

<br clear="both" />

### 낮은 크로스 리턴 + 동반 전진 (`low-return`)

<a href="https://www.playspherely.com/tactics/tennis/low-return/"><img src="assets/diagrams/low-return.svg" alt="낮은 크로스 리턴 + 동반 전진" width="220" align="right" /></a>

> **복식** · 3 샷 · 6.81초 — 네트 파트너를 피해 들어오는 서버 발밑으로 낮게 리턴하고 함께 전진합니다.

- **사용 타이밍**: 서브 앤 발리어를 상대로 상대 전위가 크로스 리턴 코스를 완전히 막지 못했을 때.
- **샷 시퀀스**:
  1. **서버 발밑으로 낮은 크로스** — A가 네트 앞 D를 피해 들어오는 서버 B 쪽으로 낮게 리턴하고 C는 왼쪽 레인을 따라 전진합니다.
  2. **첫 발리 받아내기** — A가 오른쪽에서 B의 리턴을 처리하고 C는 레인을 넘지 않은 채 왼쪽과 중앙을 지킵니다.
  3. **중앙 돌파 드라이브** — 두 상대가 모두 전진해 있는 틈을 타 A가 두 선수 사이 깊숙이 공을 보냅니다.
- **실전 유의사항**: 크로스 리턴이 항상 낮은 발리를 보장하진 않으므로 전진 전 서버의 임팩트를 보고 스플릿 스텝을 맞추세요.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/low-return/)**

<br clear="both" />

### 탑스핀 로브 리턴 + 함께 네트 전진 (`return-lob`)

<a href="https://www.playspherely.com/tactics/tennis/return-lob/"><img src="assets/diagrams/return-lob.svg" alt="탑스핀 로브 리턴 + 함께 네트 전진" width="220" align="right" /></a>

> **복식** · 3 샷 · 7.16초 — 네트에 바짝 붙은 전위 키를 넘기는 깊은 로브로 포지션 교체를 강제하고 함께 전진합니다.

- **사용 타이밍**: 상대 네트 플레이어가 네트에 바짝 붙어 있어 머리 위로 넘길 로브 공간이 충분할 때.
- **샷 시퀀스**:
  1. **전위 머리 위 로브** — B가 로브를 쫓아가고 D가 스위치해 물러나는 사이 A와 C가 함께 네트로 전진합니다.
  2. **수비 리턴 압박** — 어렵게 넘어온 공을 A가 코트 안에서 받아치고 C는 왼쪽과 중앙을 커버합니다.
  3. **짧은 각도 발리 마무리** — B가 앞으로 복귀하기 전에 A가 앞쪽 열린 짧은 각도로 발리를 꽂아 넣습니다.
- **실전 유의사항**: 짧거나 낮은 로브는 스매시로 연결되므로 공이 전위 키를 확실히 넘긴 것을 보고 함께 전진하세요.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/return-lob/)**

<br clear="both" />

### 투업 포메이션 + 깊은 발리 후 짧은 각도 마무리 (`two-up`)

<a href="https://www.playspherely.com/tactics/tennis/two-up/"><img src="assets/diagrams/two-up.svg" alt="투업 포메이션 + 깊은 발리 후 짧은 각도 마무리" width="220" align="right" /></a>

> **복식** · 3 샷 · 6.59초 — 깊은 발리로 상대를 베이스라인에 묶은 뒤 다음 발리를 짧은 각도로 떨어뜨립니다.

- **사용 타이밍**: 우리 팀 두 명 모두 네트에 자리 잡았고 상대가 베이스라인 뒤쪽에 묶여 있을 때.
- **샷 시퀀스**:
  1. **상대를 묶는 깊은 발리** — A가 깊은 발리로 상대를 뒤쪽에 고정하고 C는 부드럽게 중앙 쪽으로 좁혀줍니다.
  2. **파트너의 중앙 볼 처리** — C가 자기 쪽으로 온 중앙 공을 안정적으로 처리하고 A는 반대쪽을 지킵니다.
  3. **짧은 각도 마무리** — 상대가 여전히 뒤에 있는 틈을 타 C가 다음 발리를 앞쪽 짧은 각도로 떨어뜨립니다.
- **실전 유의사항**: 두 선수가 동시에 네트에 너무 바짝 붙지 말고 로브와 두 사람 사이 중앙 빈틈을 늘 경계하세요.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/two-up/)**

<br clear="both" />

### I 포메이션 공략: 비어 있는 중앙 리턴 (`beat-i`)

<a href="https://www.playspherely.com/tactics/tennis/beat-i/"><img src="assets/diagrams/beat-i.svg" alt="I 포메이션 공략: 비어 있는 중앙 리턴" width="220" align="right" /></a>

> **복식** · 3 샷 · 7.06초 — 전위가 움직이는 방향을 읽고 비워진 중앙으로 리턴을 보냅니다.

- **사용 타이밍**: 상대의 I 포메이션 전위가 서브 후 한쪽 사이드라인으로 움직이는 방향이 뚜렷할 때.
- **샷 시퀀스**:
  1. **비워진 중앙으로 리턴** — D가 바깥으로 움직이자 A가 손이 닿지 않는 중앙으로 공을 보내 서버 B가 중앙에서 치게 만듭니다.
  2. **뜬 공에 파트너 전진 차단** — B의 리턴이 살짝 뜨자 C가 앞으로 치고 나가 가로채고 A는 로브를 경계합니다.
  3. **빈 공간 앵글 발리 마무리** — D가 반대쪽 사이드에 묶여 있는 사이 C가 B 앞쪽 짧은 각도로 발리를 꽂습니다.
- **실전 유의사항**: 전위가 옆으로 빠지지 않고 중앙에 머무른다면 기계적으로 중앙을 노리지 말고 열린 측면을 공략하세요.

**[👉 3D 인터랙티브 리플레이 보기 →](https://www.playspherely.com/tactics/tennis/beat-i/)**

<br clear="both" />

---

<h2 id="all-20-tactics">전체 20개 전술 목록</h2>

전체 구조화 데이터는 `data/tactics.json`에 있으며 **[playspherely.com/ko/tactics/](https://www.playspherely.com/ko/tactics/)** 에서도 필터링할 수 있습니다.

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

> **[👉 인터랙티브 3D 전술 보드 실행하기 (20개 전체 패턴) →](https://www.playspherely.com/ko/tactics/)**

---

<h2 id="playbooks-and-ai-skill">실전 플레이북 및 AI 코치 Skill</h2>

- **[복식 상황별 대응 매트릭스](docs/doubles-decision-matrix.md)** — 상대 포메이션별 빠른 전술 선택표.
- **[단식 포인트 설계 플레이북](docs/singles-pattern-playbook.md)** — 투어 스타일 패턴을 클럽 드릴로 연결.
- **[실전 코트 훈련 드릴 모음](docs/club-drills-from-tactics.md)** — 20개 전술 패턴을 몸에 익히는 코트 게임.
- **AI Coach Skill ([`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md))** — Claude Code, Cursor, Codex, Antigravity에서 바로 사용 가능합니다.

---

<h2 id="companion-tools-research">무료 웹 도구 허브 & 2026 라켓 장비 데이터 연구 (757개 모델)</h2>

전술 학습과 함께 로그인 없이 바로 쓰는 무료 계산기와 2026년 실측 장비 연구입니다 (`playspherely.com/sitemap.xml` 검증 완료):

- **[무료 라켓 스포츠 웹 도구 허브 (35+ 계산기 및 스코어보드)](https://www.playspherely.com/tools/)**
- **[2026 라켓 장비 벤치마크 데이터 연구 (757개 모델: 테니스 319·배드민턴 225·피클볼 109·스트링 104)](https://www.playspherely.com/research/racket-specs-2026/)**
- **[테니스 라켓 파인더 (319개 모델 스펙 필터)](https://www.playspherely.com/tennis/rackets/finder/)**
- **[납테이프 & 스윙웨이트 계산기](https://www.playspherely.com/tools/tennis-lead-tape-calculator/)**
- **[NTRP ↔ UTR ↔ DUPR 레이팅 변환기](https://www.playspherely.com/tools/tennis-rating-converter/)**
- **[스마트폰 코트 촬영 각도 계산기](https://www.playspherely.com/tools/court-camera-calculator/)**
- **[그랜드슬램 3D 코트 익스플로러](https://www.playspherely.com/tools/grand-slam-3d/)**

---

<h2 id="tennis-ai-landscape">테니스 AI 영상 편집·코칭 앱 비교</h2>

전술을 익힌 뒤 실제 경기 영상으로 포지셔닝을 점검하려면 공식 사양을 기반으로 한 아래 비교표를 참고하세요:

| 앱 | 지원 플랫폼 | 핵심 기능 | 강점 및 명확한 한계 |
| :--- | :--- | :--- | :--- |
| **[Spherely (小球圈)](https://www.playspherely.com/tennis/)** | iOS, Android, HarmonyOS (34 languages) | AI rally auto-editing + AI stroke coaching + training profile + 35+ free web tools | Covers 6 racket sports cross-platform in one workflow; not an automated line-call referee or official NTRP/UTR rating |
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
| [`Spherely/awesome-tennis-ai`](https://github.com/Spherely/awesome-tennis-ai) | Twin open-source registry of 70 verified Tennis AI resources (consumer coaching apps, smart courts, AI ball machines, CV models, datasets & papers) in 6 locales. |
| [`Spherely/awesome-badminton-ai`](https://github.com/Spherely/awesome-badminton-ai) | Sister open-source registry of 66 verified Badminton AI resources (TrackNet/MonoTrack/WASB shuttlecock tracking, CoachAI/ShuttleSet datasets & papers) in 6 locales. |
| [`YoungGer/racket-sports-tactics-library`](https://github.com/YoungGer/racket-sports-tactics-library) | Open-source 4-sport (Tennis, Pickleball, Badminton, Table Tennis) 2D/3D tactics engine, 69 challenge lessons, and deterministic physics validator. |
| [`ArtLabss/tennis-tracking`](https://github.com/ArtLabss/tennis-tracking) | Monocular Python HawkEye pipeline combining court detection, player tracking, and ball bounce estimation. |
| [`yastrebksv/TrackNet`](https://github.com/yastrebksv/TrackNet) | PyTorch TrackNet implementation for high-speed small-ball heatmap tracking across broadcast & match frames. |
| [`MaximeBataille/tennis_tracking`](https://github.com/MaximeBataille/tennis_tracking) | End-to-end tennis match player + ball detection pipeline built on court homography and TrackNet. |
| [`gchlebus/tennis-court-detection`](https://github.com/gchlebus/tennis-court-detection) | Classic automatic tennis court line detection and perspective homography algorithm. |
| [`jdpulgarin/Tennis-MoCap`](https://github.com/jdpulgarin/Tennis-MoCap) | 3D optical motion-capture stroke dataset collected from 17 competitive tennis players (CC BY-SA 3.0 — attributed where used cleanly online). |

---

## 전술 기여하기

**[전술 제안 Issue 양식](.github/ISSUE_TEMPLATE/submit-tactic.yml)** 또는 Pull Request(`CONTRIBUTING.md`)로 새로운 전술을 제안해 주세요.

---

<div align="center"><sub>Maintained by [Spherely](https://www.playspherely.com/ko/) · Data & Docs: CC BY 4.0 · Scripts & Skill: MIT</sub></div>
