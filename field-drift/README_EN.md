<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/field-drift/"><img src="art/icon.svg" alt="Field Drift" width="106"></a>
</p>

<h1 align="center">Field Drift</h1>

<p align="center">
  <strong>Launch opposite charges from the same point and compare their paths in a field.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/field-drift/"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/field-drift/"><img src="https://img.shields.io/badge/Release-v2.0.0-296bd7" alt="2.0.0"></a>
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://github.com/Etherealnymph/web-projects/releases"><img src="https://img.shields.io/github/downloads/Etherealnymph/web-projects/total?color=13866f" alt="All main repository release downloads"></a>
  <a href="https://etherealnymph.github.io/web-education/field-drift/"><img src="https://img.shields.io/badge/Platform-Web%20%2B%20Windows-067998" alt="Web + Windows"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/field-drift) &nbsp;·&nbsp; [Get files](#packages) &nbsp;·&nbsp; [Subprojects](#children) · [⭐ Star](#stars)

</div>

<a name="packages"></a>

## Downloads

[ZIP](https://etherealnymph.github.io/web-projects/tools/FieldDrift-2.0.0.zip)

[ZIP SHA-256](https://etherealnymph.github.io/web-projects/tools/SHA256SUMS) · [APK / MSI SHA-256](https://etherealnymph.github.io/web-projects/portal/assets/downloads/SHA256SUMS)

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/field-drift/"><img src="docs/spatial.jpg" alt="A spatial view of the fields" width="860"></a><br>
  <sub>A spatial view of the fields</sub>
</p>

## Start here

Lock a cross-section and overlay field lines and vectors. Compare both charges at the same initial velocity, then revisit the effect in the physics lab.

[Physics lab](https://etherealnymph.github.io/web-education/field-drift/lab.html) · [Project notes](README_EN.md) · [Chip workbench](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>Detailed guide and project structure</summary>

[Explore the 3D field](index.html) · [Windows and offline web 2.0.0](https://etherealnymph.github.io/web-projects/tools/FieldDrift-2.0.0.zip) · [Physics lab](lab.html)

Updated 2026-12-27. The probe stays still until you move it. Drag to look around, scroll to zoom, use WASD to move and Q/E to descend or climb. Hold Shift to accelerate. Press V for overview, follow or first-person mode. On a touchscreen use the left joystick and right altitude buttons, drag to look and pinch to zoom.

**Take a measurement.** Select a gold beacon to approach it. Choose E, D, B or H and press F to perform the current action. Record up to three locations in the measurement panel. Return to a location by choosing its reading. Use XZ, XY and YZ slices to inspect the distribution on a fixed plane or follow the probe.

**Compare charged particles.** Press J to fire a red positive and a blue negative particle. Open the particle panel to set their initial speed or replay from the same point. With only the magnetic force enabled they bend in opposite directions and retain their speeds. Press T for slow motion.

**Try seven missions.** Tune the medium and coil, aim charged particles through a receiver, catch field peaks and track moving targets. Press M to choose a mission or a sandbox, C to restore the overview, H to hide controls and R to retry.

**Units and scope.** The displays give magnitudes of electric field E (V/m), displacement D (nC/m²), magnetic flux density B (μT) and magnetic field H (A/m). D = ε₀εᵣE and B = μ₀μᵣH in a linear, homogeneous, isotropic material. Fields near source centers are bounded. Intensity colors are nonlinear. Wave and trajectory time are scaled for interaction. The game loads Three.js locally and requires WebGL.

[Paired particles](docs/beam.jpg) · [Wave and slice](docs/wave.jpg) · [Phone](docs/mobile.jpg) · [Model notes](DESIGN.md)

## Physics lab

**An electromagnetic sandbox: drift through q(E+v×B) fields, run nine intuition labs, and build your own field sources.**

<a href="docs/screenshot.png"><img src="docs/screenshot.png" alt="Field Drift screenshot" width="880"></a>

## Overview

The [3D field](index.html) contains seven missions and a sandbox. The [original lab](lab.html) retains nine guided experiments, a field studio with charge and current sources and the earlier campaign.

## Features

- Nine guided labs: cyclotron motion, velocity selector, drag & Hall drift, pendulum, driven resonance, projectile with drag, orbits to escape, magnetic induction and standing waves.
- Seven-level drift campaign on a relativistic Boris integrator, fixed 1/120 s steps, a 0.93c speed limit and gates timed by completed physics steps.
- Field studio: place charges, dipoles, line/surface/volume currents and solenoids; inspect φ potential and A vector-potential slices in real time.
- Trajectory, force, energy and power readouts, with the equations and validity range shown for every case.
- Desktop and touch controls; prediction prompts stay local to the page.

## Project structure

```text
field-drift/
├─ index.html              # 3D exploration and missions
├─ model.js, world.js, game.js
├─ shared/                 # controls, camera and progress
├─ lab.html                # original experiments and field studio
├─ css/
├─ js/                     # integrators, field sources, rendering, UI
├─ docs/screenshot.png
├─ DESIGN.md               # physics models, units and boundaries
└─ tests/                  # node:test physics and UI tests
```

## Boundaries and notes

- Mechanics labs use SI units; electromagnetic trajectories use c = m = 1. Each lab states its own conventions.
- Vector arrows use a compressed length mapping — direction is faithful, magnitudes should be read from the numbers.

</details>

<a name="children"></a>

## Subprojects and entry points

| Project | Description | README | Entry |
| --- | --- | --- | --- |
| **Field Drift Physics Lab** | Compare particle trajectories in the circular motion and velocity selector presets. | [中文](guides/lab/README_cn.md) · [EN](guides/lab/README_en.md) | [Open](https://etherealnymph.github.io/web-education/field-drift/lab.html) |
| **Field Drift Flight** | Inspect the vector field and sampling locations through the probe view. | [中文](flight/README_cn.md) · [EN](flight/README_en.md) | [Open](https://etherealnymph.github.io/web-education/field-drift/) |
| **Field Drift Shared Assets** | Browse the scripts shared by the exploration scene and physics lab. | [中文](shared/README_cn.md) · [EN](shared/README_en.md) | [Open](https://etherealnymph.github.io/web-education/field-drift/) |
| **Field Drift · Checks and regressions<br>`tests`** | Use the file list to locate interface, interaction and data checks. The parent guide describes the required environment. | [中文](tests/README_cn.md) · [EN](tests/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/field-drift/tests) |
| **Field Drift · Field solver and renderer** | Trace the path of a charged particle from force calculations to the field cache and renderer. | [中文](js/README_cn.md) · [EN](js/README_en.md) | [Open](https://etherealnymph.github.io/web-education/field-drift/) |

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

[vendor/LICENSE.txt](vendor/LICENSE.txt)

[↑ Back to top](#top)
