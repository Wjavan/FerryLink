<p align="center">
   <img src="./icon.svg" width="128" height="128" alt="FerryLink">
</p>

<h1 align="center">FerryLink</h1>

<p align="center"><b>免费开源 · 多网盘支持 · 多种热门下载器 · 多种下载协议</b></p>

<p align="center">
   <a href="https://greasyfork.org/zh-CN/scripts/595544"><img alt="GreasyFork 安装量" src="https://img.shields.io/greasyfork/dt/595544?label=GreasyFork%20%E5%AE%89%E8%A3%85%E9%87%8F&style=flat&labelColor=black&color=670000&logo=greasyfork&logoColor=white"></a>
   <a href="https://scriptcat.org/script-show-page/8398"><img alt="ScriptCat 安装量" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fscriptcat.org%2Fapi%2Fv2%2Fscripts%2F8398&label=ScriptCat%20%E5%AE%89%E8%A3%85%E9%87%8F&query=%24.data.total_install&style=flat&labelColor=black&color=1296DB&logo=data%3Aimage%2Fpng%3Bbase64%2CiVBORw0KGgoAAAANSUhEUgAAACgAAAAoBAMAAAB%2B0KVeAAAAHlBMVEX%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8AAAD%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8AAAAAAABhdFnJAAAACHRSTlOfLk%2F9AATScQNq1IMAAAFkSURBVHjaddLBTpQxEMDx%2F8y3CXtgbRuDHE0g3nCBrGcggQeQN9k3kkfgDSRyJi56NSSwxkQTmRY4EFgoB77FdoXe5pfOTDut7PD%2FUpDg%2F8USPHQgm%2Fg4NWeAIneHLvmppZWRR%2FELK69bFZfWD3eFZql7H39dvUn%2BGnGp%2F5nfoNDAZOxSCC71D2ANlPQHmIydWeofAJ8cnbbt5MeI5rwNpkgzqA4%2FV19nCAq3Ne6DQq4xghZlH9cWKM9PibUSGkDJbq%2FEmxRRkDrXgyKz3T1KlmFpcz6i0nsVS8ynx76DnVXZdxg6e3UYorn3c1Tt3DiOzdL1YvSlXoJCqLMDKMJ2aR%2FwKNluStyzSLMsX7olLr7TrnL7vq75ff%2BleS4cbZ48TbQ5uTr6iOwAzI9b%2FLb5%2BO7iwS57AKyGADkq2czC278DGHy9CGYW23R8FE%2BO7cDb903BDEKOJWYTT7bZD%2FYkvPAZHgCzL3VZiVd1uAAAAABJRU5ErkJggg%3D%3D"></a>
   <a href="https://openuserjs.org/scripts/Wjavan/FerryLink"><img alt="OpenUserJS 安装量" src="https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fopenuserjs.org%2Fscripts%2FWjavan%2FFerryLink&search=Installs%3A%3C%2Fb%3E%20%28%5B0-9%5D%2B%29&replace=$1&label=OpenUserJS%20%E5%AE%89%E8%A3%85%E9%87%8F&style=flat&labelColor=black&color=2c3e50&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iNy41IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMyIvPjwvc3ZnPg%3D%3D"></a>
   <br/>
   <a href="https://www.tampermonkey.net/"><img alt="Tampermonkey" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmicrosoftedge.microsoft.com%2Faddons%2Fgetproductdetailsbycrxid%2Fiikmkjmpaadaobahmlepeloendndfphd&label=Tampermonkey&query=%24.version&style=flat&labelColor=black&color=00485B&logo=tampermonkey&logoColor=white&prefix=v"></a>
   <a href="https://docs.scriptcat.org/"><img alt="ScriptCat" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmicrosoftedge.microsoft.com%2Faddons%2Fgetproductdetailsbycrxid%2Fliilgpjgabokdklappibcjfablkpcekh&label=ScriptCat&query=%24.version&style=flat&labelColor=black&color=1296DB&logo=data%3Aimage%2Fpng%3Bbase64%2CiVBORw0KGgoAAAANSUhEUgAAACgAAAAoBAMAAAB%2B0KVeAAAAHlBMVEX%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8AAAD%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8AAAAAAABhdFnJAAAACHRSTlOfLk%2F9AATScQNq1IMAAAFkSURBVHjaddLBTpQxEMDx%2F8y3CXtgbRuDHE0g3nCBrGcggQeQN9k3kkfgDSRyJi56NSSwxkQTmRY4EFgoB77FdoXe5pfOTDut7PD%2FUpDg%2F8USPHQgm%2Fg4NWeAIneHLvmppZWRR%2FELK69bFZfWD3eFZql7H39dvUn%2BGnGp%2F5nfoNDAZOxSCC71D2ANlPQHmIydWeofAJ8cnbbt5MeI5rwNpkgzqA4%2FV19nCAq3Ne6DQq4xghZlH9cWKM9PibUSGkDJbq%2FEmxRRkDrXgyKz3T1KlmFpcz6i0nsVS8ynx76DnVXZdxg6e3UYorn3c1Tt3DiOzdL1YvSlXoJCqLMDKMJ2aR%2FwKNluStyzSLMsX7olLr7TrnL7vq75ff%2BleS4cbZ48TbQ5uTr6iOwAzI9b%2FLb5%2BO7iwS57AKyGADkq2czC278DGHy9CGYW23R8FE%2BO7cDb903BDEKOJWYTT7bZD%2FYkvPAZHgCzL3VZiVd1uAAAAABJRU5ErkJggg%3D%3D&prefix=v"></a>
   <br/>
   <a href="https://www.google.cn/chrome/"><img alt="Chrome" src="https://img.shields.io/badge/Google%20Chrome-120%2B-FBBC05?style=flat&logo=googlechrome&logoColor=white&labelColor=black"></a>
   <a href="https://explore.microsoft.com/zh-cn/edge/download"><img alt="Edge" src="https://img.shields.io/badge/Microsoft%20Edge-120%2B-0078D7?style=flat&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0xMiAyQzcuOCAyIDQuMyA0LjYgMy4xIDguNCA1LjQgNi41IDguMSA1LjUgMTEgNS41YzQuNCAwIDggMi45IDggNyAwIDEuOC0uNyAzLjUtMS45IDQuOCAyLjctMS42IDQuNC00LjUgNC40LTcuOEMyMS41IDUuNyAxNy4zIDIgMTIgMnpNMyAxMi41YzAgNC43IDMuOSA4LjUgOSA4LjUgMi4yIDAgNC4yLS44IDUuOC0yLjEtMS45LjYtMy45LjQtNS42LS42LTIuNi0xLjUtMy45LTQuMi0zLjYtNyAxLjUgMS4yIDIuNSAzIDIuNSA1LjEtLjctLjktMS4xLTItMS4xLTMuMnYtLjd6Ii8%2BPC9zdmc%2B&labelColor=black"></a>
   <a href="https://www.mozilla.org/zh-CN/firefox/new/"><img alt="Firefox" src="https://img.shields.io/badge/Mozilla%20Firefox-154%2B-FF7139?style=flat&logo=firefox&logoColor=white&labelColor=black"></a>
   <br/>
   <img alt="支持平台" src="https://img.shields.io/badge/%E6%94%AF%E6%8C%81%E5%B9%B3%E5%8F%B0-Windows_%7C_Mac_%7C_Linux-blueviolet?style=flat&logo=linux&logoColor=white&labelColor=black">
   <img alt="许可证" src="https://img.shields.io/github/license/Wjavan/FerryLink?label=%E8%AE%B8%E5%8F%AF%E8%AF%81&style=flat&labelColor=black&color=grey&logo=gnu&logoColor=white">
