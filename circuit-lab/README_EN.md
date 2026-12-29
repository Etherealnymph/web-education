<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/circuit-lab/"><img src="../.github/readme/guanlan.svg" alt="Guanlan Circuit Lab" width="106"></a>
</p>

<h1 align="center">Guanlan Circuit Lab</h1>

<p align="center">
  <strong>Change one resistor and watch ngspice redraw the waveform in your browser.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/circuit-lab/"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/circuit-lab/"><img src="https://img.shields.io/badge/Platform-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/circuit-lab) &nbsp;·&nbsp; [Subprojects](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/circuit-lab/"><img src="docs/screenshot.png" alt="Guanlan Circuit Lab · Preview" width="860"></a><br>
  <sub>Guanlan Circuit Lab · Preview</sub>
</p>

## Start here

Run a transient analysis on an RC example. Double the resistance and compare the charging curve with the dashed trace from the previous run.

[Project notes](README_CN.md#reference) · [Chip workbench](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>Detailed guide and project structure</summary>

## Overview

Circuit Lab packs a schematic editor, a netlist editor and a waveform viewer around a genuine ngspice 46 WebAssembly engine. Models and files stay on your machine: everything runs in a Web Worker and no third-party CDN is contacted at runtime.

## Features

- 30 built-in cases: dividers, bridges, RC/RL/RLC, rectifiers, current mirrors, differential pairs, op-amps, ring/LC oscillators, PLL filters and transformers.
- Drag components, click pins to wire nets, edit values and node names, add or remove parts, edit the raw netlist, undo/redo.
- Import `.cir/.sp/.spice/.net` netlists, `.lib/.mod/.inc` models, LTspice `.asy` symbols and `.asc` schematics with their referenced symbols.
- Run OP, TRAN, AC and DC analyses; sample traces, read AC magnitude/phase, compare with the previous run as a dashed ghost, export complex CSV.
- Everything stays in the browser: models and files are processed locally in a Worker, with no third-party CDN at runtime.

## Project structure

```text
circuit-lab/
├─ index.html
├─ js/                     # editor, netlist, analysis and waveform modules
├─ style.css
├─ vendor/                 # ngspice 46 WebAssembly + worker
├─ examples/               # example projects and models
├─ tools/                  # conversion helpers (.asc/.asy → netlist)
├─ docs/screenshot.png
└─ tests/                  # node:test + browser smoke tests
```

Original detailed notes (Chinese): [工程参考 · Implementation notes](README_CN.md#reference).

## Boundaries and notes

- Generic device models are for teaching. Real designs need authorised foundry models.

</details>

<a name="children"></a>

## Subprojects and entry points

| Project | Description | README | Entry |
| --- | --- | --- | --- |
| **Guanlan Circuit Lab · Bundled runtime** | Locate bundled dependencies and review their notices and versions. | [中文](vendor/README_cn.md) · [EN](vendor/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/vendor) |
| **Guanlan Circuit Lab · Examples** | Inspect the project file format through the bundled examples. | [中文](examples/README_cn.md) · [EN](examples/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/examples) |
| **Guanlan Circuit Lab · Project tools<br>`tools`** | Locate the scripts for resource preparation, builds and checks. Review input and output paths before running them. | [中文](tools/README_cn.md) · [EN](tools/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/tools) |
| **Guanlan Circuit Lab · Checks and regressions<br>`tests`** | Use the file list to locate interface, interaction and data checks. The parent guide describes the required environment. | [中文](tests/README_cn.md) · [EN](tests/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/tests) |
| **Guanlan Circuit Lab · Schematic editor and simulator** | Follow a schematic into its SPICE description and inspect how the worker calls the solver. | [中文](js/README_cn.md) · [EN](js/README_en.md) | [Open](https://etherealnymph.github.io/web-education/circuit-lab/) |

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
