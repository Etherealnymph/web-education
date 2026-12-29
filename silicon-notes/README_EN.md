<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/silicon-notes/"><img src="favicon.svg" alt="Silicon Notes" width="106"></a>
</p>

<h1 align="center">Silicon Notes</h1>

<p align="center">
  <strong>Connect a failed experiment to the next design change and the paper behind it.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/silicon-notes/"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/silicon-notes/"><img src="https://img.shields.io/badge/Platform-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/silicon-notes) &nbsp;·&nbsp; [Subprojects](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/silicon-notes/"><img src="docs/screenshot.png" alt="Silicon Notes · Preview" width="860"></a><br>
  <sub>Silicon Notes · Preview</sub>
</p>

## Start here

Start a retrospective with one measurement and link it to the lab note. Compare the entries and turn the key variable into a recall card.

[Project notes](README_CN.md#reference) · [Chip workbench](https://etherealnymph.github.io/web-projects/portal/workbench.html)

<details>
<summary>Detailed guide and project structure</summary>

## Overview

Silicon Notes is built for chip-design study: read a paper, run an experiment, record a failure — then connect the three. Drafts are local until you explicitly publish, and every claim carries a scope, a source and an evidence type.

## Features

- Course shelf with five templates — study note, experiment, paper, failure review, idea — and multi-keyword search across text and sources.
- Safe Markdown plus local LaTeX preview; drafts autosave after ~700 ms and Ctrl/Cmd+S saves immediately.
- Explicit publication boundary: drafts and local records live in IndexedDB; only an explicit publish reaches Supabase or the static catalogue.
- Evidence structure: question, claim, scope, next step; each result records an evidence type, conditions and a source.
- `[[wikilinks]]`, side-by-side comparison and rule-based outlines that are always marked as unverified.
- Spaced-repetition cards (10 min → 1 → 3 → 7 … 180 days) and JSON backups with transactional import.

## Project structure

```text
silicon-notes/
├─ index.html
├─ js/                     # router, editor, storage, publishing
├─ styles.css
├─ data/library.json       # static public catalogue
├─ supabase/               # schema and SQL
├─ tests/                  # frontend and data tests
├─ tools/
├─ vendor/                 # pinned local SDKs
├─ docs/                   # guides + screenshot
└─ README_EN.md / README_EN.md / README_CN.md
```

Original detailed notes (Chinese): [工程参考 · Implementation notes](README_CN.md#reference).

## Boundaries and notes

- 'Local' means not uploaded — not encrypted. Anyone with the browser profile or device may read local records.

</details>

<a name="children"></a>

## Subprojects and entry points

| Project | Description | README | Entry |
| --- | --- | --- | --- |
| **Silicon Notes · Database schema** | Review the definitions of tables, access policies and data maintenance scripts. | [中文](supabase/README_cn.md) · [EN](supabase/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/supabase) |
| **Silicon Notes · Checks and regressions<br>`tests`** | Use the file list to locate interface, interaction and data checks. The parent guide describes the required environment. | [中文](tests/README_cn.md) · [EN](tests/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/tests) |
| **Silicon Notes · Project tools<br>`tools`** | Locate the scripts for resource preparation, builds and checks. Review input and output paths before running them. | [中文](tools/README_cn.md) · [EN](tools/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/tools) |
| **Silicon Notes · Bundled runtime<br>`vendor/katex`** | Locate bundled dependencies and review their notices and versions. | [中文](vendor/katex/README_cn.md) · [EN](vendor/katex/README_en.md) | [Files](https://github.com/Etherealnymph/web-education/tree/main/silicon-notes/vendor/katex) |
| **Silicon Notes · Editing and storage** | Follow a note through formula rendering, local state and storage. | [中文](js/README_cn.md) · [EN](js/README_en.md) | [Open](https://etherealnymph.github.io/web-education/silicon-notes/) |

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

[vendor/katex/LICENSE](vendor/katex/LICENSE)

[↑ Back to top](#top)