</p>

---

**👉 一个免费开源的网盘下载助手 👈**

【FerryLink】是一款免费开源 **获取网盘文件真实下载地址** 的油猴脚本，支持 Windows、Mac、Linux，内置 **多种热门下载器与下载协议**：既可一键将直链推送至 IDM、XDM、Aria2、MDM、Motrix、BitComet，亦可复制 cURL、aria2c 命令至终端执行。

> ⚠️ **建议配合网盘超级会员使用** — 本助手仅解析下载链接，不突破网盘限速

---

## 💡 功能特性

| 特性 | 说明 |
|------|------|
| 🎯 **多网盘支持** | 百度网盘、阿里云盘、天翼云盘、迅雷云盘、夸克网盘、移动云盘、城通网盘、光鸭云盘 |
| 🧩 **统一下载面板** | 先选下载器、再选协议，任意组合；文件数量较多时弹窗亦不会被撑大 |
| ⚡ **推送型协议** | IDM / XDM 本地 HTTP API、Aria2 / MDM / Motrix JSON-RPC、BitComet 远程下载 |
| 🔗 **多链下载** | 多路并发分段取回再合并，单连接被限速时能叠加带宽 |
| 🔀 **转码链路** | 迅雷云盘可用：视频文件另有一条服务器链路，与原始直链并存，需要时可换用 |
| 🧾 **复制型协议** | cURL、aria2c 命令、BC |
| 📦 **批量获取** | 一次勾选多个文件，集中取链、批量推送 |
| 🎨 **外观自定义** | 7 种主题颜色 + 深色模式（浅色 / 深色） |
| ⚙️ **配置管理** | 统一管理下载器连接参数，并提供连接测试与默认值恢复功能 |

