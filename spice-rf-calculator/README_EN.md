<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/spice-rf-calculator/spice-rf-calculator.html"><img src="../.github/readme/guanlan.svg" alt="SPICE RF Calculator" width="106"></a>
</p>

<h1 align="center">SPICE RF Calculator</h1>

<p align="center">
  <strong>Follow one operating point through small-signal, RF and noise calculations.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/spice-rf-calculator/spice-rf-calculator.html"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/spice-rf-calculator/spice-rf-calculator.html"><img src="https://img.shields.io/badge/Platform-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/spice-rf-calculator) &nbsp;·&nbsp; [Subprojects](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/spice-rf-calculator/spice-rf-calculator.html"><img src="docs/screenshot.png" alt="SPICE RF Calculator · Preview" width="860"></a><br>
  <sub>SPICE RF Calculator · Preview</sub>
</p>

## Start here

Set geometry and temperature, then record the default corner. Switch only the process corner and compare the operating point and small-signal values.

[Project notes](README_EN.md) · [Chip workbench](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>Detailed guide and project structure</summary>

## Overview

Pick a device and a corner, set geometry and bias, and read the operating point, small-signal parameters and RF figures without leaving the browser. The engine follows BSIM3v3 and parses the Spectre sections of `rf018.scs`.

## Features

- Eight devices and 24 process corners, with temperature, VDD and geometry controls.
- Seven tabs: operating point, design back-solve (W/Vgs/L), gm/Id curves, small-signal/RF/noise, current mirror & mismatch, op-amp design, model equations.
- Reads Vth, Vov, Vdsat, Id, gm, gds, gm·ro, gmbs, Leff/Weff, Cgg and fT, with operating-region detection.
- Parses the Spectre sections of `rf018.scs` and BSIM3v3.24 parameters; the engine follows the Eldo Device Equations Manual.
- Per-finger and multiplier handling (nf, m) for layout-aware sizing.
- Plain local files: no server, no build step.

## Project structure

```text
spice-rf-calculator/
├─ spice-rf-calculator.html   # entry
├─ spice-models.js            # model data / parameter tables
├─ spice-engine.js            # BSIM3v3 equations
├─ spice-ui.js                # controls and readouts
├─ spice-device.js            # device and corner selection
├─ spice-app.js               # tabs and wiring
├─ spice-tool.css
└─ docs/screenshot.png
```

## Boundaries and notes

- Model parameters belong to their source model card. Check the licence before redistributing them; results are for estimation and teaching.

</details>

<a name="children"></a>

## Subprojects and entry points

| Project | Description | README | Entry |
| --- | --- | --- | --- |
| **RF Calculator Page** | Hold temperature fixed and compare device and RF parameters across process corners. | [中文](guides/calculator/README_cn.md) · [EN](guides/calculator/README_en.md) | [Open](https://etherealnymph.github.io/web-education/spice-rf-calculator/spice-rf-calculator.html) |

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
