<a name="top"></a>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/vendor/katex"><img src="../../favicon.svg" alt="Silicon Notes · Bundled runtime" width="96"></a>
</p>

<h1 align="center">Silicon Notes · Bundled runtime</h1>

<p align="center">
  <strong>Locate bundled dependencies and review their notices and versions.</strong>
</p>

<p align="center">
  <a href="README_cn.md"><img src="../../../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_en.md"><img src="../../../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/vendor/katex"><img src="../../../.github/readme/source-en.svg" alt="View files"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/vendor/katex"><img src="https://img.shields.io/badge/Type-Development%20tools-067998" alt="Development tools"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Parent · Silicon Notes](../../README_EN.md) &nbsp;·&nbsp; [Site index](../../../README_EN.md) &nbsp;·&nbsp; [Home](https://etherealnymph.github.io/web-projects/) &nbsp;·&nbsp; [⭐ Star](#stars)

</div>

[Source folder](https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/vendor/katex)

<details>
<summary>Project files · 1</summary>

- [katex.mjs](katex.mjs)

</details>

<a name="reference"></a>

<details>
<summary>Implementation and usage notes</summary>

<p align="center">
</p>

Source: official [`katex@0.19.1`](https://www.npmjs.com/package/katex/v/0.19.1), repository [KaTeX/KaTeX](https://github.com/KaTeX/KaTeX).

Package archive: `https://registry.npmjs.org/katex/-/katex-0.19.1.tgz`

npm integrity (also pinned in `package-lock.json`):

```
sha512-jG8uKntjSEcm2EpQOh0XturpPuuC9r3Sq5HLHdsFdWZT27E672SF19QEi+of0/YeOy15lDgRhKvr5614uRrEfA==
```

The ESM distribution `katex.mjs`, stylesheet `katex.min.css`, and the entire `fonts/` directory are copied unchanged from the package. The original MIT license is retained in `LICENSE`. `SHA256SUMS` identifies the renderer, stylesheet, and license shipped here. No CDN references are added; stylesheet font URLs resolve inside this folder.

Reproduce from the `silicon-notes` directory:

```sh
npm ci --ignore-scripts
node tools/prepare-katex.mjs
```

The copier refuses versions other than 0.19.1. The browser loads the checked-in files directly, without npm, a bundler, or a network formula service. The application wrapper `js/math.mjs` applies `trust: false`, bounded input/expansion/render counts, separate macro state for each formula, and escaped visible errors.

Upstream reference: [security](https://katex.org/docs/security.html), [rendering options](https://katex.org/docs/options.html). These are documentation links, not runtime dependencies.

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