---

## 🔧 下载器适配

| 下载器 | 可选协议 | 说明 |
|--------|----------|------|
| **浏览器** | HTTP 直链 / 多链下载 / 转码 | 直链交给浏览器原生下载，百度超过 50MB 的文件无法直接下载。多链下载与转码仅迅雷云盘可用：前者由脚本并发分段取回后存盘，后者改用服务器另给的视频链路 |
| **IDM** | 本地 HTTP API | 推送到 IDM 本机接口 `127.0.0.1:1001`，需 IDM 已启动、且浏览器扩展已注册 client |
| **XDM** | 本地 HTTP API | 推送至 XDM 本机接口 `127.0.0.1:8597`；无需浏览器扩展，未运行时自动调起 |
| **Aria2** | Aria2c / JSON-RPC | JSON-RPC 远程添加任务；Aria2c 复制命令行 |
| **MDM** | JSON-RPC | 通过 JSON-RPC 推送任务，无需 MDM 浏览器插件；默认 RPC 端口 `6800` |
| **Motrix** | Aria2c / JSON-RPC | JSON-RPC 远程添加任务；Motrix 默认 RPC 端口 `16800` |
| **BitComet** | BC / BC-RPC | BC-RPC 需要 BitComet 开启「远程下载」；未开启时自动改用 BC 调起本机客户端 |
| **XDown** | HTTP 直链 | 复制直链后粘贴至 XDown 新建任务即可 |
| **终端** | cURL / Aria2c | 复制命令到 CMD / PowerShell / Linux / MacOS 终端执行 |

---

## 📋 支持平台

| 网盘 | 访问地址 |
|------|----------|
| 百度网盘 | `pan.baidu.com` / `yun.baidu.com` |
| 阿里云盘 | `aliyundrive.com` / `alipan.com` |
| 天翼云盘 | `cloud.189.cn` |
| 迅雷云盘 | `pan.xunlei.com` |
| 夸克网盘 | `pan.quark.cn` |
| 移动云盘 | `yun.139.com` / `caiyun.139.com` |
| 城通网盘 | `ctfile.com` / `ctfile.net` / `ctfile.cn` |
| 光鸭云盘 | `guangyapan.com` |

---

## 📥 安装方法

### 1. 安装脚本管理器

