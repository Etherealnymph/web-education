<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/number-sense-trainer/"><img src="../.github/readme/guanlan.svg" alt="Number Sense Trainer" width="106"></a>
</p>

<h1 align="center">Number Sense Trainer</h1>

<p align="center">
  <strong>Build number sense and physical intuition, from an egg’s mass to the Sun’s escape speed.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/number-sense-trainer/"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/number-sense-trainer/"><img src="https://img.shields.io/badge/Platform-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/number-sense-trainer) &nbsp;·&nbsp; [Subprojects](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/number-sense-trainer/"><img src="docs/screenshot.png" alt="Number Sense Trainer · Preview" width="860"></a><br>
  <sub>Number Sense Trainer · Preview</sub>
</p>

## Start here

Try reconstructing an expression without a timer. Solve it a second way before taking the daily challenge. Progress stays in this browser.

Open [Physical Intuition](index.html#physics) or select 物理直觉 on the home screen. [Desktop preview](docs/physics.png) · [Mobile preview](docs/physics-mobile.png)

[Project notes](README_EN.md)

<details>
<summary>Detailed guide and project structure</summary>

**Recognize π/2 in 1.5708, make 24 with four cards, and collect 36 stars along a mountain trail.**

<a href="docs/screenshot.png"><img src="docs/screenshot.png" alt="Number Sense Trainer screenshot" width="880"></a>

## First puzzle

When the game shows `1.5708`, enter `pi/2` or tap `π`, `/`, and `2`, then press Enter. You can experiment with decimals, fractions and functions in the calculator. Use fractions for decimals in a submitted expression. The game interface is in Chinese.

[Mobile view](docs/mobile.png) · [Trail at night](docs/trail.png) · [Music and effects (WAV)](docs/preview.wav)

## Eight modes

| Mode | How to play |
| --- | --- |
| Expression recovery | Reconstruct ten expressions. Choose 4, 6, 8 or 10 decimal places, or adaptive difficulty. Answers must be within half a unit of the last displayed place of the original value. |
| Comparison | Pick the larger expression in 15 seconds with a tap or the arrow keys. Compare both values after answering. |
| Estimation | Estimate eight values. A relative error of 3% or less counts as correct. |
| Physical intuition | Estimate eight physical quantities from descriptions and diagrams. Switch units, drag a logarithmic slider and explore how changing a parameter affects the answer. |
| Make 24 | Select a card, an operator and a second card. Each of the six hands has a solution. Undo a move, reset the hand or request a hint. |
| Number line | Place six estimates on a slider using touch or the arrow keys. A marker shows the true value. The tolerance is 8% of the line length. |
| Mental sprint | Choose 30, 60 or 90 seconds and press 1–4 to answer. Streaks earn extra points. |
| Mountain trail | Play five mixed puzzles at each of 12 stops. Three, four or five correct answers earn one, two or three stars. A single star unlocks the next stop. |

- **Daily challenge** uses the local date to select five puzzles. Get at least three right on your first completed run of the day for 150 extra XP.
- **Review** keeps up to 60 missed or revealed puzzles. Replay up to ten at a time. Correct answers leave the queue.
- **Progress** awards a level every 1,000 XP. Open the medal next to the avatar to view 11 achievements. Save scores to a local leaderboard after a round.
- **Sound** starts after an interaction. Music defaults to off. Settings include separate music and effects levels, with a master mute in the toolbar.
- **Pause** by clicking the timer or pressing `P` outside a text field. Switching modes or hiding the page pauses the previous timer. Settings also include reduced motion and auto-advance for the first three modes.

## Play Physical Intuition

- Start with 入门八题. Mixed rounds draw one question from each of eight topics, prioritizing unseen questions. 今日八题 uses the local date. Search 物理图鉴 to start a focused round with a specific question.
- There are 100 questions and 308 scenarios including variations. In 看图估测, tap a diagram to enlarge it and submit to reveal measurement guides. In other topics, use the dimensions in the prompt.
- Enter a positive number, drag the slider, or type a value with units such as `0.06 kg`, `560 uT`, `5e8 V/m` or `1.35 kW/m2`. The unit selector preserves the number. Tap ×10ⁿ on a phone to enter a signed exponent.
- Each round is worth 800 points. The error factor is the larger value divided by the smaller. Inside an accepted interval it is 1, otherwise use the nearest boundary. Each question awards `round(100 × 0.5 ^ log10(factor))`. A factor of two scores about 81 and counts as a hit. A factor of ten scores 50. Earn a star at 95. Hints are free. Revealing an answer scores zero.
- In 82 questions, change a parameter to compare four outcomes in a bar chart or predict the result. Follow-ups and time have no effect on the original score. Expand a question in the summary or history to review it. Missed and revealed questions keep their original parameters in the review queue.

## Build and test

Run these commands in `number-sense-trainer/`. The build and the first two test suites use Node.js. Browser tests also require Python, Playwright and a local Google Chrome installation.

```sh
node build.js
node test-core.js
node --test test-puzzles.js test-physics.js
python test-browser.py
python test-physics-browser.py
```

| File | Purpose |
| --- | --- |
| `shell.html`, `styles.css`, `landscape.svg` | Layout, light and dark themes, and vector scenery |
| `core.js`, `puzzles.js` | Constants, expression parser, scoring, rational arithmetic and puzzle generators |
| `ui.js`, `minigames.js`, `arcade.js` | Game flow, clocks, progress and review |
| `physics.js`, `physics-art.js`, `physics-view.js`, `physics.css` | Questions, references, units, scoring, SVG scenes, follow-ups and atlas |
| `version.json`, `updates.js` | Web release manifest and manual update checks. Match the version in `core.js` and use `null` for an unconfirmed release date. |
| `test-physics.js`, `test-physics-browser.py` | Question and scoring checks, offline play, review, touch input and simulated updates |
| `sound.js` | Web Audio synthesis, stereo placement and mixing |
| `build.js` | Inlines the game and the shared `../courses/glossary.js`, overwriting `index.html` |
| `test-core.js`, `test-puzzles.js`, `test-browser.py`, `e2e-driver.js` | Logic, puzzle, browser, audio and save tests |
| `docs/` | Screenshots and an audio sample. The game runs independently of these files. |

## Saves and offline play

The generated HTML works on its own. Edit the sources here and rebuild. Progress, the last 200 recorded answers and the local leaderboard use the original browser storage keys `ns.profile.v1`, `ns.log.v1` and `ns.rank.v1`. Switching modes preserves an active round. Reloading starts a new one.

Local files, hosted pages and other browsers have separate saves. Use the records tab (记录) to export a JSON backup before moving to another browser. Confirming an import replaces existing data.

Questions, diagrams, explanations and the atlas work offline. Reference links and manual update checks require a network connection. Preserve question IDs and append variants in order so saved `id` and `v` pairs keep identifying the same scenarios.

</details>

<a name="children"></a>

## Subprojects and entry points

| Project | Description | README | Entry |
| --- | --- | --- | --- |
| **Number Sense UI Template** | Inspect the layout of the modes, score and timer. Use the built homepage to play. | [中文](guides/shell/README_cn.md) · [EN](guides/shell/README_en.md) | [Open](https://etherealnymph.github.io/web-education/number-sense-trainer/index.html) |

<a name="stars"></a>

## ⭐ Star history & acknowledgements

If this project helped you, [⭐ Star web-education on GitHub](https://github.com/Etherealnymph/web-education).

The chart and portraits below cover the main web-projects repository. [This repository’s history](https://www.star-history.com/#Etherealnymph/web-education&Date) · [Local contributors](https://github.com/Etherealnymph/web-education/graphs/contributors)

<p align="center">
  <a href="https://www.star-history.com/#Etherealnymph/web-projects&amp;Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Etherealnymph/web-projects&amp;type=Date&amp;theme=dark">
      <img src="https://api.star-history.com/svg?repos=Etherealnymph/web-projects&amp;type=Date" width="660" alt="Star history of the main repository">
    </picture>
  </a>
</p>

### Thanks to the contributors

<p align="center">
  <a href="https://github.com/Etherealnymph/web-projects/graphs/contributors"><img src="https://contrib.rocks/image?repo=Etherealnymph/web-projects" alt="Guanlan contributors"></a>
</p>

[Contributors](https://github.com/Etherealnymph/web-projects/graphs/contributors) · [Report an issue](https://github.com/Etherealnymph/web-education/issues) · [Maintainer](https://github.com/Etherealnymph)

<a name="license"></a>

## 📄 License

This directory has no blanket open-source license. Check individual file notices and ask the author before reusing material without stated terms.

[↑ Back to top](#top)
