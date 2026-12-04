<div align="center">

<a href="https://www.playspherely.com/tactics/"><img src="assets/banner.svg" alt="Awesome Tennis Tactics — Abrir Tablero Táctico 3D en Spherely" width="100%" /></a>

# Awesome Tennis Tactics

Biblioteca abierta de 20 patrones tácticos de tenis (individual y dobles) con diagramas vectoriales SVG, notas paso a paso, Skill para agentes IA y repetición interactiva en 3D.

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **Español** · [한국어](README.ko.md)

![20 Patrones-Individual y Dobles](https://img.shields.io/badge/20%20Patrones-Individual%20y%20Dobles-2563eb?style=flat-square) ![Repetición 3D-playspherely.com](https://img.shields.io/badge/Repetici%C3%B3n%203D-playspherely.com-0f766e?style=flat-square) ![Agent Skill-Incluido](https://img.shields.io/badge/Agent%20Skill-Incluido-7c3aed?style=flat-square) ![Licencia-CC BY 4.0 / MIT](https://img.shields.io/badge/Licencia-CC%20BY%204.0%20%2F%20MIT-334155?style=flat-square)

**[👉 Abrir Tablero Táctico 3D Interactivo (Los 20 Patrones) →](https://www.playspherely.com/tactics/)**

</div>

---

## ¿Por Qué Combinar Este Repositorio con el Tablero 3D?

| Capacidad | GitHub README (Aquí) | Tablero Web 3D Spherely | App Spherely (iOS y Android) |
| :--- | :--- | :--- | :--- |
| Lectura y búsqueda | Markdown estático + SVG 2D | Pista 3D interactiva + búsqueda en vivo | Historial completo de entrenamiento |
| Movimiento y ritmo | Secuencia en texto | Captura 3D a 60fps paso a paso | Tus propios vídeos reales de partido |
| Ángulos de cámara | Vista cenital fija | Vistas General / Fondo / Cenital | Grabación con un solo teléfono |
| Análisis práctico | Dataset JSON CC BY 4.0 | Comparar patrones antes de jugar | Edición automática de rallies + Coach IA |
| Acceso | Código y datos abiertos | Gratis en la web sin registro | [Descargar Spherely App](https://www.playspherely.com/download/) |

## Navegación Rápida

- [12 Tarjetas Destacadas con Diagramas SVG](#featured-tactics)
- [Índice Completo de los 20 Patrones en 3D](#all-20-tactics)
- [Guías Prácticas y Agent Skill](#playbooks-and-ai-skill)
- [Comparativa Honesta de Apps IA y Grabación](#tennis-ai-landscape)
- [Repositorios Abiertos de Visión por Computador](#open-datasets-cv)

---

<h2 id="featured-tactics">12 Patrones Destacados con Diagrama Vectorial</h2>

Mostramos 12 patrones destacados con diagrama SVG para mantener la lectura ágil. Consulta los 20 patrones en la tabla inferior o ábrelos en el reproductor 3D.

### Castigar una Posición Profunda al Resto (`serve-volley`)

<a href="https://www.playspherely.com/tactics/tennis/serve-volley/"><img src="assets/diagrams/serve-volley.svg" alt="Castigar una Posición Profunda al Resto" width="220" align="right" /></a>

> **Individual** · 3 golpes · 7.69s — Cuanto más atrás resta el rival, mayor espacio libre queda en la red.

- **Cuándo usarlo**: Your opponent stands unusually deep on return, leaving wide space forward after your serve.
- **Secuencia de golpes**:
  1. **Serve and Move Forward** — Hit a legal diagonal serve while Red returns 4–5m behind the baseline; Blue advances immediately toward the service line.
  2. **Absorb the Return** — Return lands toward Blue's middle; Blue adjusts footwork into the volley while Red tries to recover centrally.
  3. **Short-Angle Volley** — Angled volley into the opposite forecourt forces Red to sprint diagonally from deep behind the baseline.
- **Límites y precauciones**: This is a positioning model; serve quality and the actual incoming return determine whether rushing the net is safe.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/serve-volley/)**

<br clear="both" />

### Empujar Profundo Primero y Cortar con Dejada (`alcaraz`)

<a href="https://www.playspherely.com/tactics/tennis/alcaraz/"><img src="assets/diagrams/alcaraz.svg" alt="Empujar Profundo Primero y Cortar con Dejada" width="220" align="right" /></a>

> **Individual** · 5 golpes · 12.64s — Profundo → más profundo → atraer a la red con dejada → definir detrás del rival.

- **Cuándo usarlo**: Repeated deep balls push the opponent well behind the baseline, opening the forecourt. You arrive balanced on the incoming ball and can still cover the next reply after dropping short.
- **Secuencia de golpes**:
  1. **Heavy Depth to Backhand** — Deep topspin lands near the backhand baseline; Red steps back behind the line while Blue recovers centrally.
  2. **Opponent Reply** — Ball returns near Blue's middle; Blue prepares on balance while Red tries to recover.
  3. **Second Deep Push** — A second ball lands even closer to the baseline, pushing Red further back as Blue steps inside the court.
  4. **Defended Reply** — Red hits back from deep behind the baseline, leaving the front court unguarded.
  5. **Disguised Drop Shot** — From the same preparation, Blue drops short to the open side, forcing Red into a long diagonal sprint.
- **Límites y precauciones**: Earn space with depth first; never force a drop shot when jammed or off balance. Adjust your follow-up position based on the opponent's actual reply rather than rushing blindly.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/alcaraz/)**

<br clear="both" />

### Fijar una Esquina y Atacar al Paralelo (`nadal`)

<a href="https://www.playspherely.com/tactics/tennis/nadal/"><img src="assets/diagrams/nadal.svg" alt="Fijar una Esquina y Atacar al Paralelo" width="220" align="right" /></a>

> **Individual** · 7 golpes · 17.66s — Desplaza el anclaje del rival a un lado antes de acelerar al pasillo libre.

- **Cuándo usarlo**: Incoming ball gives you time to run around to your inside-out forehand and pressure one side. The opponent's recovery clearly biases the backhand corner, exposing the opposite sideline.
- **Secuencia de golpes**:
  1. **Run-Around Inside-Out** — Blue steps left to hit an inside-out forehand crosscourt, pulling Red toward the backhand corner.
  2. **Opponent Reply** — Ball returns toward middle; Red attempts to recover toward center.
  3. **Repeat Corner Pressure** — Another heavy inside-out forehand forces Red to reverse back into the same corner.
  4. **Opponent Reply** — Red is stretched again and struggles to reclaim central court.
  5. **Lock the Position** — A third ball into the same corner pins Red's stance further off-center.
  6. **Late Partial Recovery** — Red takes only half a step back toward center, still shaded toward the backhand side.
  7. **Inside-In Line Strike** — Blue accelerates inside-in down the open left line, forcing Red to sprint across the entire baseline.
- **Límites y precauciones**: Running around your backhand exposes your own wide forehand side—judge ball quality and recover quickly. Choose a balanced ball for the down-the-line change and keep margin inside the lines.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/nadal/)**

<br clear="both" />

### Repetir Cruzado para Romper el Ritmo de Recuperación (`djokovic`)

<a href="https://www.playspherely.com/tactics/tennis/djokovic/"><img src="assets/diagrams/djokovic.svg" alt="Repetir Cruzado para Romper el Ritmo de Recuperación" width="220" align="right" /></a>

> **Individual** · 7 golpes · 17.77s — Crea una expectativa cruzada predecible y rómpela limpiamente al paralelo.

- **Cuándo usarlo**: Your backhand crosscourt rally is steady enough to repeatedly drive balls deep into the same zone. You spot the opponent cheating early toward center after each shot, opening the line.
- **Secuencia de golpes**:
  1. **Deep Backhand Crosscourt** — Blue establishes a steady deep backhand crosscourt and recovers one step toward center.
  2. **Opponent Reply** — Red answers crosscourt and begins standard recovery toward the middle.
  3. **Repeat the Crosscourt** — Same direction and tempo lock both players into a predictable crosscourt exchange.
  4. **Opponent Reply** — Red continues recovering automatically toward the middle after contact.
  5. **Lock the Expectation** — A third crosscourt deepens Red's habit of anticipating another diagonal ball.
  6. **Early Recovery Tell** — Red takes an early step toward the middle, exposing the backhand line.
  7. **Backhand Line Strike** — With identical preparation, Blue redirects sharply down the line as Red freezes on the wrong foot.
- **Límites y precauciones**: Changing direction requires solid balance, clean contact out in front, and safe net/sideline margin. Read the opponent's actual recovery trigger instead of forcing the line change after a fixed shot count.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/djokovic/)**

<br clear="both" />

### Saque Abierto + Cruce del Compañero (Poach) (`wide-poach`)

<a href="https://www.playspherely.com/tactics/tennis/wide-poach/"><img src="assets/diagrams/wide-poach.svg" alt="Saque Abierto + Cruce del Compañero (Poach)" width="220" align="right" /></a>

> **Dobles** · 3 golpes · 7.51s — Saca abierto para estirar al restador mientras tu compañero corta por el medio.

- **Cuándo usarlo**: The returner favors crosscourt returns and your wide serve reliably pulls them off the court.
- **Secuencia de golpes**:
  1. **Wide Serve** — A serves wide into the diagonal box while net partner C watches the returner's contact.
  2. **C Cuts Diagonally** — C poaches across the middle while A slides laterally to cover the left sideline left by C.
  3. **Angled Volley to Open Forecourt** — With the returner still pinned deep, C volleys into the open short angle while A guards behind.
- **Límites y precauciones**: Once the net partner poaches, the server must slide across to cover the vacated sideline against a down-the-line reply.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/wide-poach/)**

<br clear="both" />

### Saque al Cuerpo + Cerrar el Centro (`body-poach`)

<a href="https://www.playspherely.com/tactics/tennis/body-poach/"><img src="assets/diagrams/body-poach.svg" alt="Saque al Cuerpo + Cerrar el Centro" width="220" align="right" /></a>

> **Dobles** · 3 golpes · 7.55s — Encoge el swing del restador con un saque al cuerpo y bloquea el pasillo central.

- **Cuándo usarlo**: The returner uses a big backswing and struggles when jammed by a serve into the body.
- **Secuencia de golpes**:
  1. **Body Serve** — A serves directly at the returner's hip/body while C stays low and balanced at the net.
  2. **Middle Volley Intercept** — C steps from the left to cut off the jammed middle reply while A holds the right lane without switching early.
  3. **Finish Into Open Space** — C punches the volley into the open space ahead of the returner and resets left while A tracks forward.
- **Límites y precauciones**: A short, weak body serve invites an aggressive swing; the net player should stay still until contact so they don't tip their move.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/body-poach/)**

<br clear="both" />

### Formación en I + Reparto Pactado (`i-formation`)

<a href="https://www.playspherely.com/tactics/tennis/i-formation/"><img src="assets/diagrams/i-formation.svg" alt="Formación en I + Reparto Pactado" width="220" align="right" /></a>

> **Dobles** · 3 golpes · 7.51s — El jugador de red se agacha en el centro y ambos dividen lados tras el saque.

- **Cuándo usarlo**: The returner is too comfortable against standard doubles positioning and you can signal moves beforehand.
- **Secuencia de golpes**:
  1. **Center Serve Over Low Partner** — C crouches low in the middle out of the serve path as A serves diagonally.
  2. **Pre-Planned Left Coverage** — C breaks left to take the left half while A covers the right side and deep lane behind.
  3. **Short-Angle Finish** — Holding the left lane, C punches a volley into the open short angle as A maintains lateral spacing.
- **Límites y precauciones**: The net player must stay low below the serve trajectory and both partners must never cover the same side.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/i-formation/)**

<br clear="both" />

### Formación Australiana + Forzar Paralelo (`australian`)

<a href="https://www.playspherely.com/tactics/tennis/australian/"><img src="assets/diagrams/australian.svg" alt="Formación Australiana + Forzar Paralelo" width="220" align="right" /></a>

> **Dobles** · 4 golpes · 8.29s — Servidor y compañero arrancan en el mismo lado para quitar el resto cruzado.

- **Cuándo usarlo**: The opponent hits steady crosscourt returns but lacks comfort redirecting down the line.
- **Secuencia de golpes**:
  1. **Same-Side Serve Setup** — C starts on the same side as server A; A immediately moves left after contact.
  2. **Cover the Line Return** — A intercepts the forced down-the-line return on the left while C pinches toward center.
  3. **Test Crosscourt vs Net** — A sends a crosscourt ball toward D at net while C stays ready on the right side.
  4. **Net Volley Reply** — D volleys back toward A's side, requiring both sides to adjust for the next exchange.
- **Límites y precauciones**: The server must sprint across immediately after serving to cover the exposed down-the-line alley.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/australian/)**

<br clear="both" />

### Resto Cruzado Bajo + Subida en Pareja (`low-return`)

<a href="https://www.playspherely.com/tactics/tennis/low-return/"><img src="assets/diagrams/low-return.svg" alt="Resto Cruzado Bajo + Subida en Pareja" width="220" align="right" /></a>

> **Dobles** · 3 golpes · 6.81s — Pasa lejos del jugador de red hacia los pies del sacador y avanza junto a tu pareja.

- **Cuándo usarlo**: Facing a serve-and-volleyer when the net partner has not sealed the crosscourt return lane.
- **Secuencia de golpes**:
  1. **Crosscourt to the Server** — A steers the return past net player D toward incoming server B as C steps up the left lane.
  2. **Absorb the First Volley** — A handles B's reply on the right while C guards the left and center without crossing lanes.
  3. **Drive Through the Middle** — With both opponents up at net, A drives the reply firmly deep between them while C covers the open side.
- **Límites y precauciones**: A crosscourt return does not guarantee a low volley—watch the server's contact and split-step before closing in.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/low-return/)**

<br clear="both" />

### Globo Liftado al Resto + Avance Coordinado (`return-lob`)

<a href="https://www.playspherely.com/tactics/tennis/return-lob/"><img src="assets/diagrams/return-lob.svg" alt="Globo Liftado al Resto + Avance Coordinado" width="220" align="right" /></a>

> **Dobles** · 3 golpes · 7.16s — Supera al jugador de red con un globo profundo y sube en paralelo una vez pase la bola.

- **Cuándo usarlo**: The opposing net player crowds the net tightly, leaving high space overhead for a deep lob.
- **Secuencia de golpes**:
  1. **Lob Over the Net Player** — B scrambles across to chase the lob as D switches back; A and C advance together once the ball clears.
  2. **Step In on the Defensive Reply** — A meets the scrambled reply inside the court while C covers left and center.
  3. **Short-Angle Volley Finish** — Before B can recover forward, A punches a volley into the open short angle in front of them.
- **Límites y precauciones**: A short or low lob will be put away with an overhead—confirm the ball clears the net player before moving forward.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/return-lob/)**

<br clear="both" />

### Dos en Red + Profundo Primero, Ángulo Corto Después (`two-up`)

<a href="https://www.playspherely.com/tactics/tennis/two-up/"><img src="assets/diagrams/two-up.svg" alt="Dos en Red + Profundo Primero, Ángulo Corto Después" width="220" align="right" /></a>

> **Dobles** · 3 golpes · 6.59s — Mantén atrás a los rivales con una volea profunda y define al ángulo corto siguiente.

- **Cuándo usarlo**: Your pair holds both spots at the net while the opponents remain pinned near the baseline.
- **Secuencia de golpes**:
  1. **Deep Pinning Volley** — A punches a deep volley to hold the opponents back as C slides gently toward center.
  2. **Partner Covers Middle Reply** — C handles the middle reply on their side while A protects the opposite half.
  3. **Short-Angle Putaway** — With the opponents still stuck deep, C angles the next volley softly into the open forecourt.
- **Límites y precauciones**: Avoid crowding right on top of the net together—stay alert for lobs and protect the center gap.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/two-up/)**

<br clear="both" />

### Cómo Romper la Formación en I: Resto al Centro (`beat-i`)

<a href="https://www.playspherely.com/tactics/tennis/beat-i/"><img src="assets/diagrams/beat-i.svg" alt="Cómo Romper la Formación en I: Resto al Centro" width="220" align="right" /></a>

> **Dobles** · 3 golpes · 7.06s — Lee hacia dónde rompe el jugador de red y envía el resto por el centro libre.

- **Cuándo usarlo**: Against an I-formation where the net player visibly commits toward one sideline after the serve.
- **Secuencia de golpes**:
  1. **Drive Into the Vacated Middle** — With D committing wide, A sends the return past D's reach so deep server B has to play from the center.
  2. **Partner Closes on the High Reply** — Spotting a lifted reply from B, C steps forward to intercept while A watches for a lob.
  3. **Angled Putaway** — With D still pinned on the far side, C volleys into the open short angle ahead of B.
- **Límites y precauciones**: If the net player holds the middle instead of breaking wide, adjust to the open wing rather than hitting mechanically.

**[👉 Abrir Repetición 3D Interactiva →](https://www.playspherely.com/tactics/tennis/beat-i/)**

<br clear="both" />

---

<h2 id="all-20-tactics">Directorio Completo de los 20 Patrones</h2>

Todos los datos viven en `data/tactics.json`, o explóralos con filtros en **[playspherely.com/tactics/](https://www.playspherely.com/tactics/)**.

| # | Patrón | Modalidad | Categoría | Golpes | Idea clave | Vista 3D |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Castigar una Posición Profunda al Resto** (`serve-volley`) | Individual | Construcción en Individual (6) | 3 | Cuanto más atrás resta el rival, mayor espacio libre queda en la red. | [3D →](https://www.playspherely.com/tactics/tennis/serve-volley/) |
| 2 | **Empujar Profundo Primero y Cortar con Dejada** (`alcaraz`) | Individual | Construcción en Individual (6) | 5 | Profundo → más profundo → atraer a la red con dejada → definir detrás del rival. | [3D →](https://www.playspherely.com/tactics/tennis/alcaraz/) |
| 3 | **Fijar una Esquina y Atacar al Paralelo** (`nadal`) | Individual | Construcción en Individual (6) | 7 | Desplaza el anclaje del rival a un lado antes de acelerar al pasillo libre. | [3D →](https://www.playspherely.com/tactics/tennis/nadal/) |
| 4 | **Repetir Cruzado para Romper el Ritmo de Recuperación** (`djokovic`) | Individual | Construcción en Individual (6) | 7 | Crea una expectativa cruzada predecible y rómpela limpiamente al paralelo. | [3D →](https://www.playspherely.com/tactics/tennis/djokovic/) |
| 5 | **Robar Tiempo en Cada Golpe** (`sinner`) | Individual | Construcción en Individual (6) | 5 | Toma la bola pronto dentro de pista mientras empujas al rival detrás de la línea. | [3D →](https://www.playspherely.com/tactics/tennis/sinner/) |
| 6 | **Abrir Ángulo Fuera de la Línea y Aprovechar Pista Libre** (`swiatek`) | Individual | Construcción en Individual (6) | 5 | Centro → línea lateral → fuera de pista → definición al lado abierto. | [3D →](https://www.playspherely.com/tactics/tennis/swiatek/) |
| 7 | **Saque Abierto + Cruce del Compañero (Poach)** (`wide-poach`) | Dobles | Formaciones de Saque en Dobles (5) | 3 | Saca abierto para estirar al restador mientras tu compañero corta por el medio. | [3D →](https://www.playspherely.com/tactics/tennis/wide-poach/) |
| 8 | **Saque al Cuerpo + Cerrar el Centro** (`body-poach`) | Dobles | Formaciones de Saque en Dobles (5) | 3 | Encoge el swing del restador con un saque al cuerpo y bloquea el pasillo central. | [3D →](https://www.playspherely.com/tactics/tennis/body-poach/) |
| 9 | **Formación en I + Reparto Pactado** (`i-formation`) | Dobles | Formaciones de Saque en Dobles (5) | 3 | El jugador de red se agacha en el centro y ambos dividen lados tras el saque. | [3D →](https://www.playspherely.com/tactics/tennis/i-formation/) |
| 10 | **Formación Australiana + Forzar Paralelo** (`australian`) | Dobles | Formaciones de Saque en Dobles (5) | 4 | Servidor y compañero arrancan en el mismo lado para quitar el resto cruzado. | [3D →](https://www.playspherely.com/tactics/tennis/australian/) |
| 11 | **Finta de Cruce + Cubrir el Paralelo** (`fake-poach`) | Dobles | Formaciones de Saque en Dobles (5) | 3 | Muestra un amago al centro para tentar el paralelo y vuelve rápido a cerrar tu pasillo. | [3D →](https://www.playspherely.com/tactics/tennis/fake-poach/) |
| 12 | **Resto Cruzado Bajo + Subida en Pareja** (`low-return`) | Dobles | Restos en Dobles (3) | 3 | Pasa lejos del jugador de red hacia los pies del sacador y avanza junto a tu pareja. | [3D →](https://www.playspherely.com/tactics/tennis/low-return/) |
| 13 | **Resto Paralelo + Cobertura Central** (`return-line`) | Dobles | Restos en Dobles (3) | 3 | Cuando el jugador de red cruza pronto, ataca el pasillo y cierra el centro al instante. | [3D →](https://www.playspherely.com/tactics/tennis/return-line/) |
| 14 | **Globo Liftado al Resto + Avance Coordinado** (`return-lob`) | Dobles | Restos en Dobles (3) | 3 | Supera al jugador de red con un globo profundo y sube en paralelo una vez pase la bola. | [3D →](https://www.playspherely.com/tactics/tennis/return-lob/) |
| 15 | **Dos en Red + Profundo Primero, Ángulo Corto Después** (`two-up`) | Dobles | Red y Defensa en Dobles (6) | 3 | Mantén atrás a los rivales con una volea profunda y define al ángulo corto siguiente. | [3D →](https://www.playspherely.com/tactics/tennis/two-up/) |
| 16 | **Presión Sostenida al Centro** (`middle-pressure`) | Dobles | Red y Defensa en Dobles (6) | 3 | Dirige la bola entre ambos rivales para reducir sus ángulos sin romper tu defensa. | [3D →](https://www.playspherely.com/tactics/tennis/middle-pressure/) |
| 17 | **Defensa Doble Atrás + Subir con Bola Corta** (`two-back`) | Dobles | Red y Defensa en Dobles (6) | 4 | Defiende profundo junto a tu compañero hasta que una bola corta invite a subir juntos. | [3D →](https://www.playspherely.com/tactics/tennis/two-back/) |
| 18 | **Cambio de Lado Tras un Globo** (`lob-switch`) | Dobles | Red y Defensa en Dobles (6) | 3 | Un jugador corre en diagonal por el globo mientras el superado cruza al otro lado. | [3D →](https://www.playspherely.com/tactics/tennis/lob-switch/) |
| 19 | **Cómo Romper la Formación en I: Resto al Centro** (`beat-i`) | Dobles | Red y Defensa en Dobles (6) | 3 | Lee hacia dónde rompe el jugador de red y envía el resto por el centro libre. | [3D →](https://www.playspherely.com/tactics/tennis/beat-i/) |
| 20 | **Uno Arriba Uno Atrás: Cambio y Repliegue ante Globo** (`lob-cover`) | Dobles | Red y Defensa en Dobles (6) | 3 | El fondo cruza por el globo y el jugador de red retrocede a la línea de saque opuesta. | [3D →](https://www.playspherely.com/tactics/tennis/lob-cover/) |

> **[👉 Abrir Tablero Táctico 3D Interactivo (Los 20 Patrones) →](https://www.playspherely.com/tactics/)**

---

<h2 id="playbooks-and-ai-skill">Manuales Tácticos y Agent Skill</h2>

- **[Matriz de Decisiones en Dobles](docs/doubles-decision-matrix.md)** — Consulta rápida según lo que plantea la pareja rival.
- **[Guía de Construcción en Individual](docs/singles-pattern-playbook.md)** — De patrones profesionales a ejercicios de club.
- **[Ejercicios Prácticos en Pista](docs/club-drills-from-tactics.md)** — Juegos con reglas y puntuación adaptados a los 20 patrones.
- **AI Coach Skill ([`skills/tennis-tactics-coach/SKILL.md`](skills/tennis-tactics-coach/SKILL.md))** — Compatible con Claude Code, Cursor, Codex o Antigravity.

---

<h2 id="tennis-ai-landscape">Comparativa Objetiva de Apps IA para Tenis</h2>

Comprobado frente a sitios oficiales y fichas de tiendas (diciembre de 2026):

| App | Plataformas | Enfoque principal | Fortalezas y límites reales |
| :--- | :--- | :--- | :--- |
| **[Spherely (小球圈)](https://www.playspherely.com/tennis/)** | iOS, Android | AI rally auto-editing + AI stroke coaching + training profile | Covers 6 racket sports cross-platform in one workflow; not an automated line-call referee or official NTRP/UTR rating |
| **[SwingVision](https://swing.vision/)** | iOS, iPadOS, Apple Watch, Android (13+ import) | Fence-mounted match tracking, heatmaps & live Apple Watch line calls | Deepest Apple match telemetry & line calls; live in-app recording/Watch line calls require Apple hardware |
| **[AceCue](https://acecue.app/)** | iOS, Android | Short stroke clip AI scoring (6 strokes, top-3 fixes & drills) | Fast cross-platform stroke phase feedback; single-stroke clip focus rather than full-match rally cutting |
| **[FormCourt](https://formcourt.com/)** | iPhone only (iOS 17+) | On-device 31-checkpoint pose scoring for serve, forehand, backhand | Published checkpoint rubric & local processing; iPhone-only with no full-match highlight cutting |
| **[OnForm](https://onform.com/)** | iOS, iPadOS, Android, Web/Mac | Coach–athlete slow-motion markup, voiceover & side-by-side compare | Gold standard for remote human coach feedback; manual review rather than automated dead-time cutting |
| **[Tennis Caddy](https://tenniscaddy.app/)** | iPhone, iPad, Mac, Apple Watch | Racket/string lifespan tracking, match log & social cards | Great Apple gear/string-hour tracking; no Android version or computer-vision stroke video analysis |
| **[Spintip](https://spintip.com/)** | iOS, iPadOS, Android | Baseline match point cutting, rating estimate & optional human coach review | Cross-platform match point segmentation for tennis/pickleball; narrower multi-sport coaching archive |
| **[Ten-Fifty5](https://www.ten-fifty5.com/)** | Web browser | Upload pre-recorded match files (phone/GoPro/DSLR) for 18-KPI heatmaps | Device-agnostic post-match telemetry; web upload match workflow rather than mobile quick drill feedback |

### Checklist para Grabar con un Solo Teléfono

- **Altura y ángulo**: Coloca el soporte en la valla detrás de la línea de fondo (1,6–2,2 m) cubriendo las líneas laterales de dobles.
- **Fluidez**: Graba a `1080p 60fps` para analizar el split-step y la profundidad real de la pelota.
- **Edición rápida**: Consulta la **[Guía para Grabar con IA](https://www.playspherely.com/guides/how-to-film-for-ai-coaching/)**.

---

<h2 id="open-datasets-cv">Repositorios Abiertos de Visión Artificial en Tenis</h2>

Proyectos verificados de seguimiento de bola, líneas de pista y biomecánica:

| Repository | Focus |
| :--- | :--- |
| [`ArtLabss/tennis-tracking`](https://github.com/ArtLabss/tennis-tracking) | Monocular Python HawkEye pipeline combining court detection, player tracking, and ball bounce estimation. |
| [`yastrebksv/TrackNet`](https://github.com/yastrebksv/TrackNet) | PyTorch TrackNet implementation for high-speed small-ball heatmap tracking across broadcast & match frames. |
| [`MaximeBataille/tennis_tracking`](https://github.com/MaximeBataille/tennis_tracking) | End-to-end tennis match player + ball detection pipeline built on court homography and TrackNet. |
| [`gchlebus/tennis-court-detection`](https://github.com/gchlebus/tennis-court-detection) | Classic automatic tennis court line detection and perspective homography algorithm. |
| [`jdpulgarin/Tennis-MoCap`](https://github.com/jdpulgarin/Tennis-MoCap) | 3D optical motion-capture stroke dataset collected from 17 competitive tennis players (CC BY-SA 3.0 — attributed where used cleanly online). |

---

## Cómo Contribuir

Propón nuevos patrones mediante el **[formulario Issue](.github/ISSUE_TEMPLATE/submit-tactic.yml)** o un Pull Request (`CONTRIBUTING.md`).

---

<div align="center"><sub>Mantenido por [Spherely](https://www.playspherely.com/) · Datos y Guías: CC BY 4.0 · Scripts y Skill: MIT</sub></div>
