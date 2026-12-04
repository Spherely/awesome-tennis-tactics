# ITF Tennis Court Geometry & Coordinate Reference

All 2D diagrams in `assets/diagrams/*.svg` and JSON court coordinates in `data/tactics.json` use an ITF regulation doubles court centered at the net (`y = 0`) and center service line (`x = 0`), measured in **meters**:

| Feature | Axis | Metric Value (m) | Feet / Imperial Note |
| :--- | :--- | :--- | :--- |
| Full Doubles Court Length | `y` | `-11.885` to `+11.885` (`23.77m`) | 78 ft |
| Full Doubles Court Width | `x` | `-5.485` to `+5.485` (`10.97m`) | 36 ft |
| Singles Court Width | `x` | `-4.115` to `+4.115` (`8.23m`) | 27 ft |
| Service Line Distance From Net | `y` | `±6.40` | 21 ft |
| Net Line | `y` | `0.00` (extends `±6.2m` visually) | Center strap `0.914m` |
| Team Orientations | `y` | Bottom Team (`A` / `C`): `y > 0` · Top Team (`B` / `D`): `y < 0` | Solid yellow = Blue (`A`/`C`), Dashed coral = Red (`B`/`D`) |

When contributing new tactics via PR, keep initial player spots (`players[].initial`) and shot targets (`shots[].target`) inside realistic playable court boundaries (`x ∈ [-6.5, 6.5]`, `y ∈ [-16.8, 16.8]`).
