<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/gm-id-studio/dist/GM-ID-Studio.html"><img src="../.github/readme/guanlan.svg" alt="GM/ID Studio" width="106"></a>
</p>

<h1 align="center">GM/ID Studio</h1>

<p align="center">
  <strong>Explore transistor operating points through efficiency and intrinsic gain.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/gm-id-studio/dist/GM-ID-Studio.html"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/gm-id-studio/dist/GM-ID-Studio.html"><img src="https://img.shields.io/badge/Platform-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/gm-id-studio) &nbsp;·&nbsp; [Subprojects](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/gm-id-studio/dist/GM-ID-Studio.html"><img src="docs/screenshot.jpg" alt="GM/ID Studio · Preview" width="860"></a><br>
  <sub>GM/ID Studio · Preview</sub>
</p>

## Start here

Choose a point on the VGS sweep and note gm/Id. Hold it fixed while comparing gm·ro across channel lengths.

[Project notes](README_CN.md#reference) · [Chip workbench](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>Detailed guide and project structure</summary>

## Overview

GM/ID Studio plots the relationships a CMOS designer actually sizes with: VGS → gm/Id, gm/Id → intrinsic gain, L sweeps and current density. Click any curve to lock an operating point and read every small-signal quantity behind it.

## Features

- VGS → gm/Id with drain current on the right axis, coloured by cutoff / subthreshold / linear / saturation.
- gm/Id → gm·ro (intrinsic gain), L sweep and gm/Id → ID/W current-density design chart.
- Six auxiliary curve families: ID–VGS, gm–VGS, gds–VGS, fT–gm/Id, ID–VDS output family and gm/Id–VOV.
- Custom X/Y metrics, L or VDS curve families and Y expressions such as `gm/Id*1e3` or `gm*ro`.
- Operating-point probe: lock a point to read VTH, VOV, VDSAT, ID, gm, gds, ID/W, SS and fT.
- Model-card inspector: matched BSIM3 bin, all 16 bins and the source SHA-256; ships as one offline HTML file.

## Project structure

```text
gm-id-studio/
├─ dist/GM-ID-Studio.html   # single-file offline build (entry)
├─ src/                      # application source and TSMC model parsing
├─ tools/                    # model checks, sweeps, build scripts
├─ vendor/
├─ model-data.json
├─ preview.jpg
├─ docs/screenshot.jpg
├─ Start-GM-ID-Studio.bat    # Windows launcher
└─ README_EN.md / README_EN.md / README_CN.md
```

Original detailed notes (Chinese): [工程参考 · Implementation notes](README_CN.md#reference).

## Boundaries and notes

- Design curves are computed from the bundled `rf018.scs` model data. Check the model-card licence before redistributing the parameters.

</details>

<a name="children"></a>

## Subprojects and entry points

| Project | Description | README | Entry |
| --- | --- | --- | --- |
| **GM/ID Portable Studio** | Read transistor operating points and intrinsic gain in the bundled page. | [中文](dist/README_cn.md) · [EN](dist/README_en.md) | [Open](https://etherealnymph.github.io/web-education/gm-id-studio/dist/GM-ID-Studio.html) |
| **GM/ID Source Edition** | Trace a sweep through the model parser, calculation engine and interface. | [中文](src/README_cn.md) · [EN](src/README_en.md) | [Open](https://etherealnymph.github.io/web-education/gm-id-studio/src/index.html) |
| **GM/ID Studio · Project tools<br>`tools`** | Locate the scripts for resource preparation, builds and checks. Review input and output paths before running them. | [中文](tools/README_cn.md) · [EN](tools/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/gm-id-studio/tools) |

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
