<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/courses/"><img src="../.github/readme/guanlan.svg" alt="Course Center" width="106"></a>
</p>

<h1 align="center">Course Center</h1>

<p align="center">
  <strong>Move between terminology, slides, quizzes and experiments in seven subjects.</strong>
</p>

<p align="center">
  <a href="README_CN.md"><img src="../.github/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_EN.md"><img src="../.github/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/courses/"><img src="../.github/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://etherealnymph.github.io/web-education/courses/"><img src="https://img.shields.io/badge/Platform-Web-067998" alt="Web"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-See%20notes-8653a4" alt="See notes"></a>
</p>

<div align="center">

[Site index](../README_EN.md) &nbsp;·&nbsp; [All sites](https://github.com/Etherealnymph/web-projects/blob/main/README_EN.md) &nbsp;·&nbsp; [Download center](https://etherealnymph.github.io/web-projects/portal/downloads.html) &nbsp;·&nbsp; [Files](https://github.com/Etherealnymph/web-education/tree/main/courses) &nbsp;·&nbsp; [Subprojects](#children) · [⭐ Star](#stars)

</div>

<p align="center">
  <a href="https://etherealnymph.github.io/web-education/courses/"><img src="../.github/readme/view-courses.jpg" alt="Course Center · Preview" width="860"></a><br>
  <sub>Course Center · Preview</sub>
</p>

## Start here

Choose a subject and follow a term into a related experiment. Resume from the course page later. Creating courses and uploading slides require the local server.

[Project notes](README_CN.md#reference) · [Chip workbench](https://etherealnymph.github.io/web-projects/portal/workbench.html)

Run from this project directory

```sh
python serve.py --port 8123
```

[Guanlan homepage](https://etherealnymph.github.io/web-projects/)

<details>
<summary>Detailed guide and project structure</summary>

The [Course Center](https://etherealnymph.github.io/web-education/courses/) brings together lessons, quizzes and experiments. Browse the source pages for the seven built-in subjects below.

[Mathematics and number sense](math/index.html) · [Circuits and EDA](circuits/index.html) · [Semiconductors and analog ICs](semiconductor/index.html) · [Signals, measurement and control](signals/index.html) · [Physics and natural sciences](physics/index.html) · [Digital logic and embedded systems](computing/index.html) · [Technical English and bilingual vocabulary](english/index.html)

## Start the local server

Run this command from the repository root and open the [local course center](http://127.0.0.1:8123/web-education/courses/).

```bash
python courses/serve.py
```

The server listens on the loopback interface. Pass `--port 8124` to use a different port and adjust the URL accordingly.

## Courses and slides

- Choose **新建课程** to create a course entry and a folder at `courses/materials/<course-id>/ppt/`. On the course page you can upload and download `.ppt` and `.pptx` files and edit terms.
- You can also copy slides directly into the course’s `ppt/` folder. The local page refreshes automatically. Choose **刷新课件列表** to scan the folder immediately.
- A custom course keeps its title, description and extra terms in the adjacent `course.json`. Each glossary entry has three fields, `[Chinese term, English term or abbreviation, explanation]`.
- Before publishing a static copy, run `python courses/serve.py --build-catalog` to refresh the [catalog](materials/catalog.json). Check that the slides can be shared publicly and include them in the deployment. Static hosting supports browsing, term lookup and downloads. Creating courses and uploading slides require the local server.

## Review and experiments

- Use **错题与复习** in either question bank to record results, filter by topic or section and review by date. The portal and course center can open recent questions, export records and merge imports.
- Run a simulation in [Circuit Lab](../circuit-lab/), select **保存实验并记入札记** and accept it in [Silicon Notes](../silicon-notes/). Select **在观澜电路重开实验** to load the project and its baseline, change a parameter and run it again to compare waveforms.

## Back up your work

Use the same browser and site address for the course center, circuits and notes. Before switching to a different address such as GitHub Pages, choose **导出课程进度** to save course progress, bookmarks, the current circuit project and saved experiments. Import the file at the new address. Back up note text with the private export in Silicon Notes and copy the materials folder separately for slides.

[Page source](index.html) · [Local server](serve.py) · [Progress](progress.js) · [Experiments](experiments.mjs)

</details>

<a name="children"></a>

## Subprojects and entry points

| Project | Description | README | Entry |
| --- | --- | --- | --- |
| **Circuits & EDA** | Follow a schematic into a netlist, run an analysis and check the waveform. | [中文](circuits/README_cn.md) · [EN](circuits/README_en.md) | [Open](https://etherealnymph.github.io/web-education/courses/circuits/index.html) |
| **Digital Logic & Embedded Systems** | Connect logic gates to sequential circuits and explore simulated board interfaces. | [中文](computing/README_cn.md) · [EN](computing/README_en.md) | [Open](https://etherealnymph.github.io/web-education/courses/computing/index.html) |
| **Technical English** | Look up a term in context, then practice recalling it. | [中文](english/README_cn.md) · [EN](english/README_en.md) | [Open](https://etherealnymph.github.io/web-education/courses/english/index.html) |
| **Mathematics & Number Sense** | Practice arithmetic before working through a competition problem. | [中文](math/README_cn.md) · [EN](math/README_en.md) | [Open](https://etherealnymph.github.io/web-education/courses/math/index.html) |
| **Physics & Natural Sciences** | Move from electric fields to the way light interacts with matter. | [中文](physics/README_cn.md) · [EN](physics/README_en.md) | [Open](https://etherealnymph.github.io/web-education/courses/physics/index.html) |
| **Semiconductors & Analog ICs** | Connect device characteristics to transistor operating points. | [中文](semiconductor/README_cn.md) · [EN](semiconductor/README_en.md) | [Open](https://etherealnymph.github.io/web-education/courses/semiconductor/index.html) |
| **Signals & Control** | Compare waveforms and spectra before exploring feedback. | [中文](signals/README_cn.md) · [EN](signals/README_en.md) | [Open](https://etherealnymph.github.io/web-education/courses/signals/index.html) |
| **Single-Course Reader** | Select a course from the hub to open its vocabulary and slides. | [中文](guides/course/README_cn.md) · [EN](guides/course/README_en.md) | [Open](https://etherealnymph.github.io/web-education/courses/index.html) |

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
