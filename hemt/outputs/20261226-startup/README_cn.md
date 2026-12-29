<a name="top"></a>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education/tree/main/hemt/outputs/20261226-startup"><img src="../../mark.svg" alt="WaferLab · GaN HEMT · 20261226-startup" width="96"></a>
</p>

<h1 align="center">WaferLab · GaN HEMT · 20261226-startup</h1>

<p align="center">
  <strong>对照该批实机截图与验证记录，检查场景和界面变化。</strong>
</p>

<p align="center">
  <a href="README_cn.md"><img src="../../../.github/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_en.md"><img src="../../../.github/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education/tree/main/hemt/outputs/20261226-startup"><img src="../../../.github/readme/source-cn.svg" alt="查阅资料"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/web-education"><img src="https://img.shields.io/github/stars/Etherealnymph/web-education?style=flat" alt="GitHub Stars"></a>
  <a href="https://github.com/Etherealnymph/web-education/tree/main/hemt/outputs/20261226-startup"><img src="https://img.shields.io/badge/%E7%B1%BB%E5%9E%8B-%E6%B5%8B%E8%AF%95%E4%B8%8E%E9%AA%8C%E8%AF%81-067998" alt="测试与验证"></a>
  <a href="#license"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-%E8%A7%81%E8%AF%B4%E6%98%8E-8653a4" alt="见说明"></a>
</p>

<div align="center">

[上级 · 晶圆工坊 · GaN HEMT](../../README_cn.md) &nbsp;·&nbsp; [站内目录](../../../README_CN.md) &nbsp;·&nbsp; [观澜首页](https://etherealnymph.github.io/web-projects/) &nbsp;·&nbsp; [⭐ Star](#stars)

</div>

[查看目录](https://github.com/Etherealnymph/web-education/tree/main/hemt/outputs/20261226-startup)

<a name="reference"></a>

<details>
<summary>工程详解与使用记录</summary>

<p align="center">
</p>

[返回实验室](../../index.html) · [手机加载时的操作界面](early-mobile.jpg) · [三维接入后](ready-mobile.jpg) · [桌面平面图](early-desktop.jpg) · [从加工存档接续](saved-ald.jpg)

## 空缓存测量

在同一个已启动的 Chrome 中交替打开修改前后的本地网页，每次使用新浏览器上下文、禁用网络缓存。静态服务器只在本机回环地址提供未压缩文件。表中为[四轮限速测量](cold.log)的中位数，单位为秒。另有[不限速的本机测量](local.log)。这些数值取决于当前机器、网络、浏览器和图形驱动。移动端是 Chrome 模拟环境，未使用实体手机。

| 测试条件 | 优化前操作就绪 | 新版操作就绪 | 优化前三维首帧 | 新版三维首帧 |
| --- | ---: | ---: | ---: | ---: |
| 电脑 | 1.382 | 0.493 | 1.576 | 1.201 |
| 模拟手机 | 4.034 | 1.145 | 4.572 | 2.925 |

- 电脑使用 1366 × 768，下载 10 Mbps，延迟 50 ms。手机使用 390 × 844、2 倍像素密度、触屏输入，下载 4 Mbps，延迟 100 ms，CPU 降速 4 倍。
- `controls` 是任务按钮已绑定、显示操作文案并解除禁用后第一次动画帧的时间。`frame` 是主画布首次提交索引绘制之后的下一次动画帧时间。两个时间都从导航开始计，三维首帧不包含平面图或启动提示。
- `bytes` 是取样时浏览器已记录的子资源响应体字节数，不包括页面 HTML。`paint` 为浏览器报告的首次内容绘制，可能只显示标题，也可能尚未上报。它不作为操作就绪指标。

## 启动过程

- 优先加载任务卡、平面图、行走与操作逻辑。加载中可合闸、开灯、穿戴和启动旁观。有触摸或键盘移动输入时，等用户松开后再切换视角。
- [Three.js 本地构建](../../three.lab.min.js)保留当前使用的接口，文件从 633,345 字节缩至 474,953 字节。手写功能脚本仍直接从源码加载。更新接口时可用[构建脚本](../../tools/three.cjs)重新生成。
- 首次三维绘制优先建立更衣区。通电后在空闲时构建隔墙后的加工设备。如果用户直接从加工区恢复，或者先走到门口，则在看见该区域前完成构建。墙板、管道和服装部件共用直接写入顶点缓冲区的合并函数。
- [切换测试](../../tests/handoff.py)刻意延迟三维脚本，检查手机送电、自动行走暂停、手动按键、试衣镜、GAA 加工截面及下载失败后的平面模式。自动测试使用独立的临时浏览器配置，未读写用户存档。

## 复测

在仓库根目录用已安装 Playwright 的 Python 和本机 Chrome 执行。对比旧版时给 [startup.py](../../tests/startup.py) 加上 `--compare` 和包含旧版 `hemt`、`vendor` 的父目录路径。

```powershell
$env:WAFERLAB_OUTPUT = Join-Path $env:TEMP 'waferlab-load-qa'
python -B hemt/tests/startup.py --repeat 4
python -B hemt/tests/startup.py --local --repeat 2
python -B hemt/tests/handoff.py
python -B hemt/tests/suite.py
python -B hemt/tests/check.py --native controls mobile
python -B hemt/tests/hosting.py
python -B hemt/tests/inspection.py
python -B hemt/tests/recovery.py
python -B hemt/tests/observer_actions.py
```

</details>

<a name="stars"></a>

## ⭐ Star 趋势与认可

如果这个项目对你有用，欢迎[⭐ 给 web-education 点 Star](https://github.com/Etherealnymph/web-education)。

下图和头像来自主站 web-projects，统计范围为整个仓库。 [本仓库趋势](https://www.star-history.com/#Etherealnymph/web-education&Date) · [本仓库贡献者](https://github.com/Etherealnymph/web-education/graphs/contributors)

<p align="center">
  <a href="https://www.star-history.com/#Etherealnymph/web-projects&amp;Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Etherealnymph/web-projects&amp;type=Date&amp;theme=dark">
      <img src="https://api.star-history.com/svg?repos=Etherealnymph/web-projects&amp;type=Date" width="660" alt="主站仓库 Star 历史">
    </picture>
  </a>
</p>

### 感谢贡献者

<p align="center">
  <a href="https://github.com/Etherealnymph/web-projects/graphs/contributors"><img src="https://contrib.rocks/image?repo=Etherealnymph/web-projects" alt="观澜主站贡献者"></a>
</p>

[贡献记录](https://github.com/Etherealnymph/web-projects/graphs/contributors) · [提交反馈](https://github.com/Etherealnymph/web-education/issues) · [项目维护者](https://github.com/Etherealnymph)

<a name="license"></a>

## 📄 许可证

本目录未声明统一的开源许可证。复用前请核对各文件的授权，未注明的部分请先联系作者。

[↑ 回到顶部](#top)
