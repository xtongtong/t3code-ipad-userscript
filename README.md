# T3 Code iPad Focus 增强套件

适用于 iPad Focus 浏览器访问 [https://app.t3.codes/](https://app.t3.codes/) 的油猴脚本（UserScript），包含 `@downloadURL` 与 `@updateURL`，支持通过链接直接安装与后续一键更新。

## 一键安装 / 更新链接

- **脚本直链（GitHub Raw，首选，支持自动检查更新）**：
  `https://raw.githubusercontent.com/xtongtong/t3code-ipad-userscript/main/t3code-ipad-focus.user.js`
- **jsDelivr CDN 镜像（国内或无代理环境加载更快）**：
  `https://cdn.jsdelivr.net/gh/xtongtong/t3code-ipad-userscript@main/t3code-ipad-focus.user.js`
- **GitHub 仓库**：
  `https://github.com/xtongtong/t3code-ipad-userscript`

> 在 iPad Focus 浏览器安装时，建议先删除此前手动粘贴安装的旧版本脚本，再通过上方 `.user.js` 链接安装，后续即可在脚本详情页检查并一键更新。

## 主要功能（v2.2.5）

- **iPad 虚拟键盘下短语栏锁死不漂移（v2.2.5）**：修复 `iPadOS` 虚拟键盘弹出时视口位移导致 `position: fixed` 短语栏向上飘到聊天区上方的问题——改为直接将 `#t3-ipad-quick-phrases` 挂载至 `[data-slot="composer-host"]` 容器内部并使用相对 `position: absolute; bottom / left` 定位（触发极窄屏回退时同样用相对坐标贴合容器上方），同时阻止点击/触控事件向输入框冒泡；键盘开合、多行输入与侧栏开关均零漂移紧跟底栏工具行。

### 历史更新

- **快捷短语栏内嵌输入框底栏与层级修正（v2.2.4）**：不再停靠在外层透明遮罩 `data-chat-composer-overlay` 边缘导致遮挡对话末行并溢出边框，而是精准定位到真实输入卡片 `data-slot="composer-host"` 内部底栏 `data-chat-composer-footer` 中（紧贴左侧回形针附件按钮与右侧模型/发送控件之间的空白区，透明融底、零遮挡正文）；超窄屏时自动回退到紧贴输入卡片上方左沿对齐，并将悬浮层级降至 `z-index: 35`，避免盖住 T3 原生斜杠菜单与模型弹窗。

- **会话雷达项目名视觉放大与信息分层（v2.2.3）**：雷达列表中项目名称升级为 `15px` 粗体独立主行，同排搭配运行中/待处理/已完成状态彩色胶囊标签，第二行弱化展示会话标题作为副标题（无项目或 `No project` 会话自动回退为以会话标题为主行、副标题标注「无项目」）；同步优化顶部雷达提醒条与列表行距，一眼先辨别所属项目。

- **雷达/胶囊数量与侧栏对齐（v2.2.2）**：对齐 T3 Web 端侧栏徽标判定规则——未曾点开过的历史会话（`lastVisitedAt` 为空）不再计入未读「完成」；同时排除已归档（`settled`）、延后处理（`snoozedUntil`）、已删除（`deletedAt`）与子代理会话（`environment-delegated-under-parent`），并支持从 `runtime-*` chunk 与节点标签精准发现会话与代理原子。
- **控制面板防滚动回弹（v2.2.2）**：新增抽屉内容渲染指纹去重、触控/滚动保护锁（滑动期间延后后台推送重绘），并在重绘前后自动保留和恢复面板及列表的 `scrollTop`；配合 `-webkit-overflow-scrolling: touch`、`overscroll-behavior: contain` 与 `touch-action: pan-y`，解决 iPad 面板下滑自动弹回顶部的问题。
- **白屏异常紧急修复（v2.2.1）**：修复 `v2.2.0` 在部分设备扫描页面内置模块导出函数时误触发内部 Schema 校验导致页面白屏的问题（改为纯被动属性读取与精准区块匹配）。
- **三态灵动悬浮胶囊与四边吸附自动横竖排（v2.2.0 新增）**：深海玻璃态三态胶囊同时展示「待确认 / 运行中 / 已完成」计数（超出 `99` 显示 `99+`，归零自动降噪弱化）；支持二维自由拖拽、贴屏幕四边自动吸附并保存位置，贴左/右边自动切换竖排、贴上/下边自动切换横排；长按 `520ms` 快速切换 Focus 全屏，轻点打开 3 标签页控制台。
- **跨设备「设备额度」面板与 Magpie 额度支持（v2.2.0 新增）**：控制台新增「设备额度」标签页，自动发现所有已连设备上的原生 Provider 额度及 HTTP 额度源（兼容 Magpie 转换源的 Codex、WorkBuddy、CommandCode、Cursor、Antigravity 等账号）；支持「按设备 / 按 Agent」视图切换、剩余百分比色标、重置倒计时与进度条；点击「刷新」主动触发 `limitsOnly` 远端同步，并明确提示 `needsUsageAccess` 授权引导及额度源错误详情。
- **4 源大图预加载与灯箱 `blob:` 缓存复用（v2.2.0 新增）**：预加载器升级覆盖 `attachments`、`viewedImagePath`/`images`、Markdown + HTML `<img>` 及 `dynamic_tool` (`tool-output-image`) 四类图片来源；会话运行完成即自动触发当前与后台会话状态水合及图片预拉取；配合最多 40 张的 `blob:` 内存缓存池，点开手势图片灯箱优先复用本地 `blob:` 缓存零延迟秒开，同时在「原图」按钮保留原始链接跳转。
- **唤醒极速重连与假死断开**：拦截并追踪 `WebSocket` 连接，切回前台或恢复联网时自动清理卡死握手、跳过指数退避直接触发 `retryNow`，3 秒内无下行心跳则主动切断半开假死连接重拨；支持设置页「立即重连」与开关控制。
- **切会话后台持续拉流**：切换对话时保持后台任务流式同步与重连。
- **多会话雷达与顶部状态提醒**：实时追踪多个运行中的会话并在状态变化时提醒。
- **长按触发右键菜单**：针对 iPad 触控优化，长按会话/项目列表项即可唤起右键操作菜单（归档、重命名等）。
- **快捷短语工具栏**：常用指令快捷填入或发送，支持自定义配置与面板导入/导出。
- **手势图片灯箱**：对话图片点击放大预览、双击/双指缩放、滑动切换与下滑关闭。
- **一键回底与长代码折叠**：长对话快速回到底部，过长代码块支持折叠展开。
- **外接键盘快捷键**：支持 iPad 外接键盘常用快捷操作（`⌥F` 全屏、`⌥M` 面板、`⌥1~5` 切会话、`⌥↓` 回底）。
- **防息屏（Wake Lock）**：支持自动 / 常亮 / 关闭三档切换。
- **LitongTheme 极简浅色卡片**：浅色模式下按会话状态高亮区分侧栏卡片。
