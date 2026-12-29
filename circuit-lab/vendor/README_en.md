<a name="top"></a>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/vendor"><img src="../../.github/readme/guanlan.svg" alt="Guanlan Circuit Lab · Bundled runtime" width="96"></a>
</p>

<h1 align="center">Guanlan Circuit Lab · Bundled runtime</h1>

<p align="center">
  <strong>Locate bundled dependencies and review their notices and versions.</strong>
</p>

<p align="center">
  <a href="README_cn.md"><img src="../../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_en.md"><img src="../../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/vendor"><img src="../../.github/readme/source-en.svg" alt="View files"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/vendor"><img src="https://img.shields.io/badge/Type-Development%20tools-067998" alt="Development tools"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Parent · Guanlan Circuit Lab](../README_EN.md) &nbsp;·&nbsp; [Site index](../../README_EN.md) &nbsp;·&nbsp; [Home](https://etherealnymph.github.io/web-projects/) &nbsp;·&nbsp; [⭐ Star](#stars)

</div>

[Source folder](https://github.com/Etherealnymph/web-education/tree/main/circuit-lab/vendor)

<details>
<summary>Project files · 3</summary>

- [NGSPICE-COPYING.txt](NGSPICE-COPYING.txt)
- [ngspice.mjs](ngspice.mjs)
- [WASM-LICENSE.txt](WASM-LICENSE.txt)

</details>

<a name="reference"></a>

<details>
<summary>Implementation and usage notes</summary>

<p align="center">
</p>

Pinned package `@o.z/ngspice-wasm@0.0.0`, npm tarball shasum `d8b356f3dcb8365348fc3d72663a8fad9b93aedd`. The embedded engine identifies itself as ngspice-46, build 2026-05-27.

The original JavaScript wrapper did not export its internal `callMain`, although the compiled CLI is present. The sole wrapper change inserts `Module["callMain"]=callMain;` immediately before `preInit();run();`. Binary bytes are unchanged. `tools/prepare-vendor.mjs` reproducibly applies this edit to the pinned npm package and copies both license files. Engine input/output is handled in `js/engine.mjs`.

The upstream build probes `/proc/meminfo`. The browser MEMFS receives an explicitly emulated 256 MiB environment description so that ngspice's output-memory setup succeeds. This does not report the user's actual host memory. Each browser run uses a new disposable Worker and module instance; a 45-second timeout terminates it. Project, output-file and parsed-result budgets are checked separately.

Rebuild wrapper from the package using `npm pack @o.z/ngspice-wasm@0.0.0`, extract it, then run `node tools/prepare-vendor.mjs /path/to/package` from the project folder.

Upstream build infrastructure and corresponding source references are available at [z-wasm/ngspice-wasm](https://github.com/z-wasm/ngspice-wasm/tree/zero) and [ngspice source](https://sourceforge.net/p/ngspice/ngspice/ci/ngspice-46/tree/). The upstream wrapper is BSD-3-Clause; ngspice contains multiple licenses, reproduced in `NGSPICE-COPYING.txt`. Preserve license notices when redistributing. CircuitJS is an interaction reference, and its source/assets are not bundled here.

</details>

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
