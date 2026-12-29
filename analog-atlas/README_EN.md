<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/analog-atlas/"><img src="favicon.svg" alt="Analog Atlas" width="106"></a>
</p>

<h1 align="center">Analog Atlas</h1>

<p align="center">
  <strong>Explore oscillators, references and phase-locked loops in one circuit atlas.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/analog-atlas/"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/analog-atlas/"><img src="https://img.shields.io/badge/Platform-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/analog-atlas) &nbsp;·&nbsp; [Subprojects](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/analog-atlas/"><img src="docs/screenshot.png" alt="Analog Atlas · Preview" width="860"></a><br>
  <sub>Analog Atlas · Preview</sub>
</p>

## Start here

Compare two ring oscillator topologies and their parameters. Choose one set of design values and export the netlist.

[Project notes](README_CN.md#reference) · [Chip workbench](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>Detailed guide and project structure</summary>

## Overview

Analog Atlas turns nine analytical analog topologies into an explorable design space. Move one parameter and the readouts are recomputed in the browser, with trade-off and sensitivity charts that show what the change costs.

## Features

- Nine topologies: CMOS ring, current-starved ring, cross-coupled LC, constant-current relaxation, bandgap, PTAT, CTAT, β-multiplier reference and a Type-II charge-pump PLL.
- Topology browser with category filters, search, original schematics and side-by-side comparison of up to four designs.
- Unit-aware sliders, target back-calculation, 81-point re-simulation scans and trade-off / local-sensitivity charts.
- PLL workbench: C₁∥(R+C₂) passive-filter synthesis, open-loop gain and phase, closed-loop phase transfer, RK4 phase-step response with overshoot and 2 % settling time.
- Export SPICE netlists, scan CSV and JSON design snapshots; light/dark themes, keyboard chart readout and a mobile layout.
- Hands generic teaching netlists to Circuit Lab through the same-origin `ethereal.workspace.handoff.v1` key — nothing is uploaded.

## Project structure

```text
analog-atlas/
├─ index.html              # entry, native ES modules, no build step
├─ app.mjs                 # UI shell and routing
├─ catalog.mjs             # topology registry
├─ models.mjs              # the nine analytical models
├─ netlists.mjs            # SPICE netlist generation
├─ chart-scale.mjs
├─ process.schema.json     # process-configuration schema
├─ style.css / favicon.svg
├─ examples/               # teaching process + example design snapshots
├─ docs/screenshot.png
└─ tests/                  # node:test suites for models and UI
```

Original detailed notes (Chinese): [工程参考 · Implementation notes](README_CN.md#reference).

## Boundaries and notes

- No foundry PDK is loaded. `tsmc180nmrf` is only a named future target; the default supply, µnCox, threshold and temperature coefficients are teaching values, not silicon data.
- A user-supplied process is marked `mode: user-supplied`. That means user-provided — it does not imply a verified or licensed process.

</details>

<a name="children"></a>

## Subprojects and entry points

| Project | Description | README | Entry |
| --- | --- | --- | --- |
| **Analog Atlas · Examples** | Inspect the project file format through the bundled examples. | [中文](examples/README_cn.md) · [EN](examples/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/analog-atlas/examples) |
| **Analog Atlas · Checks and regressions<br>`tests`** | Use the file list to locate interface, interaction and data checks. The parent guide describes the required environment. | [中文](tests/README_cn.md) · [EN](tests/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/analog-atlas/tests) |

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