| 浏览器 | [篡改猴 Tampermonkey](https://www.tampermonkey.net/) | [脚本猫 ScriptCat](https://docs.scriptcat.org/) |
| :--- | :--- | :--- |
| Chrome | [Chrome 应用商店](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) | [Chrome 应用商店](https://chromewebstore.google.com/detail/scriptcat/ndcooeababalnlpkfedmmbbbgkljhpjf) |
| Edge | [Edge 扩展](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) | [Edge 扩展](https://microsoftedge.microsoft.com/addons/detail/scriptcat/liilgpjgabokdklappibcjfablkpcekh) |
| Firefox | [附加组件](https://addons.mozilla.org/firefox/addon/tampermonkey/) | [附加组件](https://addons.mozilla.org/zh-CN/firefox/addon/scriptcat/) |

### 2. 安装脚本

**方法一：直接安装（推荐）**

1. 打开 [网盘直链下载助手.user.js](https://raw.githubusercontent.com/Wjavan/FerryLink/main/网盘直链下载助手.user.js)
2. Tampermonkey 会提示安装，点击 **安装** 即可

**方法二：从 GreasyFork 安装**

1. 访问 [GreasyFork 页面](https://greasyfork.org/zh-CN/scripts/595544-%E7%BD%91%E7%9B%98%E7%9B%B4%E9%93%BE%E4%B8%8B%E8%BD%BD%E5%8A%A9%E6%89%8B)
2. 点击 **安装**

**方法三：从 ScriptCat 安装**

1. 访问 [ScriptCat 页面](https://scriptcat.org/zh-CN/script-show-page/8398)
2. 点击 **安装**

**方法四：从 OpenUserJS 安装**

1. 访问 [OpenUserJS 页面](https://openuserjs.org/scripts/Wjavan/FerryLink)
2. 点击 **Install**

**方法五：国内镜像安装（GitHub 访问慢时用）**

1. 打开 [网盘直链下载助手.user.js（jsDelivr 镜像）](https://cdn.jsdelivr.net/gh/Wjavan/FerryLink@main/%E7%BD%91%E7%9B%98%E7%9B%B4%E9%93%BE%E4%B8%8B%E8%BD%BD%E5%8A%A9%E6%89%8B.user.js)
2. Tampermonkey 会提示安装，点击 **安装** 即可
> 注意：镜像可能存在缓存延迟，更新不及时时请使用方法一

---

## 📖 使用说明

1. **登录网盘** — 打开对应网盘的网页版并登录账号
2. **勾选文件** — 在网盘页面勾选要下载的文件（可多选）
3. **点击按钮** — 点击页面上出现的 **「下载助手」** 按钮，弹出下载面板
4. **选下载器 → 选协议** — 面板中先点下载器（IDM / Aria2 / MDM / BitComet …），再点其支持的协议
5. **点主按钮** — 按钮文字随协议变化：**开始下载** / **推送下载任务** / **复制命令**

> 💡 面板右下角的 **「助手设置」**（同油猴菜单中的「设置」）用于配置 Aria、BitComet、IDM、终端类型、主题颜色和深色模式。

---

## ⚙️ 配置说明

入口：**油猴菜单 → 设置**，或下载面板右下角的 **「助手设置」**。两个配置子页底部都有「恢复默认」和「测试连接」。

### Aria 配置（Aria2 / MDM / Motrix）

| 配置项 | 默认值 | 说明 |
|--------|--------|------|
| RPC 主机 | `http://localhost` | 默认仅限本机或内网；启用后可填写公网 HTTP(S) 地址。 |
| RPC 端口 | `16800` | Aria2 与 MDM 默认 `6800`，Motrix 默认 `16800` |
| RPC 路径 | `/jsonrpc` | 默认路径，一般无需修改 |
| RPC 密钥 | （空） | 未设置密钥时留空 |
| 保存路径 | （空） | 留空则使用 aria2 的默认下载目录 |
| 允许远程访问 | 关闭 | 启用后允许连接公网下载器；端口和路径仍分别填写 |

### BitComet 配置

| 配置项 | 默认值 | 说明 |
|--------|--------|------|
| 服务器地址 | `http://localhost` | 默认仅限本机或内网；启用后可填写公网 HTTP(S) 地址。 |
| 端口 | `8080` | 网页远程访问的端口 |
| 接口路径 | `/panel/task_add_httpftp_result` | 默认路径，一般无需修改 |
| 账号 / 密码 | （空） | 未启用访问控制时留空 |
| 保存路径 | （空） | 留空则使用 BitComet 默认目录 |

> 公网连接请配置访问凭证并优先使用 **HTTPS**；**HTTP 会明文传输凭证及部分网盘 Cookie**。BitComet 还需启用「选项 → 网络连接 → 远程下载 → 通过网页远程访问」并填写对应端口。

### 其他

| 配置项 | 默认值 | 说明 |
|--------|--------|------|
| IDM 客户端 ID | `1` | IDM 配置多个客户端时用于指定编号 |
| 终端类型 | 系统自动检测 | 另有 Windows PowerShell / Linux 终端 / Linux Shell / MacOS 终端 |
| 主题颜色 | `#09AAFF` | 7 种预设颜色 |
| 深色模式 | 浅色 | 浅色 / 深色 |

---

## 📝 注意事项

- ⏰ 各网盘下载直链均**有时效性**，过期后请重新获取
- 🐢 部分网盘对直链下载**有限速**，属官方限制，脚本无法突破
- 📄 百度分享页一次最多取 20 个文件；体积过大的文件百度不下发直链，将提示先保存至网盘
- 🔀 迅雷的**转码**是服务器另给的一条视频链路，直链不可用或过慢时可改用此链路
- 🔒 脚本只在你本机取链和推送，**不存储、不上传任何用户数据**
- 🌐 启用远程下载器后，任务请求会发送至你配置的下载器地址
- 🔌 推送无响应时，Aria2 / MDM / Motrix 需确认已启动且 JSON-RPC 已开启；IDM 需确认浏览器扩展已启用；BitComet 与 XDM 无需手动处理

---

## 🔗 相关链接

| 链接 | 地址 |
|------|------|
| 📦 GreasyFork 安装页 | [greasyfork.org/zh-CN/scripts/595544](https://greasyfork.org/zh-CN/scripts/595544) |
| 🐱 ScriptCat 安装页 | [scriptcat.org/zh-CN/script-show-page/8398](https://scriptcat.org/zh-CN/script-show-page/8398) |
| 🔵 OpenUserJS 安装页 | [openuserjs.org/scripts/Wjavan/FerryLink](https://openuserjs.org/scripts/Wjavan/FerryLink) |
| 🌐 项目主页 | [github.com/Wjavan/FerryLink](https://github.com/Wjavan/FerryLink) |
| 📜 更新日志 | [github.com/Wjavan/FerryLink/releases](https://github.com/Wjavan/FerryLink/releases) |
| 💡 提交 Issue | [github.com/Wjavan/FerryLink/issues](https://github.com/Wjavan/FerryLink/issues) |

---

## 🙏 致谢

本脚本基于 [油小猴](https://www.youxiaohou.com/) 的「网盘直链下载助手」二次修改，在原版基础上进行了功能增强与优化。感谢原作者的优秀作品。

---

## 📄 许可

本脚本基于 **GPL-3.0-or-later** 许可发布，详见 [LICENSE](LICENSE)。

---

## 🌟 Star History

<p align="center">
  <a href="https://star-history.com/#Wjavan/FerryLink&Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Wjavan/FerryLink&type=Date&theme=dark">
      <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=Wjavan/FerryLink&type=Date&theme=light">
      <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=Wjavan/FerryLink&type=Date">
    </picture>
  </a>
</p>

---

**如果这个项目对你有帮助，欢迎 Star ⭐ 支持！**
