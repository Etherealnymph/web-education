<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/fourier-contour/"><img src="../.github/readme/guanlan.svg" alt="Fourier Contour" width="106"></a>
</p>

<h1 align="center">Fourier Contour</h1>

<p align="center">
  <strong>Take an outline apart into rotating circles and watch them draw it back.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/fourier-contour/"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/fourier-contour/"><img src="https://img.shields.io/badge/Platform-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/fourier-contour) &nbsp;·&nbsp; [Subprojects](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/fourier-contour/"><img src="docs/screenshot.png" alt="Fourier Contour · Preview" width="860"></a><br>
  <sub>Fourier Contour · Preview</sub>
</p>

## Start here

Slow down a multi-contour example and follow the tip of each chain. Try an image with a hole and inspect the extracted outlines.

[Earlier edition](https://etherealnymph.github.io/web-education/fourier-contour/legacy.html) · [Project notes](README_CN.md#reference)

<details>
<summary>Detailed guide and project structure</summary>

## Overview

A two-way tool: feed it a Fourier parameter document and watch a pen trace the whole outline, or feed it an image and get back a readable, editable parameter document that reproduces every contour — including interior holes.

## Features

- Document → animation: play the classic rotating-circles animation, with multiple contours drawn by multiple chains at once.
- Image → document: extract every contour, including holes, Fourier-expand it and export an editable parameter document.
- Speed from 0.5 s to 60 s per turn, or 0.5×–20× presets; wheel zoom, drag pan and double-click reset.
- Keyboard shortcuts: Space, arrow keys; three prepared examples included.
- Zero dependencies, zero build, zero backend: double-click `index.html`.

## Project structure

```text
fourier-contour/
├─ index.html              # both directions of the tool
├─ assets/                 # example images and parameter documents
├─ docs/                   # screenshot, previews and parameter-format spec
├─ tools/                  # helper scripts
├─ package.json
└─ README_EN.md / README_EN.md / README_CN.md
```

Original detailed notes (Chinese): [工程参考 · Implementation notes](README_CN.md#reference).

</details>

<a name="children"></a>

## Subprojects and entry points

| Project | Description | README | Entry |
| --- | --- | --- | --- |
| **Fourier Contour Classic** | Compare the earlier rotating components with the current multi-contour drawing tool. | [中文](guides/legacy/README_cn.md) · [EN](guides/legacy/README_en.md) | [Open](https://etherealnymph.github.io/web-education/fourier-contour/legacy.html) |
| **Fourier Contour · Project tools<br>`tools`** | Locate the scripts for resource preparation, builds and checks. Review input and output paths before running them. | [中文](tools/README_cn.md) · [EN](tools/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/fourier-contour/tools) |
| **Fourier Contour · Contour reconstruction engine** | Follow a sample curve through the Fourier calculations and vary the number of terms to compare the reconstructed shape. | [中文](assets/README_cn.md) · [EN](assets/README_en.md) | [Open](https://etherealnymph.github.io/web-education/fourier-contour/) |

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
