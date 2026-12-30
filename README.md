# FileBox HTML Examples · 文件罐头 HTML 示例

[简体中文](#简体中文) · [English](#english) · [Download ZIP / 下载示例](https://github.com/dogegg-cc/filebox-html-examples/archive/refs/heads/main.zip)

## 简体中文

这些示例可以直接在 iPhone 和 iPad 的文件罐头中打开，无需安装依赖或构建。第一次使用，建议先打开 [应用环境](examples/basics/environment.html)，查看当前版本支持的接口。

### 快速开始

1. [下载 ZIP](https://github.com/dogegg-cc/filebox-html-examples/archive/refs/heads/main.zip)，导入文件罐头并解压。
2. 打开 `examples`。基础功能、网络请求和视频播放都能单独导入一个 HTML 文件。多文件实验室需要保留整个 `lab` 目录，从 `lab/index.html` 开始。
3. 按需允许联网、读取或保存。授权后如果页面重新加载，请重新点击操作按钮。

右上角可以切换简体中文和英文。默认跟随罐头的界面语言，在普通浏览器中跟随浏览器语言。中文环境使用简体中文，其他语言使用英文。手动选择会保存在当前入口的网页存储中。

### 示例目录

| 分类 | 示例 | 可以尝试的操作 |
| --- | --- | --- |
| 基础功能 | [应用环境](examples/basics/environment.html) | 读取 `FileBox.env`，监听语言和外观变化，检测可用接口 |
| 基础功能 | [随手记](examples/basics/notes.html) | 保存和读取草稿、复制、粘贴、分享文字 |
| 基础功能 | [选择与保存](examples/basics/files.html) | 多选文件、保存 JSON 清单、导出文本、分享原文件 |
| 网络请求 | [原生网络请求](examples/network/requests.html) | 查看请求参数和响应，切换七种 HTTP 方法、请求体和响应类型，测试超时、取消和重定向 |
| 网络请求 | [临时会话](examples/network/session.html) | 使用上次响应的 URL 和 Cookie 引用，对比带引用与不带引用的结果 |
| 网络请求 | [流式读取](examples/network/stream.html) | 用 `responseType: "stream"` 获取临时地址，再播放或保存 MP4 |
| 视频播放 | [网络点播](examples/video/vod.html) | 切换单集、连播和 HLS，尝试列表或网格选集、画质切换、倍速和续播 |
| 视频播放 | [直播与点播](examples/video/live.html) | 输入 HTTPS 直播源，测试混合播放列表，对比 M3U8 自动解析和手动配置画质 |
| 多文件实验室 | [入口](examples/lab/index.html) | 检查本地脚本、模块、图片、音视频分段读取和外部请求，导出 JSON 报告 |
| 多文件实验室 | [离线工具](examples/lab/tools.html) | 测试画布导出、同名下载、存储限额、对话框和控制台 |
| 多文件实验室 | [上传确认](examples/lab/upload.html) | 对比普通 JSON、5 MiB 边界、FormData 和 Base64 文件识别 |
| 多文件实验室 | [第二页](examples/lab/next.html) | 从实验室入口进入，测试前进、后退和查看源码 |

### 运行说明

- **版本**　示例面向文件罐头 1.0.55 及以上版本。原生请求和播放器需要对应的 `FileBox.request` 和 `FileBox.video.open` 接口。普通浏览器只能验证部分功能。参阅[开发文档](https://filebox.dogegg.cc/zh/develop/)。
- **联网**　请求和会话示例使用公开的 `httpbin.org`，请只填写测试数据。实验室入口会自动从 jsDelivr 加载固定版本的 Day.js 和包信息，并查询 GitHub API。视频示例使用 Pexels、Apple 和 Unified Streaming 的公开素材，部分测试流含声音。外部服务的可用性可能变化。
- **预期失败**　上传确认页只使用合成数据，目标 `files.example` 是保留的示例域名。请观察授权提示，允许后也不会上传成功。请保留 `lab/data` 下的测试文件原样。离线工具中的错误、404 和存储超限测试由按钮主动触发。

## English

Open these examples directly in FileBox on iPhone or iPad. No installation or build step is required. Start with [App environment](examples/basics/environment.html) to see the APIs available in your version.

### Quick start

1. [Download the ZIP](https://github.com/dogegg-cc/filebox-html-examples/archive/refs/heads/main.zip), import it into FileBox and extract it.
2. Open `examples`. Each file in `basics`, `network` and `video` works independently. For the multi-file lab, keep the entire `lab` folder together and open `lab/index.html`.
3. Grant internet, read or save access as needed. If granting access reloads the page, tap the action again.

Use the top-right menu to switch between Simplified Chinese and English. Automatic mode follows the FileBox interface language or the browser language outside FileBox. Chinese locales use Simplified Chinese. Other locales use English. Manual choices are saved in the current entry’s local storage.

### Examples

| Category | Example | What to try |
| --- | --- | --- |
| Basics | [App environment](examples/basics/environment.html) | Read `FileBox.env`, observe language and appearance changes, and detect APIs |
| Basics | [Quick notes](examples/basics/notes.html) | Save and load a draft, copy, paste and share text |
| Basics | [Pick and save files](examples/basics/files.html) | Select multiple files, export a JSON list, save text and share originals |
| Network | [Native HTTP requests](examples/network/requests.html) | Inspect requests and responses, try seven HTTP methods, body formats, response types, timeouts, cancellation and redirects |
| Network | [Temporary session](examples/network/session.html) | Reuse a response URL and compare requests with and without a cookie reference |
| Network | [Stream a file](examples/network/stream.html) | Request a temporary URL with `responseType: "stream"`, then play or save the MP4 |
| Video | [Video on demand](examples/video/vod.html) | Try a single clip, playlists, HLS, episode lists and grids, quality, speed and resume |
| Video | [Live and on demand](examples/video/live.html) | Enter an HTTPS live stream, mix live and recorded items, and compare automatic and manual HLS quality selection |
| Multi-file lab | [Entry point](examples/lab/index.html) | Check scripts, modules, images, media byte ranges and external requests, then export a JSON report |
| Multi-file lab | [Offline tools](examples/lab/tools.html) | Try canvas exports, duplicate filenames, storage limits, dialogs and console output |
| Multi-file lab | [Upload checks](examples/lab/upload.html) | Compare plain JSON, the 5 MiB threshold, FormData and Base64 file detection |
| Multi-file lab | [Second page](examples/lab/next.html) | Navigate from the entry point to test back, forward and source view |

### Runtime notes

- **Compatibility**　The examples target FileBox 1.0.55 or later. Native networking and video playback require `FileBox.request` and `FileBox.video.open` respectively. Regular browsers support only part of the examples. See the [developer guide](https://filebox.dogegg.cc/develop/).
- **External services**　The request and session examples use the public `httpbin.org` service. Enter only test data. The lab entry automatically loads a pinned version of Day.js and package metadata from jsDelivr and queries the GitHub API. Video examples use public samples from Pexels, Apple and Unified Streaming. Some include audio. Availability may vary.
- **Expected failures**　Upload checks use synthetic data and the reserved `files.example` domain. Check the permission prompts. Even approved requests will fail. Keep the fixtures in `lab/data` unchanged. The offline tools intentionally trigger script errors, a 404 and quota checks when you choose those tests.
