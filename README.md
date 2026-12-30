# FileBox HTML Examples · 文件罐头 HTML 示例

[English](#english) · [简体中文](#简体中文) · [Download ZIP / 下载示例](https://github.com/dogegg-cc/filebox-html-examples/archive/refs/heads/main.zip)

## English

Open these examples directly in FileBox on iPhone or iPad. No installation or build step is required. Start with [App environment](examples/basics/environment.html) to see the APIs available in your version.

### Quick start

1. [Download the ZIP](https://github.com/dogegg-cc/filebox-html-examples/archive/refs/heads/main.zip), import it into FileBox and extract it.
2. Open `examples`. Each file in `basics`, `network` and `video` works independently. For permission requests, keep the entire `permissions` subfolder and open `permissions/index.html`. Keep the lab in its own `lab` subfolder and open `lab/index.html`. Folder access is unavailable at the root of a space or with an external single-file grant.
3. Grant internet, read or save access as needed. Changing internet or read access after startup reloads the page and reruns startup scripts. FileBox does not replay past requests. Keep writes behind a button to avoid duplicate submissions.

Use the top-right menu to switch between Simplified Chinese and English. Automatic mode follows the FileBox interface language or the browser language outside FileBox. Chinese locales use Simplified Chinese. Other locales use English. Manual choices are saved in the current entry’s local storage.

### Examples

| Category | Example | What to try |
| --- | --- | --- |
| Permissions | [Permission requests](examples/permissions/index.html) | Try the three permissions separately and copy a custom declaration |
| Basics | [App environment](examples/basics/environment.html) | Read `FileBox.env`, observe language and appearance changes, and detect APIs |
| Basics | [Quick notes](examples/basics/notes.html) | Save and load a draft, check JSON backup and restore, copy, paste and share text |
| Basics | [Pick and save files](examples/basics/files.html) | Select files, export a JSON list, save text, share originals and test HTTPS download recovery |
| Network | [Native HTTP requests](examples/network/requests.html) | Inspect seven HTTP methods, test queuing, cancellation, timeouts, redirects and gzip or Brotli decoding |
| Network | [Temporary session](examples/network/session.html) | Inspect the `network: true` declaration and compare responses with and without temporary cookie references |
| Network | [Stream a file](examples/network/stream.html) | Request a temporary URL with `responseType: "stream"`, then play or save the MP4 |
| Video | [Video on demand](examples/video/vod.html) | Try a single clip, playlists, HLS, episode lists and grids, quality, speed and resume |
| Video | [Live and on demand](examples/video/live.html) | Enter an HTTPS live stream, mix live and recorded items, and compare automatic and manual HLS quality selection |
| Multi-file lab | [Entry point](examples/lab/index.html) | Check scripts, modules, images, media byte ranges and external requests, then export a JSON report |
| Multi-file lab | [Offline tools](examples/lab/tools.html) | Try canvas exports, duplicate filenames, storage limits, dialogs, stack frame navigation and local 404 diagnostics |
| Multi-file lab | [Upload checks](examples/lab/upload.html) | Compare plain JSON, the 5 MiB threshold, FormData and Base64 file detection |
| Multi-file lab | [Second page](examples/lab/next.html) | Navigate from the entry point to test back, forward and source view |

### Permission examples

| Entry file | Requested at startup | What to check |
| --- | --- | --- |
| [Permission requests](examples/permissions/index.html) | `network`, `read_project_files`, `auto_save_to_folder` | Send a GET, read the bundled JSON and save a new text file independently. |
| [Pick and save files](examples/basics/files.html) | `auto_save_to_folder` | Selecting files does not grant access to their folders. Cancel to choose each save location manually. |
| [Upload checks](examples/lab/upload.html) | `network`, `read_project_files` | Open the file directly to see both requests together. File uploads still require confirmation. |
| [Web lab](examples/lab/index.html) | None | Compare on-demand access when the first resources load. |

In **Build a permission declaration**, select the fields for your own page and copy the snippet into its `<head>`. The checkboxes only edit the snippet. Manage real permissions in FileBox. Only the entry document’s declaration takes effect.

### Runtime notes

- **Compatibility**　The examples target FileBox 1.0.55 or later. Native networking and video playback require `FileBox.request` and `FileBox.video.open` respectively. Regular browsers support only part of the examples. See the [developer guide](https://filebox.dogegg.cc/develop/).
- **External services**　The permission, request and session examples use the public `httpbin.org` service. Enter only test data. The lab requests internet access on demand and fetches jsDelivr package metadata and GitHub API data on startup. Video examples use public samples from Pexels, Apple and Unified Streaming. Some include audio. Availability may vary.
- **Startup prompt**　[Permission requests](examples/permissions/) declares `network`, `read_project_files` and `auto_save_to_folder` together. FileBox asks once for available permissions that still need approval. Allow only reading, load the adjacent sample.json and use the banner to grant other permissions. Save generates a separate text file. The example never uploads local files.
- **Permission checks**　[Native HTTP requests](examples/network/requests.html) and [Temporary session](examples/network/session.html) declare `network: true` in the entry document’s head. Without a saved grant, FileBox prompts before the first script runs. Cancel, edit the sample in Echo parameters, then grant access from the banner and check the text after reload. Buttons trigger the actual requests. The [multi-file lab](examples/lab/index.html) requests access on first use. FileBox blocks the remote Day.js script even with internet access. Compare the JSON request on the same host. Bundle script dependencies locally.
- **Queuing and compression**　Request queue sends six GET requests together. Up to four run at once. Tap Cancel during the test and inspect the individual statuses and timings. Select gzip or Brotli to check the decoded JSON. Timing and encoding may vary by network.
- **Backup and restore**　Save test text in Quick notes, then export JSON under Page Permissions → Page Storage. The backup is unencrypted. Restoring replaces all local storage for this entry and leaves permissions unchanged. Use only trusted test backups.
- **Temporary data**　The current document retains the last 32 `stream.url` registrations. Keep temporary references out of storage. Reopen the original entry to check that local storage persisted.
- **Expected failures**　Upload checks use synthetic data and the reserved `files.example` domain. Check the permission prompts. Even approved requests will fail. Keep the fixtures in `lab/data` unchanged. The offline tools intentionally trigger script errors, a 404 and quota checks when you choose those tests.

### Maintaining translations

English is the source language. Automatic mode follows FileBox or the browser, including on the first visit. A manual choice applies to the current entry. The examples embed their own translations, so switching language needs neither a network request nor folder access.

Edit [the Simplified Chinese catalog](locales/zh-Hans.json) and the corresponding English text in the example. Use `data-i18n` for a text element, `t()` for a translated string and `setMessage()` for results that need to update when the language changes. Preserve named placeholders. Update [the shared language script](scripts/i18n.js) only when changing language behavior.

From the repository root, run `node scripts/sync-locales.mjs` to refresh the embedded data and `node scripts/sync-locales.mjs --check` to verify the pages. These maintenance commands use Node.js 22 or later and no packages. The examples run directly without Node.js.

## 简体中文

这些示例可以直接在 iPhone 和 iPad 的文件罐头中打开，无需安装依赖或构建。第一次使用，建议先打开 [应用环境](examples/basics/environment.html)，查看当前版本支持的接口。

### 快速开始

1. [下载 ZIP](https://github.com/dogegg-cc/filebox-html-examples/archive/refs/heads/main.zip)，导入文件罐头并解压。
2. 打开 `examples`。基础功能、网络请求和视频播放都能单独导入一个 HTML 文件。测试权限申请时，保留整个 `permissions` 子目录并打开其中的 `index.html`。多文件实验室需保留整个 `lab` 子文件夹，从 `lab/index.html` 开始。入口位于空间根目录或只授权外部单个文件时，无法开启目录读取。
3. 按需允许联网、读取或保存。页面启动后更改联网或读取权限会重载页面并重新运行启动脚本。罐头不会自动重发之前的请求。请用按钮触发写操作，避免重复提交。

右上角可以切换简体中文和英文。默认跟随罐头的界面语言，在普通浏览器中跟随浏览器语言。中文环境使用简体中文，其他语言使用英文。手动选择会保存在当前入口的网页存储中。

### 示例目录

| 分类 | 示例 | 可以尝试的操作 |
| --- | --- | --- |
| 网页权限 | [权限申请](examples/permissions/index.html) | 分别测试联网、读取和自动保存，按需生成并复制权限声明 |
| 基础功能 | [应用环境](examples/basics/environment.html) | 读取 `FileBox.env`，监听语言和外观变化，检测可用接口 |
| 基础功能 | [随手记](examples/basics/notes.html) | 保存和读取草稿，测试 JSON 备份恢复、复制、粘贴和分享 |
| 基础功能 | [选择与保存](examples/basics/files.html) | 多选文件、保存清单、导出文本、分享原文件，测试 HTTPS 下载中断恢复 |
| 网络请求 | [原生网络请求](examples/network/requests.html) | 查看七种 HTTP 方法的参数与响应，测试并发排队、取消、超时、重定向及 gzip、Brotli 解压 |
| 网络请求 | [临时会话](examples/network/session.html) | 查看 `network: true` 预申请声明，对比有无临时 Cookie 引用的响应 |
| 网络请求 | [流式读取](examples/network/stream.html) | 用 `responseType: "stream"` 获取临时地址，再播放或保存 MP4 |
| 视频播放 | [网络点播](examples/video/vod.html) | 切换单集、连播和 HLS，尝试列表或网格选集、画质切换、倍速和续播 |
| 视频播放 | [直播与点播](examples/video/live.html) | 输入 HTTPS 直播源，测试混合播放列表，对比 M3U8 自动解析和手动配置画质 |
| 多文件实验室 | [入口](examples/lab/index.html) | 检查本地脚本、模块、图片、音视频分段读取和外部请求，导出 JSON 报告 |
| 多文件实验室 | [离线工具](examples/lab/tools.html) | 测试画布导出、同名下载、存储限额、对话框、异常源码定位和本地 404 诊断 |
| 多文件实验室 | [上传确认](examples/lab/upload.html) | 对比普通 JSON、5 MiB 边界、FormData 和 Base64 文件识别 |
| 多文件实验室 | [第二页](examples/lab/next.html) | 从实验室入口进入，测试前进、后退和查看源码 |

### 权限示例对照

| 入口文件 | 启动时申请 | 测试内容 |
| --- | --- | --- |
| [权限申请](examples/permissions/index.html) | `network`、`read_project_files`、`auto_save_to_folder` | 分别发起 GET 请求、读取配套 JSON、保存新文本文件。 |
| [选择与保存](examples/basics/files.html) | `auto_save_to_folder` | 选择文件不会开放目录读取。可取消预申请，保存时再手动选择位置。 |
| [上传确认](examples/lab/upload.html) | `network`、`read_project_files` | 单独打开此文件可一次申请两项权限，上传文件仍需单独确认。 |
| [网页实验室](examples/lab/index.html) | 无 | 对照首次加载资源时按需申请的行为。 |

展开「生成权限声明」，按需勾选字段，复制到自己页面的 `<head>` 中。勾选只修改代码示例，实际权限请在罐头内管理。只有作为入口打开的 HTML 声明才会生效。

### 运行说明

- **版本**　示例面向文件罐头 1.0.55 及以上版本。原生请求和播放器需要对应的 `FileBox.request` 和 `FileBox.video.open` 接口。普通浏览器只能验证部分功能。参阅[开发文档](https://filebox.dogegg.cc/zh/develop/)。
- **联网**　权限、请求和会话示例使用公开的 `httpbin.org`，请只填写测试数据。实验室入口按需申请联网，启动时读取 jsDelivr 包信息和 GitHub API 数据。视频示例使用 Pexels、Apple 和 Unified Streaming 的公开素材，部分测试流含声音。外部服务的可用性可能变化。
- **启动申请**　[权限示例](examples/permissions/) 同时声明 `network`、`read_project_files` 和 `auto_save_to_folder`。仅对缺少的可用权限询问一次。可先只允许读取，读取同目录的 sample.json，再从提示条补充授权。保存按钮生成独立的文本文件。示例不会上传本地文件。
- **权限对照**　[原生网络请求](examples/network/requests.html) 和[临时会话](examples/network/session.html) 在入口 head 中声明 `network: true`。未记住授权时，首个脚本执行前会询问。可先取消，在参数回显中修改测试文字，再从顶部提示条允许联网，检查重载后的文字。实际请求由按钮触发。[多文件实验室](examples/lab/index.html) 在启动请求时按需申请。罐头会拦截 Day.js 远程脚本，即使已允许联网。可用同一域名的 JSON 请求对照。JS 依赖请随项目本地提供。
- **并发与压缩**　「并发排队」一次发送 6 个 GET 请求，最多 4 个同时执行。可在请求中点击「取消」，查看各请求的状态与耗时。切换到 gzip 或 Brotli，检查返回的 JSON。实际耗时及编码可能受网络环境影响。
- **备份与恢复**　在「随手记」中保存测试文字后，通过「网页权限 → 网页存储」导出 JSON。备份为明文，恢复会替换本入口的全部网页存储，不影响授权。请只使用可信的测试备份。
- **临时数据**　`stream.url` 只在当前文档内有效，最多保留最近注册的 32 个。网页存储写入后可关闭再打开原入口验证持久化。请勿把临时引用保存到网页存储。
- **预期失败**　上传确认页只使用合成数据，目标 `files.example` 是保留的示例域名。请观察授权提示，允许后也不会上传成功。请保留 `lab/data` 下的测试文件原样。离线工具中的错误、404 和存储超限测试由按钮主动触发。

### 维护翻译

源码以英文为基础。首次打开默认跟随罐头或浏览器语言，手动选择仅对当前入口生效。每个页面都内置所需译文，切换语言无需联网或读取目录。

编辑[简体中文资源](locales/zh-Hans.json)及示例中对应的英文文案。静态文本使用 `data-i18n`，动态字符串使用 `t()`，需要跟随语言更新的操作结果使用 `setMessage()`。保留命名占位符。切换逻辑统一维护在[语言脚本](scripts/i18n.js)中。

在仓库根目录运行 `node scripts/sync-locales.mjs` 更新内嵌资源，再运行 `node scripts/sync-locales.mjs --check` 校验。维护脚本使用 Node.js 22 及以上版本，无需安装依赖。直接使用示例无需 Node.js。
