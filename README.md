<div align="center">

<a href="https://www.playspherely.com/tactics/"><img src="assets/banner.png" alt="Awesome Tennis Tactics — Launch Interactive 3D Tactics Board on Spherely" width="100%" /></a>

# Awesome Tennis Tactics

Open-source library of 20 verified singles & doubles tennis tactics with 2D vector diagrams, coaching cues, an AI Coach Agent Skill, and interactive 3D motion-capture replays.

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · [한국어](README.ko.md)

![20 Patterns-Singles & Doubles](https://img.shields.io/badge/20%20Patterns-Singles%20%26%20Doubles-2563eb?style=flat-square) ![3D Replay-playspherely.com](https://img.shields.io/badge/3D%20Replay-playspherely.com-0f766e?style=flat-square) ![Agent Skill-Included](https://img.shields.io/badge/Agent%20Skill-Included-7c3aed?style=flat-square) ![License-CC BY 4.0 / MIT](https://img.shields.io/badge/License-CC%20BY%204.0%20%2F%20MIT-334155?style=flat-square)

**[👉 Launch Interactive 3D Tactics Board (All 20 Patterns) →](https://www.playspherely.com/tactics/)**

<a href="https://www.playspherely.com/tactics/"><img src="assets/demo-3d-tactics.gif" alt="Live 3D TV-Broadcast preview of the Tennis I-Formation doubles serve and net poach" width="82%" /></a>
<sub>Live 3D TV-Broadcast preview: I-Formation doubles serve & pre-planned poach — click to scrub all 20 patterns interactively.</sub>

</div>

---

## Why Use Both This Repo & the Interactive 3D Board?

| Capability | GitHub README (Here) | Spherely 3D Web Board | Spherely App (iOS, Android & HarmonyOS) |
| :--- | :--- | :--- | :--- |
| Reading & Search | Static Markdown + 2D SVG | Interactive 3D court + live search | Full training history (34 languages) |
| Player Motion & Timing | Text shot sequence | 60fps 3D MoCap + step scrubber | Your real match clips |
| Camera Angles | Fixed top-down diagram | TV Broadcast / 3/4 Court / Top-Down | Multi-angle phone footage |
| Video & Feedback | Pattern theory & JSON dataset | Compare patterns + 35+ free web tools | AI rally auto-editing + AI coaching |
| Cost & Access | Free & Open Source (CC BY 4.0) | Free on web (no login required) | [Download Spherely App](https://www.playspherely.com/download/) |

## Quick Navigation

- [Featured Pattern Cards (12 Shown · Static Preview)](#featured-tactics)
- [Complete 20-Pattern Directory & 3D Links](#all-20-tactics)
- [Playbooks & AI Coach Agent Skill](#playbooks-and-ai-skill)
- [Free Companion Web Tools & 2026 Gear Study (757 Models)](#companion-tools-research)
- [Objective Tennis AI Apps & Filming Guides](#tennis-ai-landscape)
- [Open-Source Tennis CV & MoCap Repos](#open-datasets-cv)

---

<h2 id="featured-tactics">Featured Pattern Cards (12 Representative Patterns)</h2>

Showing 12 of 20 patterns inline so this README stays fast to scan. Open any card's 3D replay link to scrub player footwork frame-by-frame.

### Punishing a Deep Return Position (`serve-volley`)

<a href="https://www.playspherely.com/tactics/tennis/serve-volley/"><img src="assets/diagrams/serve-volley.svg" alt="Punishing a Deep Return Position" width="220" align="right" /></a>

> **Singles** · 3 shots · 7.69s — The deeper the returner stands behind the baseline, the more open court sits at the net.

- **When to use**: Your opponent stands unusually deep on return, leaving wide space forward after your serve.
- **Shot sequence**:
  1. **Serve and Move Forward** — Hit a legal diagonal serve while Red returns 4–5m behind the baseline; Blue advances immediately toward the service line.
  2. **Absorb the Return** — Return lands toward Blue's middle; Blue adjusts footwork into the volley while Red tries to recover centrally.
  3. **Short-Angle Volley** — Angled volley into the opposite forecourt forces Red to sprint diagonally from deep behind the baseline.
- **Boundary / Caution**: This is a positioning model; serve quality and the actual incoming return determine whether rushing the net is safe.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/serve-volley/)**

<br clear="both" />

### Push Deep First, Then Drop Shot Short (`alcaraz`)

<a href="https://www.playspherely.com/tactics/tennis/alcaraz/"><img src="assets/diagrams/alcaraz.svg" alt="Push Deep First, Then Drop Shot Short" width="220" align="right" /></a>

> **Singles** · 5 shots · 12.64s — Deep → deeper → pull forward into short court → finish behind the opponent.

- **When to use**: Repeated deep balls push the opponent well behind the baseline, opening the forecourt. You arrive balanced on the incoming ball and can still cover the next reply after dropping short.
- **Shot sequence**:
  1. **Heavy Depth to Backhand** — Deep topspin lands near the backhand baseline; Red steps back behind the line while Blue recovers centrally.
  2. **Opponent Reply** — Ball returns near Blue's middle; Blue prepares on balance while Red tries to recover.
  3. **Second Deep Push** — A second ball lands even closer to the baseline, pushing Red further back as Blue steps inside the court.
  4. **Defended Reply** — Red hits back from deep behind the baseline, leaving the front court unguarded.
  5. **Disguised Drop Shot** — From the same preparation, Blue drops short to the open side, forcing Red into a long diagonal sprint.
- **Boundary / Caution**: Earn space with depth first; never force a drop shot when jammed or off balance. Adjust your follow-up position based on the opponent's actual reply rather than rushing blindly.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/alcaraz/)**

<br clear="both" />

### Pin One Corner, Then Attack Down the Line (`nadal`)

<a href="https://www.playspherely.com/tactics/tennis/nadal/"><img src="assets/diagrams/nadal.svg" alt="Pin One Corner, Then Attack Down the Line" width="220" align="right" /></a>

> **Singles** · 7 shots · 17.66s — Shift the opponent's court anchor to one corner before firing into the open line.

- **When to use**: Incoming ball gives you time to run around to your inside-out forehand and pressure one side. The opponent's recovery clearly biases the backhand corner, exposing the opposite sideline.
- **Shot sequence**:
  1. **Run-Around Inside-Out** — Blue steps left to hit an inside-out forehand crosscourt, pulling Red toward the backhand corner.
  2. **Opponent Reply** — Ball returns toward middle; Red attempts to recover toward center.
  3. **Repeat Corner Pressure** — Another heavy inside-out forehand forces Red to reverse back into the same corner.
  4. **Opponent Reply** — Red is stretched again and struggles to reclaim central court.
  5. **Lock the Position** — A third ball into the same corner pins Red's stance further off-center.
  6. **Late Partial Recovery** — Red takes only half a step back toward center, still shaded toward the backhand side.
  7. **Inside-In Line Strike** — Blue accelerates inside-in down the open left line, forcing Red to sprint across the entire baseline.
- **Boundary / Caution**: Running around your backhand exposes your own wide forehand side—judge ball quality and recover quickly. Choose a balanced ball for the down-the-line change and keep margin inside the lines.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/nadal/)**

<br clear="both" />

### Repeat Crosscourt to Break Recovery Rhythm (`djokovic`)

<a href="https://www.playspherely.com/tactics/tennis/djokovic/"><img src="assets/diagrams/djokovic.svg" alt="Repeat Crosscourt to Break Recovery Rhythm" width="220" align="right" /></a>

> **Singles** · 7 shots · 17.77s — Build a predictable crosscourt rhythm, then break it cleanly down the line.

- **When to use**: Your backhand crosscourt rally is steady enough to repeatedly drive balls deep into the same zone. You spot the opponent cheating early toward center after each shot, opening the line.
- **Shot sequence**:
  1. **Deep Backhand Crosscourt** — Blue establishes a steady deep backhand crosscourt and recovers one step toward center.
  2. **Opponent Reply** — Red answers crosscourt and begins standard recovery toward the middle.
  3. **Repeat the Crosscourt** — Same direction and tempo lock both players into a predictable crosscourt exchange.
  4. **Opponent Reply** — Red continues recovering automatically toward the middle after contact.
  5. **Lock the Expectation** — A third crosscourt deepens Red's habit of anticipating another diagonal ball.
  6. **Early Recovery Tell** — Red takes an early step toward the middle, exposing the backhand line.
  7. **Backhand Line Strike** — With identical preparation, Blue redirects sharply down the line as Red freezes on the wrong foot.
- **Boundary / Caution**: Changing direction requires solid balance, clean contact out in front, and safe net/sideline margin. Read the opponent's actual recovery trigger instead of forcing the line change after a fixed shot count.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/djokovic/)**

<br clear="both" />

### Wide Serve + Partner Poach (`wide-poach`)

<a href="https://www.playspherely.com/tactics/tennis/wide-poach/"><img src="assets/diagrams/wide-poach.svg" alt="Wide Serve + Partner Poach" width="220" align="right" /></a>

> **Doubles** · 3 shots · 7.51s — Pull the returner wide with your serve so the net partner can cut diagonally across the middle.

- **When to use**: The returner favors crosscourt returns and your wide serve reliably pulls them off the court.
- **Shot sequence**:
  1. **Wide Serve** — A serves wide into the diagonal box while net partner C watches the returner's contact.
  2. **C Cuts Diagonally** — C poaches across the middle while A slides laterally to cover the left sideline left by C.
  3. **Angled Volley to Open Forecourt** — With the returner still pinned deep, C volleys into the open short angle while A guards behind.
- **Boundary / Caution**: Once the net partner poaches, the server must slide across to cover the vacated sideline against a down-the-line reply.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/wide-poach/)**

<br clear="both" />

### Body Serve + Squeeze the Middle (`body-poach`)

<a href="https://www.playspherely.com/tactics/tennis/body-poach/"><img src="assets/diagrams/body-poach.svg" alt="Body Serve + Squeeze the Middle" width="220" align="right" /></a>

> **Doubles** · 3 shots · 7.55s — Jam the returner's swing path with a body serve so both partners close off the center lane.

- **When to use**: The returner uses a big backswing and struggles when jammed by a serve into the body.
- **Shot sequence**:
  1. **Body Serve** — A serves directly at the returner's hip/body while C stays low and balanced at the net.
  2. **Middle Volley Intercept** — C steps from the left to cut off the jammed middle reply while A holds the right lane without switching early.
  3. **Finish Into Open Space** — C punches the volley into the open space ahead of the returner and resets left while A tracks forward.
- **Boundary / Caution**: A short, weak body serve invites an aggressive swing; the net player should stay still until contact so they don't tip their move.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/body-poach/)**

<br clear="both" />

### I-Formation + Pre-Planned Split (`i-formation`)

<a href="https://www.playspherely.com/tactics/tennis/i-formation/"><img src="assets/diagrams/i-formation.svg" alt="I-Formation + Pre-Planned Split" width="220" align="right" /></a>

> **Doubles** · 3 shots · 7.51s — The net player crouches at center T, then both partners split pre-agreed lanes after the serve.

- **When to use**: The returner is too comfortable against standard doubles positioning and you can signal moves beforehand.
- **Shot sequence**:
  1. **Center Serve Over Low Partner** — C crouches low in the middle out of the serve path as A serves diagonally.
  2. **Pre-Planned Left Coverage** — C breaks left to take the left half while A covers the right side and deep lane behind.
  3. **Short-Angle Finish** — Holding the left lane, C punches a volley into the open short angle as A maintains lateral spacing.
- **Boundary / Caution**: The net player must stay low below the serve trajectory and both partners must never cover the same side.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/i-formation/)**

<br clear="both" />

### Australian Formation + Force Down the Line (`australian`)

<a href="https://www.playspherely.com/tactics/tennis/australian/"><img src="assets/diagrams/australian.svg" alt="Australian Formation + Force Down the Line" width="220" align="right" /></a>

> **Doubles** · 4 shots · 8.29s — Server and net partner start on the same side to take away the returner's favorite crosscourt lane.

- **When to use**: The opponent hits steady crosscourt returns but lacks comfort redirecting down the line.
- **Shot sequence**:
  1. **Same-Side Serve Setup** — C starts on the same side as server A; A immediately moves left after contact.
  2. **Cover the Line Return** — A intercepts the forced down-the-line return on the left while C pinches toward center.
  3. **Test Crosscourt vs Net** — A sends a crosscourt ball toward D at net while C stays ready on the right side.
  4. **Net Volley Reply** — D volleys back toward A's side, requiring both sides to adjust for the next exchange.
- **Boundary / Caution**: The server must sprint across immediately after serving to cover the exposed down-the-line alley.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/australian/)**

<br clear="both" />

### Low Crosscourt Return + Follow Forward (`low-return`)

<a href="https://www.playspherely.com/tactics/tennis/low-return/"><img src="assets/diagrams/low-return.svg" alt="Low Crosscourt Return + Follow Forward" width="220" align="right" /></a>

> **Doubles** · 3 shots · 6.81s — Keep the return away from the net poacher, find the rushing server low, and follow in together.

- **When to use**: Facing a serve-and-volleyer when the net partner has not sealed the crosscourt return lane.
- **Shot sequence**:
  1. **Crosscourt to the Server** — A steers the return past net player D toward incoming server B as C steps up the left lane.
  2. **Absorb the First Volley** — A handles B's reply on the right while C guards the left and center without crossing lanes.
  3. **Drive Through the Middle** — With both opponents up at net, A drives the reply firmly deep between them while C covers the open side.
- **Boundary / Caution**: A crosscourt return does not guarantee a low volley—watch the server's contact and split-step before closing in.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/low-return/)**

<br clear="both" />

### Topspin Return Lob + Advance Together (`return-lob`)

<a href="https://www.playspherely.com/tactics/tennis/return-lob/"><img src="assets/diagrams/return-lob.svg" alt="Topspin Return Lob + Advance Together" width="220" align="right" /></a>

> **Doubles** · 3 shots · 7.16s — Lift a deep lob over the aggressive net player to force an opponent switch, then close the net together.

- **When to use**: The opposing net player crowds the net tightly, leaving high space overhead for a deep lob.
- **Shot sequence**:
  1. **Lob Over the Net Player** — B scrambles across to chase the lob as D switches back; A and C advance together once the ball clears.
  2. **Step In on the Defensive Reply** — A meets the scrambled reply inside the court while C covers left and center.
  3. **Short-Angle Volley Finish** — Before B can recover forward, A punches a volley into the open short angle in front of them.
- **Boundary / Caution**: A short or low lob will be put away with an overhead—confirm the ball clears the net player before moving forward.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/return-lob/)**

<br clear="both" />

### Both at Net + Deep-Then-Short Combo (`two-up`)

<a href="https://www.playspherely.com/tactics/tennis/two-up/"><img src="assets/diagrams/two-up.svg" alt="Both at Net + Deep-Then-Short Combo" width="220" align="right" /></a>

> **Doubles** · 3 shots · 6.59s — Pin the opponents behind the baseline with a deep volley first, then drop the next ball into the short angle.

- **When to use**: Your pair holds both spots at the net while the opponents remain pinned near the baseline.
- **Shot sequence**:
  1. **Deep Pinning Volley** — A punches a deep volley to hold the opponents back as C slides gently toward center.
  2. **Partner Covers Middle Reply** — C handles the middle reply on their side while A protects the opposite half.
  3. **Short-Angle Putaway** — With the opponents still stuck deep, C angles the next volley softly into the open forecourt.
- **Boundary / Caution**: Avoid crowding right on top of the net together—stay alert for lobs and protect the center gap.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/two-up/)**

<br clear="both" />

### Beating the I-Formation: Return Back Through the Middle (`beat-i`)

<a href="https://www.playspherely.com/tactics/tennis/beat-i/"><img src="assets/diagrams/beat-i.svg" alt="Beating the I-Formation: Return Back Through the Middle" width="220" align="right" /></a>

> **Doubles** · 3 shots · 7.06s — Spot which way the crouching net player breaks and steer the return right through the vacated middle.

- **When to use**: Against an I-formation where the net player visibly commits toward one sideline after the serve.
- **Shot sequence**:
  1. **Drive Into the Vacated Middle** — With D committing wide, A sends the return past D's reach so deep server B has to play from the center.
  2. **Partner Closes on the High Reply** — Spotting a lifted reply from B, C steps forward to intercept while A watches for a lob.
  3. **Angled Putaway** — With D still pinned on the far side, C volleys into the open short angle ahead of B.
- **Boundary / Caution**: If the net player holds the middle instead of breaking wide, adjust to the open wing rather than hitting mechanically.

**[👉 Launch 3D Interactive Replay →](https://www.playspherely.com/tactics/tennis/beat-i/)**

<br clear="both" />

---

<h2 id="all-20-tactics">Complete 20-Pattern Directory</h2>

Browse every singles and doubles pattern in `data/tactics.json`, or [open the searchable 3D library on playspherely.com/tactics/](https://www.playspherely.com/tactics/).

| # | Pattern | Format | Category | Shots | Summary | 3D Replay |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Punishing a Deep Return Position** (`serve-volley`) | Singles | Singles Point Construction | 3 | The deeper the returner stands behind the baseline, the more open court sits at the net. | [3D →](https://www.playspherely.com/tactics/tennis/serve-volley/) |
| 2 | **Push Deep First, Then Drop Shot Short** (`alcaraz`) | Singles | Singles Point Construction | 5 | Deep → deeper → pull forward into short court → finish behind the opponent. | [3D →](https://www.playspherely.com/tactics/tennis/alcaraz/) |
| 3 | **Pin One Corner, Then Attack Down the Line** (`nadal`) | Singles | Singles Point Construction | 7 | Shift the opponent's court anchor to one corner before firing into the open line. | [3D →](https://www.playspherely.com/tactics/tennis/nadal/) |
| 4 | **Repeat Crosscourt to Break Recovery Rhythm** (`djokovic`) | Singles | Singles Point Construction | 7 | Build a predictable crosscourt rhythm, then break it cleanly down the line. | [3D →](https://www.playspherely.com/tactics/tennis/djokovic/) |
| 5 | **Steal Time on Every Shot** (`sinner`) | Singles | Singles Point Construction | 5 | Take the ball earlier inside the court while pushing the opponent further behind the baseline. | [3D →](https://www.playspherely.com/tactics/tennis/sinner/) |
| 6 | **Pull Wide Off the Sideline, Then Exploit Open Court** (`swiatek`) | Singles | Singles Point Construction | 5 | Center → sideline → pulled off court → full-width finish. | [3D →](https://www.playspherely.com/tactics/tennis/swiatek/) |
| 7 | **Wide Serve + Partner Poach** (`wide-poach`) | Doubles | Doubles Serving Formations | 3 | Pull the returner wide with your serve so the net partner can cut diagonally across the middle. | [3D →](https://www.playspherely.com/tactics/tennis/wide-poach/) |
| 8 | **Body Serve + Squeeze the Middle** (`body-poach`) | Doubles | Doubles Serving Formations | 3 | Jam the returner's swing path with a body serve so both partners close off the center lane. | [3D →](https://www.playspherely.com/tactics/tennis/body-poach/) |
| 9 | **I-Formation + Pre-Planned Split** (`i-formation`) | Doubles | Doubles Serving Formations | 3 | The net player crouches at center T, then both partners split pre-agreed lanes after the serve. | [3D →](https://www.playspherely.com/tactics/tennis/i-formation/) |
| 10 | **Australian Formation + Force Down the Line** (`australian`) | Doubles | Doubles Serving Formations | 4 | Server and net partner start on the same side to take away the returner's favorite crosscourt lane. | [3D →](https://www.playspherely.com/tactics/tennis/australian/) |
| 11 | **Fake Poach + Guard the Line** (`fake-poach`) | Doubles | Doubles Serving Formations | 3 | Flash an early poach signal to tempt a line return, then snap back to shut down the alley. | [3D →](https://www.playspherely.com/tactics/tennis/fake-poach/) |
| 12 | **Low Crosscourt Return + Follow Forward** (`low-return`) | Doubles | Doubles Returning Patterns | 3 | Keep the return away from the net poacher, find the rushing server low, and follow in together. | [3D →](https://www.playspherely.com/tactics/tennis/low-return/) |
| 13 | **Down-the-Line Return + Pinch the Middle** (`return-line`) | Doubles | Doubles Returning Patterns | 3 | When the net poacher leaves the alley early, strike down the line and immediately cover center. | [3D →](https://www.playspherely.com/tactics/tennis/return-line/) |
| 14 | **Topspin Return Lob + Advance Together** (`return-lob`) | Doubles | Doubles Returning Patterns | 3 | Lift a deep lob over the aggressive net player to force an opponent switch, then close the net together. | [3D →](https://www.playspherely.com/tactics/tennis/return-lob/) |
| 15 | **Both at Net + Deep-Then-Short Combo** (`two-up`) | Doubles | Doubles Net & Defense | 3 | Pin the opponents behind the baseline with a deep volley first, then drop the next ball into the short angle. | [3D →](https://www.playspherely.com/tactics/tennis/two-up/) |
| 16 | **Sustained Middle Pressure** (`middle-pressure`) | Doubles | Doubles Net & Defense | 3 | Direct replies cleanly between both opponents to squeeze angles while keeping your left-right defense intact. | [3D →](https://www.playspherely.com/tactics/tennis/middle-pressure/) |
| 17 | **Two-Back Defense + Advance on the Short Ball** (`two-back`) | Doubles | Doubles Net & Defense | 4 | Defend deep together on the baseline until a short ball invites both partners forward in sync. | [3D →](https://www.playspherely.com/tactics/tennis/two-back/) |
| 18 | **Switch Sides After Being Lobbed** (`lob-switch`) | Doubles | Doubles Net & Defense | 3 | One partner sprints diagonally back for the lob while the lobbed net player crosses behind to cover the vacated half. | [3D →](https://www.playspherely.com/tactics/tennis/lob-switch/) |
| 19 | **Beating the I-Formation: Return Back Through the Middle** (`beat-i`) | Doubles | Doubles Net & Defense | 3 | Spot which way the crouching net player breaks and steer the return right through the vacated middle. | [3D →](https://www.playspherely.com/tactics/tennis/beat-i/) |
| 20 | **One-Up One-Back: Switch & Drop Behind a Lob** (`lob-cover`) | Doubles | Doubles Net & Defense | 3 | When a lob clears the net player in one-up one-back, the baseline partner covers across while the net player drops back to the opposite service line. | [3D →](https://www.playspherely.com/tactics/tennis/lob-cover/) |

> **[👉 Launch Interactive 3D Tactics Board (All 20 Patterns) →](https://www.playspherely.com/tactics/)**

---

<h2 id="playbooks-and-ai-skill">Playbooks & AI Coach Agent Skill</h2>

- **[Doubles Decision Matrix](docs/doubles-decision-matrix.md)** — Fast match lookup table ("Facing I-Formation → Beat I", "Poaching net partner → Line / Lob").
- **[Singles Point-Construction Playbook](docs/singles-pattern-playbook.md)** — Pro-inspired singles blueprints mapped to club drills.
- **[Club Drills Mapped From the 20 Tactics](docs/club-drills-from-tactics.md)** — Constraint-led singles & doubles court games to practice each pattern.
- **AI Coach Skill ([`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md))** — Drop into Claude Code, Cursor, Codex, or Antigravity so your agent queries `data/tactics.json` cleanly and returns step-by-step cues + verified 3D replay URLs.

---

<h2 id="companion-tools-research">Free Companion Web Tools & 2026 Equipment Study (757 Models)</h2>

Pair tactical study with Spherely's free, no-login browser calculators and primary-source 2026 equipment data (every link verified in `playspherely.com/sitemap.xml`):

- **[Free Racket Sports Web Tools Hub (35+ Calculators & Scoreboards)](https://www.playspherely.com/tools/)**
- **[2026 Racket Sports Equipment Benchmark Study — 757 Verified Models (319 Tennis, 225 Badminton, 109 Pickleball, 104 Strings)](https://www.playspherely.com/research/racket-specs-2026/)**
- **[Tennis Racket Finder (319 Models Filtered by Weight, RA & Swingweight)](https://www.playspherely.com/tennis/rackets/finder/)**
- **[Tennis Lead Tape & Swingweight Calculator](https://www.playspherely.com/tools/tennis-lead-tape-calculator/)**
- **[NTRP ↔ UTR ↔ DUPR Rating Converter](https://www.playspherely.com/tools/tennis-rating-converter/)**
- **[Single-Phone Court Camera Position Calculator](https://www.playspherely.com/tools/court-camera-calculator/)**
- **[Grand Slam 3D Courts Explorer](https://www.playspherely.com/tools/grand-slam-3d/)**

---

<h2 id="tennis-ai-landscape">Objective Tennis AI Video & Coaching Landscape</h2>

Looking to verify your court positioning and spacing in real match footage? Below is an honest, capability-based comparison from [verified store & web facts](https://www.playspherely.com/guides/best-tennis-ai-apps/) (checked Dec 2026).

| App | Platforms | Primary Job | Best Fit / Honest Boundary |
| :--- | :--- | :--- | :--- |
| **[Spherely (小球圈)](https://www.playspherely.com/tennis/)** | iOS, Android, HarmonyOS (34 languages) | AI rally auto-editing + AI stroke coaching + training profile + 35+ free web tools | Covers 6 racket sports cross-platform in one workflow; not an automated line-call referee or official NTRP/UTR rating |
| **[SwingVision](https://swing.vision/)** | iOS, iPadOS, Apple Watch, Android (13+ import) | Fence-mounted match tracking, heatmaps & live Apple Watch line calls | Deepest Apple match telemetry & line calls; live in-app recording/Watch line calls require Apple hardware |
| **[AceCue](https://acecue.app/)** | iOS, Android | Short stroke clip AI scoring (6 strokes, top-3 fixes & drills) | Fast cross-platform stroke phase feedback; single-stroke clip focus rather than full-match rally cutting |
| **[FormCourt](https://formcourt.com/)** | iPhone only (iOS 17+) | On-device 31-checkpoint pose scoring for serve, forehand, backhand | Published checkpoint rubric & local processing; iPhone-only with no full-match highlight cutting |
| **[OnForm](https://onform.com/)** | iOS, iPadOS, Android, Web/Mac | Coach–athlete slow-motion markup, voiceover & side-by-side compare | Gold standard for remote human coach feedback; manual review rather than automated dead-time cutting |
| **[Tennis Caddy](https://tenniscaddy.app/)** | iPhone, iPad, Mac, Apple Watch | Racket/string lifespan tracking, match log & social cards | Great Apple gear/string-hour tracking; no Android version or computer-vision stroke video analysis |
| **[Spintip](https://spintip.com/)** | iOS, iPadOS, Android | Baseline match point cutting, rating estimate & optional human coach review | Cross-platform match point segmentation for tennis/pickleball; narrower multi-sport coaching archive |
| **[Ten-Fifty5](https://www.ten-fifty5.com/)** | Web browser | Upload pre-recorded match files (phone/GoPro/DSLR) for 18-KPI heatmaps | Device-agnostic post-match telemetry; web upload match workflow rather than mobile quick drill feedback |

### Single-Phone Court Filming Checklist

- **Height & Angle**: Mount behind the baseline (fence clamp or ~1.6–2.2m tripod) showing both baselines and doubles sidelines.
- **Frame Rate**: Record at 60 fps (`1080p`) so ball bounce timing and split-step footwork remain crisp.
- **Review Workflow**: Strip dead time between points automatically instead of scrubbing 90-minute files manually — read the full **[Single-Phone AI Filming Guide](https://www.playspherely.com/guides/how-to-film-for-ai-coaching/)**.

---

<h2 id="open-datasets-cv">Open-Source Tennis CV & MoCap Resources</h2>

Building your own tennis ball tracker, court homography model, or research benchmark? These verified open-source repositories pair naturally with tactical analysis:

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

## Contribute a Pattern

Coaches and analysts can propose new tennis tactics via our **[Submit a Tennis Tactic Issue Form](.github/ISSUE_TEMPLATE/submit-tactic.yml)** or pull request (`CONTRIBUTING.md`). Accepted submissions are published under CC BY 4.0 and linked to 3D playback.

---

<div align="center"><sub>Made by [Spherely (小球圈)](https://www.playspherely.com/) · Tactics Data & Docs: CC BY 4.0 · Scripts, Schema & Skill: MIT</sub></div>
