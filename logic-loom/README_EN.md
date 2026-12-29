<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/logic-loom/"><img src="../.github/readme/guanlan.svg" alt="Logic Loom" width="106"></a>
</p>

<h1 align="center">Logic Loom</h1>

<p align="center">
  <strong>Build from a NAND gate to an LL-8 processor that runs a program.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/logic-loom/"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/logic-loom/"><img src="https://img.shields.io/badge/Platform-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/logic-loom) &nbsp;·&nbsp; [Subprojects](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/logic-loom/"><img src="docs/screenshot.png" alt="Logic Loom · Preview" width="860"></a><br>
  <sub>Logic Loom · Preview</sub>
</p>

## Start here

Wire a NAND gate as an inverter and check the outputs for both inputs. Save the tested module for reuse as you work toward a half adder.

[Project notes](README_CN.md#reference) · [Chip workbench](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>Detailed guide and project structure</summary>

## Overview

Twenty levels take you from your first wire to the LL-8 CPU, with a free-play bench alongside. The editor checks widths, drivers and combinational loops, so a circuit that passes really behaves like the hardware it models.

## Features

- 20 levels: wires → NAND-built NOT/AND/OR/XOR → half/full adder → MUX/DEMUX/parity → 8-bit ALU → PC → instruction decoder → LL-8 CPU.
- SVG netlist editor with drag, pan/zoom, port-to-port wiring, delete and undo/redo; single-driver inputs, fan-out outputs, width and loop checks.
- Live signal view, binary output, truth tables and counterexamples for failing cases.
- Synchronous semantics: registers and RAM update together on the edge; clear has priority over enable.
- Chip library for reusable combinational subcircuits, with recursion and missing-dependency checks.
- Per-level autosave, JSON project import/export, keyboard navigation and reduced-motion support.

## Project structure

```text
logic-loom/
├─ index.html
├─ app.js                 # editor and level UI
├─ engine.js              # netlist evaluation and timing semantics
├─ levels.js              # 20 level definitions
├─ storage.js             # local saves and project files
├─ style.css
├─ docs/screenshot.png
├─ tests/                 # node:test engine suites
└─ package.json
```

Original detailed notes (Chinese): [工程参考 · Implementation notes](README_CN.md#reference).

## Boundaries and notes

- Animated dashes on wires are a visual signal indicator, not a simulated propagation delay.

</details>

<a name="children"></a>

## Subprojects and entry points

| Project | Description | README | Entry |
| --- | --- | --- | --- |
| **Logic Loom · Checks and regressions<br>`tests`** | Use the file list to locate interface, interaction and data checks. The parent guide describes the required environment. | [中文](tests/README_cn.md) · [EN](tests/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/logic-loom/tests) |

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
