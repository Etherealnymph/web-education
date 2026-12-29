<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/bilingual-dictionary/"><img src="../.github/readme/guanlan.svg" alt="Bilingual Engineering Dictionary" width="106"></a>
</p>

<h1 align="center">Bilingual Engineering Dictionary</h1>

<p align="center">
  <strong>Look up technical terms across electronics, electrical engineering and computing.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/bilingual-dictionary/"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/bilingual-dictionary/"><img src="https://img.shields.io/badge/Platform-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/bilingual-dictionary) &nbsp;·&nbsp; [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/bilingual-dictionary/"><img src="docs/screenshot.png" alt="Bilingual Engineering Dictionary · Preview" width="860"></a><br>
  <sub>Bilingual Engineering Dictionary · Preview</sub>
</p>

## Start here

Look up the same term in both languages. Narrow by field and part of speech, compare related words and listen to the two pronunciations.

[Project notes](README_EN.md)

<details>
<summary>Detailed guide and project structure</summary>

## Overview

The dictionary bundles everyday core vocabulary with EE/IC terminology: detailed bilingual senses, inflections and related forms, example sentences, US/UK IPA and pronunciation. Starred entries carry curated film lines or famous quotations with attribution.

## Features

- 1,684 headwords, 4,711 inflected / related forms, 479 domain terms, 48 quotations and US/UK audio.
- Search in English or Chinese; filter by part of speech and by domain (digital, analog, devices, EDA, embedded, power).
- Click a derived form to jump to its family; random lookup for revision.
- Fully offline: open `index.html`; the vocabulary loads from local data shards on demand.
- A data validator and a smoke test keep the shards consistent before publishing.

## Project structure

```text
bilingual-dictionary/
├─ index.html
├─ data-common-1.js … data-common-13.js   # shared core vocabulary
├─ data-eecs.js                           # EE / IC terminology
├─ data-validator.js                      # entry-schema validation
├─ smoke-test.js                          # Node smoke test
├─ docs/                                  # notes + screenshot
└─ README_EN.md / README_EN.md / README_CN.md
```

## Boundaries and notes

- Audio uses the browser's built-in speech synthesis; voice quality depends on the operating system.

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
