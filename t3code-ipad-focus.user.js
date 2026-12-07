// ==UserScript==
// @name T3 Code iPad Focus 增强套件
// @name:zh-CN T3 Code iPad Focus 增强套件
// @namespace https://app.t3.codes/
// @version 2.2.6
// @author T3 Code iPad
// @homepageURL https://github.com/xtongtong/t3code-ipad-userscript
// @downloadURL https://raw.githubusercontent.com/xtongtong/t3code-ipad-userscript/main/t3code-ipad-focus.user.js
// @updateURL https://raw.githubusercontent.com/xtongtong/t3code-ipad-userscript/main/t3code-ipad-focus.user.js
// @description iPad Focus 浏览器增强：三态灵动悬浮胶囊（四边吸附自动横竖排）、跨设备 Agent/Magpie 额度面板、4 源大图预加载与灯箱缓存复用、唤醒极速重连与假死断开、多会话雷达、快捷短语栏、长代码折叠、键盘快捷键与LitongTheme浅色卡片
// @match https://app.t3.codes/*
// @run-at document-idle
// @grant GM.setFullscreen
// @grant GM.getFullscreenStatus
// @grant GM_getValue
// @grant GM_setValue
// @grant unsafeWindow
// ==/UserScript==
(function(){'use strict';var $c=(typeof unsafeWindow!=='undefined'&&unsafeWindow)?unsafeWindow:window;if($c.__t3IpadFocusSuiteInstalled){return;}
$c.__t3IpadFocusSuiteInstalled=true;if($c!==window){window.__t3IpadFocusSuiteInstalled=true;}
var doc=typeof document!=='undefined'?document:(($c&&$c.document)||null);function _cQ(v){return typeof v==='function';}
function _a2(t,ev,fn,o){if(t&&_cQ(t.addEventListener))t.addEventListener(ev,fn,o);}
function ga(el,k){return(el&&_cQ(el.getAttribute))?el.getAttribute(k):null;}
function pd(e){if(e&&_cQ(e.preventDefault))e.preventDefault();}
function _gv(id,css,en){var p=doc&&(doc.head||doc.documentElement);if(!p)return;var ex=doc.getElementById(id);if(!en){if(ex&&ex.parentNode)ex.parentNode.removeChild(ex);return;}
if(!ex){ex=doc.createElement('style');ex.id=id;ex.textContent=css;p.appendChild(ex);}
else if(ex.textContent!==css)ex.textContent=css;}
var _bK='t3_ipad_focus_suite_v1';var _6='t3-ipad-litong-css';var _aZ='t3-ipad-longpress-css';var _bd='t3-ipad-codefold-css';var _f1='t3-ipad-ui-css';var _fa=460;var _de=10;
var _f2=520;var _ee=
'/* ==========================================================================\n   LitongTheme Custom CSS for app.t3.codes\n   极简浅色卡片风格（仅对浅色模式生效，避免深色模式刺眼）\n   - 项目分组：柔和中性标题条 + 清晰组间距\n  '+
' - 普通空闲（显示时间）：整体柔和灰化降噪（灰底 + 灰字 + 灰图标）\n   - 运行中 / 工作中（◌ 工作中）：柔和天蓝卡片（贴合原生蓝色运行图标）\n   - 等待中（◌ 等待中，如等待子代理/后台任务）：柔和薰衣草紫卡片（与蓝色工作中、绿色完成、琥珀色待输入清晰区分）\n   - 完成（✓ 完成，刚跑完未读）：柔和薄荷绿卡片（贴合原生绿色勾选图标）\n'+
'   - 待输入 / 待审批（? 待输入）：柔和暖琥珀卡片（冷色侧栏唯一暖色，一眼锁定）\n   - 出错 / 失败：柔和浅红卡片\n   - 当前选中：恢复高亮 + 同色系 2px 实线聚焦环 + 3px 柔光晕（无裁切、无白缝、不抖动）\n   =========================================================='+
'================ */\n\n/* 1. 底部输入栏与侧边栏底色 */\n:root:not(.dark) {\n  --app-theme-surface-raised: #ffffff;\n  --app-theme-sidebar: #f4f5f7;\n}\n\nhtml:not(.dark) [data-slot="sidebar-inner"] {'+
'\n  background: #f4f5f7 !important;\n}\n\nhtml:not(.dark) [data-chat-composer-overlay="true"] {\n  background: linear-gradient(to bottom, transparent, var(--app-theme-canvas) 24px) !imp'+
'ortant;\n}\n\n/* 2. 次要文案颜色（时间、路径摘要、已收尾默认标题等） */\n:root:not(.dark),\nhtml:not(.dark) [data-app-sidebar] {\n  --contrast-secondary-label: #9ca3af;\n}\n\n/* 3. 侧边栏项目文件夹标题行：拉开组间距 + 清晰中性灰条（与灰化空闲'+
'卡区分层次） */\nhtml:not(.dark) [data-testid="sidebar-project-folder"] {\n  margin-top: 14px !important;\n  margin-bottom: 4px !important;\n  background: #dfe2e8 !important;\n  border-radius'+
': 7px !important;\n}\n\nhtml:not(.dark) [data-testid="sidebar-pinned-divider"] + [data-testid="sidebar-project-folder"] {\n  margin-top: 2px !important;\n}\n\nhtml:not(.dark) [data-testid'+
'="sidebar-project-folder"] > button[data-sidebar-row] {\n  border-radius: 7px !important;\n}\n\nhtml:not(.dark) [data-testid="sidebar-project-folder"] > button[data-sidebar-row]:hover '+
'{\n  background: #d5d9e2 !important;\n}\n\n/* 4. 会话卡片基础排版：修正默认 36px 左空白，改为层级缩进 + 对称内边距 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] {\n  margin-top: 5px !important;\n}\n\nht'+
'ml:not(.dark) [data-slot="sidebar"] [data-thread-item]:has(> [data-testid="sidebar-row-folder"]) {\n  margin-left: 10px !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-th'+
'read-item] > [data-testid="sidebar-row-folder"] {\n  padding: 7px 10px !important;\n  border-radius: 7px !important;\n}\n\n/* 4a. 普通空闲会话（显示时间）：整体柔和灰化降噪（灰底 + 灰标题 + 去饱和图标） */\nhtml:not(.da'+
'rk) [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"] {\n  background: #eceef1 !important;\n  border: 1px solid #dcdfe5 !important;\n  box-shadow: none !im'+
'portant;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"] .text-sm {\n  color: #71717a !important;\n}\n\nhtml:not(.dark) [data-slot="sid'+
'ebar"] [data-thread-item] > [data-testid="sidebar-row-folder"] > div:last-child svg {\n  filter: grayscale(1) !important;\n  opacity: 0.6 !important;\n}\n\nhtml:not(.dark) [data-slot="s'+
'idebar"] [data-thread-item] > [data-testid="sidebar-row-folder"]:hover {\n  background: #f5f6f8 !important;\n  border-color: #cfd4dc !important;\n}\n\nhtml:not(.dark) [data-slot="sideba'+
'r"] [data-thread-item] > [data-testid="sidebar-row-folder"]:hover .text-sm {\n  color: #3f3f46 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid'+
'="sidebar-row-folder"]:hover > div:last-child svg {\n  opacity: 0.85 !important;\n}\n\n/* 4b. 已收尾会话：更低调的浅灰实线卡 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid'+
'="sidebar-row-slim"] {\n  background: #eef0f3 !important;\n  border: 1px solid #e2e5ea !important;\n  border-radius: 7px !important;\n  box-shadow: none !important;\n}\n\nhtml:not(.dark) '+
'[data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-slim"]:hover {\n  background: #f7f8fa !important;\n  border-color: #d5d9e2 !important;\n}\n\n/* 4c. 运行中 / 工作中会话（◌ 运行'+
'中 / 工作中）：柔和天蓝卡片 + 恢复深色标题与彩色图标 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*'+
'=", 工作中,"],\n  [aria-label$=", 工作中"],\n  [aria-label*=", Running,"],\n  [aria-label$=", Running"],\n  [aria-label*=", Working,"],\n  [aria-label$=", Working"],\n  :has(.tabular-nums .tex'+
't-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) {\n  opacity: 1 !important;\n  background: #edf5ff !important;\n  border: 1px solid #b8d4fb !important;\n  box-shadow:'+
' none !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*=", 工作中,"],\n'+
'  [aria-label$=", 工作中"],\n  [aria-label*=", Running,"],\n  [aria-label$=", Running"],\n  [aria-label*=", Working,"],\n  [aria-label$=", Working"],\n  :has(.tabular-nums .text-info-foreg'+
'round),\n  :has(.tabular-nums .lucide-circle-dashed)\n):hover {\n  background: #e1eeff !important;\n  border-color: #93bbf8 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-t'+
'hread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*=", 工作中,"],\n  [aria-label$=", 工作中"],\n  [aria-label*=", Running,"],\n  [aria-lab'+
'el$=", Running"],\n  [aria-label*=", Working,"],\n  [aria-label$=", Working"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) .text-sm,\nht'+
'ml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*=", 工作中,"],\n  [aria-label$=", 工作中"]'+
',\n  [aria-label*=", Running,"],\n  [aria-label$=", Running"],\n  [aria-label*=", Working,"],\n  [aria-label$=", Working"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular'+
'-nums .lucide-circle-dashed)\n):hover .text-sm {\n  color: #1e293b !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", '+
'运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*=", 工作中,"],\n  [aria-label$=", 工作中"],\n  [aria-label*=", Running,"],\n  [aria-label$=", Running"],\n  [aria-label*=", Working,"],\n  [aria'+
'-label$=", Working"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.85 !'+
'important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row] .tabular-nums .text-info-foreground {\n  background: transparent !important;\n  padding: 0'+
' !important;\n  color: #1d4ed8 !important;\n  font-weight: 500 !important;\n}\n\n/* 4c2. 等待中会话（◌ 等待中）：柔和薰衣草紫卡片 + 紫罗兰状态文字与图标 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] >'+
' [data-sidebar-row]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed'+
')\n) {\n  opacity: 1 !important;\n  background: #f4f0ff !important;\n  border: 1px solid #c4b5fd !important;\n  box-shadow: none !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [da'+
'ta-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-'+
'circle-dot-dashed)\n):hover {\n  background: #ebe4ff !important;\n  border-color: #a78bfa !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:'+
'is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n) .text-sm,\nhtml:n'+
'ot(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiti'+
'ng"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n):hover .text-sm {\n  color: #3b0764 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-ro'+
'w]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n) > div:last-ch'+
'ild svg {\n  filter: none !important;\n  opacity: 0.85 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 等待中,"],\n  [a'+
'ria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n) .tabular-nums :is(.text-muted-foreground, .text-si'+
'debar-muted-foreground) {\n  background: transparent !important;\n  padding: 0 !important;\n  color: #6d28d9 !important;\n  font-weight: 500 !important;\n}\n\n/* 4d. 完成会话（✓ 完成，刚跑完未读）：柔和薄荷'+
'绿卡片 + 恢复深色标题与彩色图标 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Complete'+
'd,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .luc'+
'ide-check-circle-2))\n) {\n  opacity: 1 !important;\n  background: #e9f9ef !important;\n  border: 1px solid #a8e0bd !important;\n  box-shadow: none !important;\n}\n\nhtml:not(.dark) [data-'+
'slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.ta'+
'bular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n):hover {\n  background'+
': #dcf5e6 !important;\n  border-color: #82d1a1 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-labe'+
'l*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .'+
'text-success, .lucide-circle-check, .lucide-check-circle-2))\n) .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n'+
'  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-'+
'green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n):hover .text-sm {\n  color: #14532d !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item]'+
' > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreg'+
'round, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n) > div:last-child svg {\n  filter: none !important;\n  op'+
'acity: 0.85 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row] .tabular-nums :is(\n  .text-success-foreground,\n  .text-emerald-600,\n  .text'+
'-emerald-700,\n  .text-green-600,\n  .text-success\n) {\n  color: #15803d !important;\n  font-weight: 600 !important;\n}\n\n/* 4e. 待输入 / 待审批会话（? 待输入）：柔和暖琥珀卡片 + 恢复深色标题与彩色图标 */\nhtml:not(.dar'+
'k) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],'+
'\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))'+
'\n) {\n  opacity: 1 !important;\n  background: #fff5dc !important;\n  border: 1px solid #f0be5e !important;\n  box-shadow: none !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [dat'+
'a-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending ap'+
'proval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n):hover {\n  background: #ffe'+
'bc0 !important;\n  border-color: #e5a535 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=",'+
' 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purpl'+
'e-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=",'+
' 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .te'+
'xt-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n):hover .text-sm {\n  color: #451a03 !important;\n}\n\nhtml:not(.dark) [data-slot="sideba'+
'r"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pe'+
'nding approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) > div:last-child s'+
'vg {\n  filter: none !important;\n  opacity: 0.85 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row] .tabular-nums :is(\n  .text-indigo-600,\n'+
'  .text-violet-600,\n  .text-purple-600,\n  .text-warning-foreground,\n  .text-amber-600,\n  .text-orange-600\n) {\n  color: #b45309 !important;\n  font-weight: 600 !important;\n}\n\n/* 4f. '+
'出错 / 失败会话：柔和浅红卡片 + 恢复深色标题与彩色图标 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*'+
'=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n) {\n  o'+
'pacity: 1 !important;\n  background: #fef2f2 !important;\n  border: 1px solid #f5b8b8 !important;\n  box-shadow: none !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread'+
'-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-fore'+
'ground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n):hover {\n  background: #fee2e2 !important;\n  border-color: #ef9a9a !important;\n}\n\nhtml:not'+
'(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],'+
'\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n) .text-sm,\nhtml:not(.dark) [data-slot="sidebar"]'+
' [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.te'+
'xt-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n):hover .text-sm {\n  color: #450a0a !important;\n}\n\nhtml:not(.dark) [data-slot='+
'"sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nu'+
'ms :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.85 '+
'!important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row] .tabular-nums :is(\n  .text-error-foreground,\n  .text-destructive,\n  .text-destructive-f'+
'oreground,\n  .text-red-600,\n  .text-rose-600\n) {\n  color: #b91c1c !important;\n  font-weight: 600 !important;\n}\n\n/* 4g. 当前选中会话：\n   - 取消选中项 li 默认 content-visibility:auto 造成的画布裁切\n   -'+
' 单层 2px 实线同色系边框 + padding 1px 补偿 + 恢复高亮标题与彩色图标 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item]:has(> [data-sidebar-row][aria-current="page"]) {\n  content-visibility: vi'+
'sible !important;\n  contain: none !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"][aria-current="page"] {\n  padding: 6px'+
' 9px !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-slim"][aria-current="page"] {\n  padding-inline: 9px !important;\n}\n\nhtml:not'+
'(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"] .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][a'+
'ria-current="page"]:hover .text-sm {\n  font-weight: 600 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"] > div:last'+
'-child svg,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:hover > div:last-child svg {\n  filter: none !important;\n  opacity: 0.'+
'9 !important;\n}\n\n/* 选中 + 普通空闲：纯白提亮 + 柔蓝聚焦环 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"],\nhtml:not(.dark) [data-slot="sideba'+
'r"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:hover {\n  opacity: 1 !important;\n  background: #ffffff !important;\n  border: 2px solid #3b82f6 !important;\n  box-sh'+
'adow: 0 0 0 3px rgba(59, 130, 246, 0.14) !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"] .text-sm,\nhtml:not(.dark)'+
' [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:hover .text-sm {\n  color: #0f172a !important;\n}\n\n/* 选中 + 运行中 / 工作中：略深天蓝 + 蓝聚焦环 */\nhtml:not(.dark'+
') [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*=", 工作中,"],\n  [aria-label$'+
'=", 工作中"],\n  [aria-label*=", Running,"],\n  [aria-label$=", Running"],\n  [aria-label*=", Working,"],\n  [aria-label$=", Working"],\n  :has(.tabular-nums .text-info-foreground),\n  :has'+
'(.tabular-nums .lucide-circle-dashed)\n),\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 运行中,"],\n  [aria-la'+
'bel$=", 运行中"],\n  [aria-label*=", 工作中,"],\n  [aria-label$=", 工作中"],\n  [aria-label*=", Running,"],\n  [aria-label$=", Running"],\n  [aria-label*=", Working,"],\n  [aria-label$=", Working'+
'"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n):hover {\n  background: #dfeeff !important;\n  border: 2px solid #2563eb !important;\n  b'+
'ox-shadow: 0 0 0 3px rgba(37, 99, 235, 0.16) !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=",'+
' 运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*=", 工作中,"],\n  [aria-label$=", 工作中"],\n  [aria-label*=", Running,"],\n  [aria-label$=", Running"],\n  [aria-label*=", Working,"],\n  [ari'+
'a-label$=", Working"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item]'+
' > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*=", 工作中,"],\n  [aria-label$=", 工作中"],\n  [aria-label*=", Running,"],\n '+
' [aria-label$=", Running"],\n  [aria-label*=", Working,"],\n  [aria-label$=", Working"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n):ho'+
'ver .text-sm {\n  color: #172554 !important;\n}\n\n/* 选中 + 等待中：略深薰衣草紫 + 紫罗兰聚焦环 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is('+
'\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n),\nhtml:not(.dark) [d'+
'ata-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$'+
'=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n):hover {\n  background: #ebe4ff !important;\n  border: 2px solid #7c3aed !important;\n  box-shadow: 0 0 0 3px rgba(124,'+
' 58, 237, 0.16) !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待'+
'中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n) .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item]'+
' > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .l'+
'ucide-circle-dot-dashed)\n):hover .text-sm {\n  color: #2e1065 !important;\n}\n\n/* 选中 + 完成：略深薄荷绿 + 翠绿聚焦环 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row'+
'][aria-current="page"]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-fore'+
'ground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n),\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-i'+
'tem] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-num'+
's :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n):hover {\n  background: #dcf5e6'+
' !important;\n  border: 2px solid #16a34a !important;\n  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.16) !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data'+
'-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-'+
'success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n) .text-sm,\nhtml:not(.dark) [data-slot="sid'+
'ebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"]'+
',\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n):hover .t'+
'ext-sm {\n  color: #052e16 !important;\n}\n\n/* 选中 + 待输入 / 待审批：略深暖琥珀 + 琥珀聚焦环 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n '+
' [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text'+
'-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n),\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-s'+
'idebar-row][aria-current="page"]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending appro'+
'val,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n):hover {\n  background: #ffebc0'+
' !important;\n  border: 2px solid #d97706 !important;\n  box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.16) !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data'+
'-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending app'+
'roval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) .text-sm,\nhtml:not(.dark) ['+
'data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*="'+
', Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .'+
'text-orange-600))\n):hover .text-sm {\n  color: #451a03 !important;\n}\n\n/* 选中 + 出错：浅红 + 红聚焦环 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-curr'+
'ent="page"]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-de'+
'structive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n),\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n '+
' [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-'+
'destructive-foreground, .text-red-600, .text-rose-600))\n):hover {\n  background: #fee2e2 !important;\n  border: 2px solid #dc2626 !important;\n  box-shadow: 0 0 0 3px rgba(220, 38, 38'+
', 0.15) !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [a'+
'ria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600'+
'))\n) .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-labe'+
'l*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n):hov'+
'er .text-sm {\n  color: #450a0a !important;\n}\n\n\n/* 5. 模型选择弹窗右侧「推理强度」标题防换行 + 桌面端适度加宽右栏减少模型名截断 */\n[data-model-picker-effort] > div:first-child > div > span:first-child {\n  white-space'+
': nowrap !important;\n  flex-shrink: 0 !important;\n}\n\n@media (min-width: 640px) {\n  [data-model-picker-effort] {\n    width: 14.5rem !important;\n  }\n}\n\n/* ==========================='+
'===============================================\n   6. LitongTheme Dark Mode 护眼暗色状态卡片（仅在 html.dark 时生效）\n   =========================================================================='+
' */\nhtml.dark {\n  --app-theme-sidebar: #11151d;\n}\n\nhtml.dark [data-slot="sidebar-inner"] {\n  background: #11151d !important;\n}\n\nhtml.dark [data-chat-composer-overlay="true"] {\n  ba'+
'ckground: linear-gradient(to bottom, transparent, var(--app-theme-canvas) 24px) !important;\n}\n\nhtml.dark [data-testid="sidebar-project-folder"] {\n  margin-top: 14px !important;\n  m'+
'argin-bottom: 4px !important;\n  background: #1b2230 !important;\n  border-radius: 7px !important;\n}\n\nhtml.dark [data-testid="sidebar-pinned-divider"] + [data-testid="sidebar-project'+
'-folder"] {\n  margin-top: 2px !important;\n}\n\nhtml.dark [data-testid="sidebar-project-folder"] > button[data-sidebar-row] {\n  border-radius: 7px !important;\n}\n\nhtml.dark [data-testi'+
'd="sidebar-project-folder"] > button[data-sidebar-row]:hover {\n  background: #232c3e !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] {\n  margin-top: 5px !importan'+
't;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item]:has(> [data-testid="sidebar-row-folder"]) {\n  margin-left: 10px !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread'+
'-item] > [data-testid="sidebar-row-folder"] {\n  padding: 7px 10px !important;\n  border-radius: 7px !important;\n  background: #161b24 !important;\n  border: 1px solid #252d3d !import'+
'ant;\n  box-shadow: none !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"] .text-sm {\n  color: #94a3b8 !important;\n}\n\nhtml.dark '+
'[data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"] > div:last-child svg {\n  filter: grayscale(1) !important;\n  opacity: 0.65 !important;\n}\n\nhtml.dark [da'+
'ta-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"]:hover {\n  background: #1c222e !important;\n  border-color: #334155 !important;\n}\n\nhtml.dark [data-slot="si'+
'debar"] [data-thread-item] > [data-testid="sidebar-row-folder"]:hover .text-sm {\n  color: #e2e8f0 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-testid="'+
'sidebar-row-slim"] {\n  background: #141922 !important;\n  border: 1px solid #222938 !important;\n  border-radius: 7px !important;\n  box-shadow: none !important;\n}\n\n/* Dark 运行中 / 工作中：'+
'深海蓝 */\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*=", 工作中,"],\n  [aria-label$=", 工作'+
'中"],\n  [aria-label*=", Running,"],\n  [aria-label$=", Running"],\n  [aria-label*=", Working,"],\n  [aria-label$=", Working"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabu'+
'lar-nums .lucide-circle-dashed)\n) {\n  opacity: 1 !important;\n  background: #10233d !important;\n  border: 1px solid #2563eb !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thre'+
'ad-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*=", 工作中,"],\n  [aria-label$=", 工作中"],\n  [aria-label*=", Running,"],\n  [aria-label$'+
'=", Running"],\n  [aria-label*=", Working,"],\n  [aria-label$=", Working"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) .text-sm {\n  co'+
'lor: #e2e8f0 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*=", 工作中,"],'+
'\n  [aria-label$=", 工作中"],\n  [aria-label*=", Running,"],\n  [aria-label$=", Running"],\n  [aria-label*=", Working,"],\n  [aria-label$=", Working"],\n  :has(.tabular-nums .text-info-fore'+
'ground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.9 !important;\n}\n\n/* Dark 等待中：深邃薰衣草紫 */\nhtml.dark [data-slot="s'+
'idebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-n'+
'ums .lucide-circle-dot-dashed)\n) {\n  opacity: 1 !important;\n  background: #1e1633 !important;\n  border: 1px solid #7c3aed !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-threa'+
'd-item] > [data-sidebar-row]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-d'+
'ot-dashed)\n):hover {\n  background: #271c42 !important;\n  border-color: #8b5cf6 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-la'+
'bel*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n) .text-sm {\n  color: #ede9fe !i'+
'mportant;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-la'+
'bel$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.9 !important;\n}\n\nhtml.dark [data-slot="sidebar"]'+
' [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .luc'+
'ide-circle-dot-dashed)\n) .tabular-nums :is(.text-muted-foreground, .text-sidebar-muted-foreground) {\n  background: transparent !important;\n  padding: 0 !important;\n  color: #c4b5fd'+
' !important;\n  font-weight: 500 !important;\n}\n\n/* Dark 完成：深森林绿 */\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-label'+
'*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .t'+
'ext-success, .lucide-circle-check, .lucide-check-circle-2))\n) {\n  opacity: 1 !important;\n  background: #0f2920 !important;\n  border: 1px solid #16a34a !important;\n}\n\nhtml.dark [dat'+
'a-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.'+
'tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n) .text-sm {\n  color'+
': #dcfce7 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,'+
'"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucid'+
'e-check-circle-2))\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.9 !important;\n}\n\n/* Dark 待输入 / 待审批：暗琥珀 */\nhtml.dark [data-slot="sidebar"] [data-thread-item] > ['+
'data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has('+
'.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) {\n  opacity: 1 !important;\n  background: #2b'+
'210e !important;\n  border: 1px solid #d97706 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", '+
'待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple'+
'-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) .text-sm {\n  color: #fef3c7 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-'+
'row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums'+
' :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) > div:last-child svg {\n  filter: none !important;\n  opaci'+
'ty: 0.9 !important;\n}\n\n/* Dark 出错 / 失败：暗绯红 */\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-'+
'label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n)'+
' {\n  opacity: 1 !important;\n  background: #2d1418 !important;\n  border: 1px solid #dc2626 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is('+
'\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .tex'+
't-destructive-foreground, .text-red-600, .text-rose-600))\n) .text-sm {\n  color: #fee2e2 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n '+
' [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-'+
'destructive-foreground, .text-red-600, .text-rose-600))\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.9 !important;\n}\n\n/* Dark 当前选中会话焦点环 */\nhtml.dark [data-slot='+
'"sidebar"] [data-thread-item]:has(> [data-sidebar-row][aria-current="page"]) {\n  content-visibility: visible !important;\n  contain: none !important;\n}\n\nhtml.dark [data-slot="sideba'+
'r"] [data-thread-item] > [data-testid="sidebar-row-folder"][aria-current="page"] {\n  padding: 6px 9px !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-test'+
'id="sidebar-row-slim"][aria-current="page"] {\n  padding-inline: 9px !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"],\nhtm'+
'l.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:hover {\n  opacity: 1 !important;\n  background: #1e293b !important;\n  border: 2px solid #60'+
'a5fa !important;\n  box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.2) !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"] .text-s'+
'm {\n  color: #f8fafc !important;\n  font-weight: 600 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*="'+
', 运行中,"],\n  [aria-label$=", 运行中"],\n  [aria-label*=", 工作中,"],\n  [aria-label$=", 工作中"],\n  [aria-label*=", Running,"],\n  [aria-label$=", Running"],\n  [aria-label*=", Working,"],\n  [ar'+
'ia-label$=", Working"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) {\n  background: #172554 !important;\n  border: 2px solid #3b82f6 !'+
'important;\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22) !important;\n}\n\n/* Dark 选中 + 等待中 */\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current='+
'"page"]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n),\nhtml.da'+
'rk [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-l'+
'abel$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n):hover {\n  background: #2e1065 !important;\n  border: 2px solid #8b5cf6 !important;\n  box-shadow: 0 0 0 3px rgba'+
'(139, 92, 246, 0.24) !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中'+
'"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-circle-dot-dashed)\n) .text-sm,\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [dat'+
'a-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 等待中,"],\n  [aria-label$=", 等待中"],\n  [aria-label*=", Waiting,"],\n  [aria-label$=", Waiting"],\n  :has(.tabular-nums .lucide-c'+
'ircle-dot-dashed)\n):hover .text-sm {\n  color: #f5f3ff !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*'+
'=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-'+
'700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n) {\n  background: #064e3b !important;\n  border: 2px solid #22c55e !important;\n  box-shadow: 0 0 '+
'0 3px rgba(34, 197, 94, 0.2) !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label'+
'*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-p'+
'urple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) {\n  background: #451a03 !important;\n  border: 2px solid #f59e0b !important;\n  box-shadow: 0 0 0 3px rgba('+
'245, 158, 11, 0.2) !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],'+
'\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-ros'+
'e-600))\n) {\n  background: #450a0a !important;\n  border: 2px solid #ef4444 !important;\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2) !important;\n}\n';var _7=['继续','先分析原因，先别改代码','跑一下测试并修复报错','用中文简洁总结改动','提交代码并推送'
];var _eB={bgThreadSync:true,fastReconnect:true,threadRadar:true,radarAlerts:true,radarSound:false,longPressContextMenu:true,wakeLockMode:'auto',imagePreload:true,
imageLightbox:true,quickPhrasesEnabled:true,quickPhrasesCollapsed:false,quickPhrases:_7.slice(),scrollToBottomBtn:true,codeBlockFold:true,keyboardShortcuts:true,litongTheme:true,
quotaGroupByDevice:true,fabDockEdge:'bottom',fabDockFraction:0.92,fabBottomPx:128
};function _dY($L){if(!Array.isArray($L))return _7.slice();var out=[];for(var i=0;i<$L.length&&out.length<16;i++){var s=String($L[i]||'').trim().slice(0,80);
if(s&&out.indexOf(s)===-1)out.push(s);}
return out;}
function _bT(target,$h){if(!$h||typeof $h!=='object')return;var _fm=['bgThreadSync','fastReconnect','threadRadar','radarAlerts','radarSound',
'longPressContextMenu','imagePreload','imageLightbox','quickPhrasesEnabled','quickPhrasesCollapsed','scrollToBottomBtn',
'codeBlockFold','keyboardShortcuts','litongTheme','quotaGroupByDevice'
];for(var i=0;i<_fm.length;i++){var k=_fm[i];if(typeof $h[k]==='boolean')target[k]=$h[k];}
if($h.wakeLockMode==='auto'||$h.wakeLockMode==='always'||$h.wakeLockMode==='off'){target.wakeLockMode=$h.wakeLockMode;}
if(Array.isArray($h.quickPhrases)){target.quickPhrases=_dY($h.quickPhrases);}
if($h.fabDockEdge==='left'||$h.fabDockEdge==='right'||$h.fabDockEdge==='top'||$h.fabDockEdge==='bottom'){target.fabDockEdge=$h.fabDockEdge;}
if(typeof $h.fabDockFraction==='number'&&Number.isFinite($h.fabDockFraction)){target.fabDockFraction=Math.min(1,Math.max(0,$h.fabDockFraction));}
if(typeof $h.fabBottomPx==='number'&&Number.isFinite($h.fabBottomPx)){target.fabBottomPx=$h.fabBottomPx;}
}
function _gw(){var $K=Object.assign({},_eB,{quickPhrases:_7.slice()});try{var _gx=(typeof GM_getValue==='function')?GM_getValue(_bK,null):null;
var raw=(typeof _gx==='string'&&_gx)?_gx:((typeof localStorage!=='undefined')?localStorage.getItem(_bK):null
);if(raw)_bT($K,JSON.parse(raw));}catch(_){}
return $K;}
function $3(cfg){var _f6=JSON.stringify(cfg);try{if(typeof localStorage!=='undefined')localStorage.setItem(_bK,_f6);}catch(_){}
try{if(typeof GM_setValue==='function')GM_setValue(_bK,_f6);}catch(_){}
}
var st={config:_gw(),sharedRegistry:null,discoveredChunkUrls:null,bgSync:{mounted:false,syncedCount:0,state:'idle',unsub:null,timer:null,attempts:0,attaching:false
},radar:{attached:false,attaching:false,source:'',attempts:0,unsubs:[],threadsAtom:null,projectsAtom:null,hiddenKeysAtom:null,delegatedAtom:null,pendingAtom:null,pollTimer:null,
retryTimer:null,debounceTimer:null,seeded:false,seededAt:0,prevStates:Object.create(null),lastSnapshotKey:'',attentionCount:0,runningCount:0,completedCount:0,totalCount:0,
threads:[],alertCount:0
},toast:{el:null,timer:null
},wakeLock:{supported:Boolean(typeof navigator!=='undefined'&&navigator.wakeLock&&typeof navigator.wakeLock.request==='function'),sentinel:null,requesting:false,active:false,
idleTimer:null,lastError:'',lastRecoveredAt:0
},imgPreload:{observer:null,scanTimer:null,initialScanTimer:null,domFlushTimer:null,seenResources:new Set(),seenUrls:new Set(),loadedUrls:new Set(),failedUrls:new Set(),
urlQueue:[],inflightUrls:0,resolveQueue:[],inflightResolves:0,hydrateQueue:[],inflightHydrates:0,hydratedVersions:new Map(),activeHydrates:Object.create(null),blobUrls:new Map(),
blobOrder:[],warmRing:[],assetsApi:null,sessionStore:null,threadStore:null,threadsAtom:null,initPromise:null
},cssObserver:null,cssMoveWindowStart:0,cssMoveCount:0,fullscreenStatus:null,longPress:{installed:false,timer:null,pointerId:null,pointerType:'',rawTarget:null,target:null,
startX:0,startY:0,lastX:0,lastY:0,screenX:0,screenY:0,triggered:false,ignoringSyntheticCancel:false,dispatchingSynthetic:false,suppressTouchEndUntil:0,suppressClickUntil:0,
suppressNativeCtxUntil:0,triggerCount:0
},phrases:{barEl:null,observer:null,resizeObserver:null,observedHost:null,posTimer:null,lastPosKey:'',installedListeners:false
},lightbox:{open:false,installed:false,backdropEl:null,imgEl:null,infoEl:null,prevBtn:null,nextBtn:null,items:[],index:0,scale:1,tx:0,ty:0
},scroll:{installed:false,btnEl:null,container:null,visible:false
},codeFold:{installed:false,observer:null,scanTimer:null
},shortcutsInstalled:false,conn:{wrapped:false,openSockets:new Set(),connectingSockets:new Set(),tracked:new Set(),lastInboundAt:0,lastForceAt:0,phase:'idle',detail:'',
reconnectCount:0,zombieCuts:0,zombieTimer:null,handlesPromise:null,catalog:null,retryAtom:null,runAtomCommand:null
},quota:{attached:false,attaching:false,refreshing:false,catalog:null,catalogValueAtom:null,configAtomFactory:null,serverConfigsAtom:null,presentationsWithProvidersAtom:null,
primaryEnvIdAtom:null,primaryConfigAtom:null,primaryStateAtom:null,refreshProvidersCmd:null,runAtomCommand:null,catalogUnsub:null,configsMapUnsub:null,presWithProvidersUnsub:null,
primaryUnsub:null,stateUnsubs:Object.create(null),configUnsubs:Object.create(null),emitTimer:null,followUpTimer1:null,followUpTimer2:null,refreshFlagTimer:null,retryTimer:null,
attempts:0,lastRemoteRefreshAt:0,snapshot:{updatedAtMs:0,debugInfo:'',devices:[]}
},ui:{fabWrap:null,capsuleBtn:null,attnEl:null,runEl:null,compEl:null,attnNumEl:null,runNumEl:null,compNumEl:null,backdropEl:null,drawerEl:null,listEl:null,drawerOpen:false,
activeTab:'radar',radarFilter:'active',phraseEditorOpen:false,backupOpen:false,statusNotice:'',lastRenderKey:'',lastRenderedTab:'',lastRenderedFilter:'',drawerInteracting:false,
drawerScrollLockUntil:0,drawerUnlockTimer:null,pendingDrawerRender:false
}
};var _gy=12000;function _c(v){return Boolean(v&&typeof v==='object'&&('read'in v||'init'in v||'_tag'in v||Array.isArray(v.label)));}
function $r(obj){return Boolean(obj&&typeof obj==='object'&&typeof obj.mount==='function'&&typeof obj.subscribe==='function'&&typeof obj.get==='function'&&obj.nodes instanceof Map
);}
function $p(obj){return $r(obj)&&obj.nodes.size>0;}
function $k(a,b){if(!$r(a))return $r(b)?b:null;if(!$r(b))return a;return b.nodes.size>a.nodes.size?b:a;}
function _c8(el){if(!el)return null;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];
if(k.indexOf('__reactContainer$')===0||k.indexOf('__reactFiber$')===0){return el[k];}
}
}catch(_){}
return null;}
function _C(){var $R=$p(st.sharedRegistry)?st.sharedRegistry:null;if($R&&$R.nodes.size>=15)return $R;try{if($c&&$p($c.__t3AtomRegistry)){$R=$k($R,$c.__t3AtomRegistry);
if($R&&$R.nodes.size>=15){st.sharedRegistry=$R;return $R;}
}
}catch(_){}
var _gS=doc.getElementById('root')||doc.body;var _eV=_c8(_gS)||(doc.body&&doc.body!==_gS?_c8(doc.body):null);if(!_eV)return $R;var _fh=[_eV];var _f7=0;while(_fh.length>0&&_f7<_gy){
var _bb=_fh.pop();_f7+=1;if(!_bb)continue;if(_bb.memoizedProps&&$r(_bb.memoizedProps.value)){$R=$k($R,_bb.memoizedProps.value);if($R&&$R.nodes.size>=15)break;}
var dep=_bb.dependencies&&_bb.dependencies.firstContext;while(dep){var ctx=dep.context;if(ctx){if($r(ctx._currentValue)){$R=$k($R,ctx._currentValue);if($R&&$R.nodes.size>=15)break;
}
if($r(ctx._currentValue2)){$R=$k($R,ctx._currentValue2);if($R&&$R.nodes.size>=15)break;}
}
dep=dep.next;}
if($R&&$R.nodes.size>=15)break;if(_bb.sibling)_fh.push(_bb.sibling);if(_bb.child)_fh.push(_bb.child);}
if($R){st.sharedRegistry=$k(st.sharedRegistry,$R);if($p(st.sharedRegistry)&&$c){try{$c.__t3AtomRegistry=st.sharedRegistry;}catch(_){}
}
return st.sharedRegistry;}
return $R;}
function $A(){var _$=Object.create(null);var out=[];var origin=(typeof location!=='undefined'&&location.origin)||'';var _df=origin?(origin+'/assets/'):'';function _gT(raw){
if(!raw||typeof raw!=='string')return;try{var _bU=new URL(raw,origin||'https://app.t3.codes').href;if(_df&&_bU.indexOf(_df)!==0)return;var _bL=_bU.split('#')[0].split('?')[0];
if(!_bL.endsWith('.js'))return;if(!_$[_bU]){_$[_bU]=true;out.push(_bU);}
}catch(_){}
}
try{if(typeof performance!=='undefined'&&typeof performance.getEntriesByType==='function'){var entries=performance.getEntriesByType('resource')||[];
for(var i=0;i<entries.length;i++){_gT(entries[i]&&entries[i].name);}
}
}catch(_){}
try{var nodes=doc.querySelectorAll('link[rel="modulepreload"][href], script[src]');for(var j=0;j<nodes.length;j++){_gT(nodes[j].getAttribute('href')||nodes[j].getAttribute('src'));
}
}catch(_){}
return out;}
async function _a(_fR){var $K=(_fR||[]).slice();var _$=Object.create(null);var _eW=false;var _ef=false;var _eg=false;for(var i=0;i<$K.length;i++){_$[$K[i]]=true;
if(/\/assets\/button-[^/?#]+\.js/i.test($K[i]))_eW=true;if(/\/assets\/catalog-[^/?#]+\.js/i.test($K[i]))_ef=true;if(/\/assets\/themePalette-[^/?#]+\.js/i.test($K[i]))_eg=true;}
if(_eW&&_ef&&_eg)return $K;if(Array.isArray(st.discoveredChunkUrls)&&st.discoveredChunkUrls.length>0){for(var d=0;d<st.discoveredChunkUrls.length;d++){
if(!_$[st.discoveredChunkUrls[d]]){_$[st.discoveredChunkUrls[d]]=true;$K.push(st.discoveredChunkUrls[d]);}
}
return $K;}
if(typeof fetch!=='function')return $K;var _aM=(typeof location!=='undefined'&&location.origin)||'https://app.t3.codes';var _8=[];for(var e=0;e<$K.length;e++){
if(/\/assets\/(?:index|main)-[^/?#]+\.js/i.test($K[e])){_8.push($K[e]);}
}
var _cR=[];var _a3=Object.create(null);async function _dO(url){if(!url||_a3[url])return;_a3[url]=true;try{var res=await fetch(url,{credentials:'same-origin'});
if(!res||!res.ok)return;var text=await res.text();var re=/(?:\/assets\/|\.\/|\bassets\/)([A-Za-z0-9._-]+\.js)\b/g;var m;while((m=re.exec(text))!==null){
var _dZ=new URL('/assets/'+m[1],_aM).href;if(!_$[_dZ]){_$[_dZ]=true;$K.push(_dZ);_cR.push(_dZ);}
if(/\/assets\/main-[^/?#]+\.js/i.test(_dZ)&&!_a3[_dZ]){_8.push(_dZ);}
}
}catch(_){}
}
for(var idx=0;idx<_8.length&&idx<4;idx++){await _dO(_8[idx]);}
if(_cR.length>0)st.discoveredChunkUrls=_cR;return $K;}
async function _be(url,_ck){try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++){var hit=_ck(mod[keys[k]]);if(hit)return hit;}
}catch(_){}
return null;}
async function $N($8,_hl,_gM,_ck){var _aG=Object.create(null);for(var i=0;i<$8.length;i++){var u1=$8[i];if(!_hl.test(u1))continue;_aG[u1]=true;var h1=await _be(u1,_ck);
if(h1)return h1;}
var _f8=0;for(var j=0;j<$8.length&&_f8<12;j++){var u2=$8[j];if(_aG[u2]||!_gM.test(u2))continue;_aG[u2]=true;_f8+=1;var h2=await _be(u2,_ck);if(h2)return h2;}
return null;}
async function _D(_v){var reg=_C();if($p(reg))return reg;var $8=await _a(_v||$A());var _k=reg;var _iG=/\/assets\/(?:button|utils|runtime)-[^/?#]*\.js(?:[?#]|$)/i;
for(var i=0;i<$8.length;i++){if(!_iG.test($8[i]))continue;try{var mod=await import($8[i]);var ks=Object.keys(mod);for(var k=0;k<ks.length;k++){var v=mod[ks[k]];if($r(v)){
_k=$k(_k,v);}else if(v&&typeof v==='object'&&('_currentValue'in v||'_currentValue2'in v)){if($r(v._currentValue))_k=$k(_k,v._currentValue);
if($r(v._currentValue2))_k=$k(_k,v._currentValue2);}
}
if($p(_k)&&_k.nodes.size>=15)break;}catch(_){}
}
if(_k){st.sharedRegistry=$k(st.sharedRegistry,_k);if($p(st.sharedRegistry)&&$c){try{$c.__t3AtomRegistry=st.sharedRegistry;}catch(_){}
}
return st.sharedRegistry;}
return _k;}
var _dP=35;function _bV(registry){if(!registry||!(registry.nodes instanceof Map))return null;var _aa=registry.nodes.keys();var $0;while(!($0=_aa.next()).done){var atom=$0.value;
if(atom&&typeof atom==='object'&&Array.isArray(atom.label)&&atom.label[0]==='web-running-thread-keep-alive'){return atom;}
}
return null;}
function _dg(_fS){if(!_fS||typeof _fS.forEach!=='function')return 0;var _eh=0;try{_fS.forEach(function(_fT){if(_fT&&typeof _fT.size==='number')_eh+=_fT.size;});}catch(_){}
return _eh;}
async function _aN(){var bg=st.bgSync;if(!st.config.bgThreadSync||bg.mounted||bg.attaching)return;bg.attaching=true;try{var _v=$A();var registry=await _D(_v);
var atom=_bV(registry);if(!atom){atom=await $N(_v,/\/assets\/entities-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:main|runtime|session|thread|store|app|index)[^/?#]*\.js(?:[?#]|$)/i,
function(v){return(v&&typeof v==='object'&&Array.isArray(v.label)&&v.label[0]==='web-running-thread-keep-alive')?v:null;}
);}
if(!st.config.bgThreadSync||bg.mounted)return;if(registry&&atom){bg.unsub=registry.subscribe(atom,function(val){bg.syncedCount=_dg(val);bg.state='active';$i();$a();},
{immediate:true}
);bg.mounted=true;bg.state='active';bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
$i();$a();return;}
bg.state='waiting';$a();bg.attempts+=1;if(st.config.bgThreadSync&&!bg.mounted&&bg.attempts<_dP){if(bg.timer)clearTimeout(bg.timer);
bg.timer=setTimeout(_aN,bg.attempts<10?1200:3000);}
}catch(_){bg.state='waiting';$a();}finally{bg.attaching=false;}
}
function _ab(){var bg=st.bgSync;if(st.config.bgThreadSync){if(!bg.mounted){bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
_aN();}else{$a();}
}else{if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
if(typeof bg.unsub==='function'){try{bg.unsub();}catch(_){}
}
bg.unsub=null;bg.mounted=false;bg.syncedCount=0;bg.state='disabled';$i();$a();}
}
var _cS=30000;function _ac(){if(st.wakeLock.idleTimer){clearTimeout(st.wakeLock.idleTimer);st.wakeLock.idleTimer=null;}
}
async function _bf(){_ac();var _hq=st.wakeLock.sentinel;st.wakeLock.sentinel=null;st.wakeLock.active=false;if(_hq&&typeof _hq.release==='function'){
try{await _hq.release();}catch(_){}
}
$a();}
async function _bg(){if(!st.wakeLock.supported||st.wakeLock.sentinel||st.wakeLock.requesting)return;if(typeof document!=='undefined'&&doc.visibilityState==='hidden')return;
st.wakeLock.requesting=true;try{var sentinel=await navigator.wakeLock.request('screen');
if(st.config.wakeLockMode==='off'||(typeof document!=='undefined'&&doc.visibilityState==='hidden')){
if(sentinel&&typeof sentinel.release==='function'){try{await sentinel.release();}catch(_){}}
return;}
st.wakeLock.sentinel=sentinel;st.wakeLock.active=true;st.wakeLock.lastError='';if(sentinel&&typeof sentinel.addEventListener==='function'){
sentinel.addEventListener('release',function(){if(st.wakeLock.sentinel===sentinel){st.wakeLock.sentinel=null;st.wakeLock.active=false;$a();}
});}
$a();}catch(err){st.wakeLock.active=false;st.wakeLock.lastError=(err&&err.name)?err.name:'Blocked';$a();}finally{st.wakeLock.requesting=false;}
}
function $i(){var mode=st.config.wakeLockMode;var visible=(typeof document==='undefined')?true:(doc.visibilityState!=='hidden');if(!st.wakeLock.supported||mode==='off'||!visible){
_bf();return;}
if(mode==='always'){_ac();_bg();return;}
var _f3=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(_f3>0){_ac();_bg();}else if(st.wakeLock.sentinel){if(!st.wakeLock.idleTimer){
st.wakeLock.idleTimer=setTimeout(function(){st.wakeLock.idleTimer=null;if(st.config.wakeLockMode==='auto'&&Math.max(st.bgSync.syncedCount,st.radar.runningCount)===0){_bf();}
},_cS);}
}
}
function $B(){st.wakeLock.lastRecoveredAt=Date.now();if(st.config.fastReconnect){$V('foreground');}
if(st.config.bgThreadSync){if(!st.bgSync.mounted){st.bgSync.attempts=0;_aN();}else{$i();}
}
if(st.config.threadRadar){if(!st.radar.attached||st.radar.source!=='entities-visible'){st.radar.attempts=0;_a8();}else{$C();}
}
if(st.config.imagePreload){_bx();_ad();}
if(st.config.litongTheme)__();if(st.config.longPressContextMenu)_bl();if(st.config.quickPhrasesEnabled)_q();if(st.config.codeBlockFold){_bH();_ap();}
$a();}
var _b8=3;var _c$=3;var _b9=2;var _cw=240;var _l=180;var $g=40;var _cl=12;var _da=10;var _fb=40;var _eC=40;var _cT=3500;var _dh=15000;var _di=12000;var _d0=20000;
var _a4=Object.create(null);function _cU(_cO,_fU){while(_cO.size>_fU){var _gU=_cO.values().next().value;if(_gU===undefined)break;_cO.delete(_gU);}
}
function _aA(_cO,url,_fU){_cO.add(url);_cU(_cO,_fU);}
function _dQ(){var ip=st.imgPreload;return ip.urlQueue.length+ip.inflightUrls+ip.resolveQueue.length+ip.inflightResolves+ip.hydrateQueue.length+ip.inflightHydrates;}
function _aD(url){return typeof url==='string'&&(/^https?:\/\//i.test(url)||/^blob:/i.test(url));}
function _a5($H){var ip=st.imgPreload;if(!st.config.imagePreload||typeof $H!=='string'||!/^https?:\/\//i.test($H))return;if(ip.blobUrls.has($H)||_a4[$H])return;
if(typeof fetch!=='function'||typeof URL==='undefined'||typeof URL.createObjectURL!=='function')return;_a4[$H]=true;fetch($H,{credentials:'include'})
.then(function(res){if(!res||!res.ok)return null;return res.blob();})
.then(function(blob){if(!blob||!blob.size||blob.size>25*1024*1024)return;if(blob.type&&blob.type.indexOf('image/')!==0)return;
if(!st.config.imagePreload||ip.blobUrls.has($H))return;var _dj=URL.createObjectURL(blob);if(!_dj)return;ip.blobUrls.set($H,_dj);ip.blobOrder.push($H);
while(ip.blobOrder.length>_eC){var _fn=ip.blobOrder.shift();var _eX=ip.blobUrls.get(_fn);ip.blobUrls.delete(_fn);if(_eX&&typeof URL.revokeObjectURL==='function'){
try{URL.revokeObjectURL(_eX);}catch(_){}
}
}
$a();})
.catch(function(){})
.finally(function(){delete _a4[$H];});}
function _eD(){var ip=st.imgPreload;ip.blobOrder.length=0;ip.blobUrls.forEach(function(_dj){if(_dj&&typeof URL!=='undefined'&&typeof URL.revokeObjectURL==='function'){
try{URL.revokeObjectURL(_dj);}catch(_){}
}
});ip.blobUrls.clear();}
function _bF(img){var ip=st.imgPreload;var src=img.currentSrc||img.src||'';if(_aD(src)){_aA(ip.loadedUrls,src,_l);ip.seenUrls.add(src);_cU(ip.seenUrls,_l);
if(/^https?:\/\//i.test(src))_a5(src);}
if(!img.dataset.t3Decoded){img.dataset.t3Decoded='1';if(typeof img.decode==='function')img.decode().catch(function(){});}
$a();}
function _bx(){var ip=st.imgPreload;ip.domFlushTimer=null;if(!st.config.imagePreload)return;try{
var _bW=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img, [role="dialog"] img');
if(!_bW||_bW.length===0)_bW=doc.querySelectorAll('img');for(var i=0;i<_bW.length;i++){var img=_bW[i];
if(!img||(img.closest&&(img.closest('[data-slot="sidebar"]')||img.closest('[data-t3-focus-ui]'))))continue;if(img.getAttribute('loading')==='lazy'||img.loading==='lazy'){try{
img.loading='eager';img.setAttribute('loading','eager');}catch(_){}
}
if(img.complete&&img.naturalWidth>0){_bF(img);}else if(img.src&&!img.dataset.t3Tracked){img.dataset.t3Tracked='1';(function(target){target.addEventListener('load',function(){
if(st.config.imagePreload)_bF(target);},{once:true});})(img);}
}
}catch(_){}
}
function _dk(){var ip=st.imgPreload;if(!st.config.imagePreload||ip.domFlushTimer)return;ip.domFlushTimer=setTimeout(_bx,120);}
function _db(){var ip=st.imgPreload;if(ip.observer||typeof MutationObserver==='undefined'||!doc.body)return;ip.observer=new MutationObserver(_dk);ip.observer.observe(doc.body,{
childList:true,subtree:true,attributes:true,attributeFilter:['src','loading']
});}
function _dl(){var ip=st.imgPreload;if(ip.observer){try{ip.observer.disconnect();}catch(_){}
ip.observer=null;}
if(ip.domFlushTimer){clearTimeout(ip.domFlushTimer);ip.domFlushTimer=null;}
}
async function _bh(){var ip=st.imgPreload;if(st.sharedRegistry&&ip.assetsApi&&ip.sessionStore&&ip.threadStore)return true;if(ip.initPromise)return ip.initPromise;
ip.initPromise=(async function(){try{var _v=await _a($A());var reg=await _D(_v);if(!ip.assetsApi){ip.assetsApi=await $N(_v,/\/assets\/themePalette-[^/?#]+\.js(?:[?#]|$)/i,
/\/assets\/(?:main|ChatMarkdown|ThreadRouteView|ReadOnlyThreadTimeline|utils)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.createUrl==='function'&&typeof v.createUrls==='function')?v:null;}
);}
if(!ip.sessionStore){ip.sessionStore=await $N(_v,/\/assets\/session-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:runtime|themePalette|main|entities)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.preparedConnectionValueAtom==='function'&&typeof v.sessionStateAtom==='function')?v:null;}
);}
if(!ip.threadStore){ip.threadStore=await $N(_v,/\/assets\/(?:entities|runtime|themePalette)[^/?#]*\.js(?:[?#]|$)/i,
/\/assets\/(?:main|ThreadRouteView|ReadOnlyThreadTimeline)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.stateAtom==='function'&&typeof v.threadAtom==='function')?v:null;}
);}
if(!ip.threadsAtom&&st.radar.threadsAtom){ip.threadsAtom=st.radar.threadsAtom;}
if(!ip.threadsAtom&&reg&&reg.nodes instanceof Map){var _aa=reg.nodes.values();var $0;while(!($0=_aa.next()).done){var node=$0.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(lbl==='visibleThreadShells'||lbl==='threads'){ip.threadsAtom=node.atom;
if(lbl==='visibleThreadShells')break;}
}
}
return Boolean(reg&&(ip.assetsApi||ip.threadStore));}catch(_){return false;}finally{ip.initPromise=null;}
})();return ip.initPromise;}
function _9(url){var ip=st.imgPreload;if(!st.config.imagePreload||!_aD(url))return;if(ip.seenUrls.has(url)||ip.loadedUrls.has(url)||ip.failedUrls.has(url)){
if(ip.loadedUrls.has(url)&&!ip.blobUrls.has(url))_a5(url);return;}
_aA(ip.seenUrls,url,_l);ip.urlQueue.push(url);_dm();}
function _dm(){var ip=st.imgPreload;while(st.config.imagePreload&&ip.inflightUrls<_c$&&ip.urlQueue.length>0){var url=ip.urlQueue.shift();
if(!url||ip.loadedUrls.has(url)||ip.failedUrls.has(url))continue;ip.inflightUrls+=1;(function($H){var settled=false;var img=new Image();img.decoding='async';
var _dn=setTimeout(function(){_bi(false);},_d0);function _bi(ok){if(settled)return;settled=true;clearTimeout(_dn);ip.inflightUrls=Math.max(0,ip.inflightUrls-1);if(ok){
_aA(ip.loadedUrls,$H,_l);if(typeof img.decode==='function')img.decode().catch(function(){});ip.warmRing.push(img);while(ip.warmRing.length>_fb)ip.warmRing.shift();_a5($H);}else{
_aA(ip.failedUrls,$H,_l);try{img.src='';}catch(_){}
}
$a();_dm();}
img.addEventListener('load',function(){_bi(true);},{once:true});img.addEventListener('error',function(){_bi(false);},{once:true});img.src=$H;})(url);}
}
function _eE(environmentId){var reg=st.sharedRegistry;var ip=st.imgPreload;if(reg&&ip.sessionStore&&typeof ip.sessionStore.preparedConnectionValueAtom==='function'){try{
var conn=reg.get(ip.sessionStore.preparedConnectionValueAtom(environmentId));if(conn&&conn._tag==='Some'&&conn.value&&typeof conn.value.httpBaseUrl==='string'){
return conn.value.httpBaseUrl;}
}catch(_){}
}
if(reg&&reg.nodes instanceof Map){var _aa=reg.nodes.values();var $0;while(!($0=_aa.next()).done){var node=$0.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(typeof lbl==='string'&&lbl.indexOf('preparedConnection')!==-1&&lbl.indexOf(environmentId)!==-1){
var v=node._value;var $Y=v&&v._tag==='Success'?v.value:v;if($Y&&$Y._tag==='Some'&&$Y.value&&typeof $Y.value.httpBaseUrl==='string'){return $Y.value.httpBaseUrl;}
}
}
}
return null;}
function _d1(envId,res){if(!res)return'';if(res._tag==='attachment')return envId+'|att|'+res.attachmentId;
if(res._tag==='media-file')return envId+'|mf|'+(res.threadId||'')+'|'+(res.path||'');
if(res._tag==='tool-output-image')return envId+'|toi|'+(res.threadId||'')+'|'+(res.itemId||'')+'|'+String(res.index||0);return envId+'|'+JSON.stringify(res);}
function _w(envId,resource){var ip=st.imgPreload;if(!st.config.imagePreload||!envId||!resource)return;var key=_d1(envId,resource);if(!key||ip.seenResources.has(key))return;
ip.seenResources.add(key);_cU(ip.seenResources,_cw);ip.resolveQueue.push({envId:envId,resource:resource});_bX();}
function _bX(){var ip=st.imgPreload;var reg=st.sharedRegistry;while(st.config.imagePreload&&ip.inflightResolves<_b8&&ip.resolveQueue.length>0){var job=ip.resolveQueue.shift();
if(!job||!reg||!ip.assetsApi)continue;ip.inflightResolves+=1;(function(_b7){var done=false;var unsub=null;var _h0=setTimeout(_a6,_dh);function _a6(){if(done)return;done=true;
clearTimeout(_h0);if(typeof unsub==='function'){try{unsub();}catch(_){}
}
ip.inflightResolves=Math.max(0,ip.inflightResolves-1);_bX();}
try{var _h1=ip.assetsApi.createUrl({environmentId:_b7.envId,input:{resource:_b7.resource}
});unsub=reg.subscribe(_h1,function(res){if(!res)return;if(res._tag==='Success'&&res.value&&typeof res.value.relativeUrl==='string'){var rel=res.value.relativeUrl;var _bc=null;
if(/^https?:\/\//i.test(rel)){_bc=rel;}else{var _f9=_eE(_b7.envId)||(typeof location==='object'?location.origin:null);if(_f9){try{_bc=new URL(rel,_f9).toString();}catch(_){}
}
}
_a6();if(_bc)_9(_bc);}else if(res._tag==='Failure'){_a6();}
},{immediate:true});}catch(_){_a6();}
})(job);}
}
function _p(rawTarget){if(!rawTarget||typeof rawTarget!=='string')return null;var _bL=rawTarget.trim().replace(/^<|>$/g,'');if(!_bL||/^(?:data:|blob:|#)/i.test(_bL))return null;
try{_bL=decodeURI(_bL);}catch(_){}
if(/^https?:\/\//i.test(_bL))return{kind:'url',value:_bL,hostOnly:false};var _f_=_bL.split('#')[0].split('?')[0];
if(!/\.(?:png|jpe?g|webp|gif|bmp|avif|svg)$/i.test(_f_))return null;var _h=_f_;if(/^file:\/\/\/[a-zA-Z]:[\\/]/.test(_h)){_h=_h.slice('file:///'.length);
}else if(/^file:\/\//i.test(_h)){_h=_h.slice('file://'.length);}
if(!_h)return null;var _iH=_h.charAt(0)==='/'||/^[a-zA-Z]:[\\/]/.test(_h);return{kind:'path',value:_h,hostOnly:!_iH};}
function _3($h,envId,threadId,$l){if(!$h||$l.count>=$g)return;$l.count+=1;if($h.kind==='url'){_9($h.value);}else{var res={_tag:'media-file',threadId:threadId,path:$h.value};
if($h.hostOnly)res.hostOnly=true;_w(envId,res);}
}
function _d(markdown,envId,threadId,$l){if(typeof markdown!=='string')return;var _dG=[];if(markdown.indexOf('![')!==-1){
var _h2=/!\[[^\]]*\]\((?:<([^>]+)>|([^)\s]+))(?:\s+(?:"[^"]*"|'[^']*'))?\)/g;var m;while((m=_h2.exec(markdown))!==null)_dG.push(m[1]||m[2]);}
if(markdown.indexOf('<img')!==-1){var _gV=/<img\b[^>]*\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)')/gi;var hm;while((hm=_gV.exec(markdown))!==null)_dG.push(hm[1]||hm[2]);}
for(var i=_dG.length-1;i>=0&&$l.count<$g;i--){_3(_p(_dG[i]),envId,threadId,$l);}
}
function _dR(att){if(!att||typeof att!=='object'||!att.id)return false;if(att.type==='image')return true;var _gz=String(att.mimeType||'').toLowerCase();
return _gz.indexOf('image/')===0;}
function _b_(attachments,envId,$l){if(!Array.isArray(attachments)||attachments.length===0)return;for(var i=attachments.length-1;i>=0&&$l.count<$g;i--){var att=attachments[i];
if(!_dR(att))continue;$l.count+=1;if(_aD(att.previewUrl))_9(att.previewUrl);_w(envId,{_tag:'attachment',attachmentId:att.id});}
}
function _d2(entry){if(!entry||typeof entry!=='object'||entry.type!=='image')return false;var src=entry.source&&typeof entry.source==='object'?entry.source:null;
if(src&&src.type!=='base64')return false;var _gz=String(src?(src.media_type||''):(entry.mimeType||'')).toLowerCase();
return /^image\/(?:png|jpe?g|webp|gif|bmp|avif|svg\+xml)$/i.test(_gz)||_gz.indexOf('image/')===0;}
function _b$(output){if(!output)return[];if(Array.isArray(output))return output;if(typeof output==='object'){if(Array.isArray(output.content))return output.content;
if(output.result&&typeof output.result==='object'){if(Array.isArray(output.result.content))return output.result.content;if(Array.isArray(output.result))return output.result;}
}
return[output];}
function _bj(item){if(!item||typeof item!=='object')return 0;if(item.type!=='dynamic_tool'||item.outputOmitted===true||item.viewedImagePath)return 0;var _gW=_b$(item.output);
var count=0;for(var i=0;i<_gW.length&&count<_cl;i++){if(_d2(_gW[i]))count+=1;}
return count;}
function _E(item,envId,threadId,$l){if(!item||typeof item!=='object'||$l.count>=$g)return;_b_(item.attachments,envId,$l);var _1=item.threadId||threadId;
if(typeof item.viewedImagePath==='string'&&item.viewedImagePath.trim()){_3(_p(item.viewedImagePath),envId,_1,$l);}
if(Array.isArray(item.images)){for(var ii=item.images.length-1;ii>=0&&$l.count<$g;ii--){var vi=item.images[ii];var vp=typeof vi==='string'?vi:(vi&&(vi.path||vi.url||vi.src));
if(vp)_3(_p(vp),envId,_1,$l);}
}
if(typeof item.text==='string')_d(item.text,envId,_1,$l);if(typeof item.markdown==='string')_d(item.markdown,envId,_1,$l);
if(typeof item.proposedPlan==='string')_d(item.proposedPlan,envId,_1,$l);var _fo=_bj(item);for(var ti=0;ti<_fo&&$l.count<$g;ti++){if(!item.id)break;$l.count+=1;
_w(envId,{_tag:'tool-output-image',threadId:_1,itemId:item.id,index:ti});}
}
function $9(_J,envId,threadId){if(!_J||typeof _J!=='object')return 0;var $l={count:0};if(Array.isArray(_J.visibleTurnItems)){
for(var vi=_J.visibleTurnItems.length-1;vi>=0&&$l.count<$g;vi--){var _ei=_J.visibleTurnItems[vi];_E(_ei&&_ei.item?_ei.item:_ei,envId,threadId,$l);}
}
if(Array.isArray(_J.turnItems)){for(var ti=_J.turnItems.length-1;ti>=0&&$l.count<$g;ti--){var _ej=_J.turnItems[ti];_E(_ej&&_ej.item?_ej.item:_ej,envId,threadId,$l);}
}
if(Array.isArray(_J.messages)){for(var mi=_J.messages.length-1;mi>=0&&$l.count<$g;mi--){_E(_J.messages[mi],envId,threadId,$l);}
}
return $l.count;}
function _cx(envId,threadId){var reg=st.sharedRegistry;if(!reg||!(reg.nodes instanceof Map))return null;var key='environment-thread-state:'+envId+'\u0000'+threadId;
var _aa=reg.nodes.values();var $0;while(!($0=_aa.next()).done){var node=$0.value;var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(lbl===key){
var val=node._value;if(val&&val._tag==='Success')val=val.value;if(val&&val.data&&val.data._tag==='Some'&&val.data.value){return val.data.value;}
}
}
return null;}
function _ax(envId,threadId,versionKey,_ez){var ip=st.imgPreload;if(!st.config.imagePreload||!envId||!threadId)return;var tKey=envId+'\u0000'+threadId;
var _hr=String(versionKey||'1');if(ip.hydratedVersions.get(tKey)===_hr||ip.activeHydrates[tKey])return;for(var i=0;i<ip.hydrateQueue.length;i++){if(ip.hydrateQueue[i].tKey===tKey){
ip.hydrateQueue[i].versionKey=_hr;if(_ez){var moved=ip.hydrateQueue.splice(i,1)[0];ip.hydrateQueue.unshift(moved);}
return;}
}
var job={tKey:tKey,envId:envId,threadId:threadId,versionKey:_hr};if(_ez)ip.hydrateQueue.unshift(job);else ip.hydrateQueue.push(job);$a();_Q();}
function _Q(){var ip=st.imgPreload;var reg=st.sharedRegistry;while(st.config.imagePreload&&ip.inflightHydrates<_b9&&ip.hydrateQueue.length>0){var job=ip.hydrateQueue.shift();
if(!job)continue;if(ip.hydratedVersions.get(job.tKey)===job.versionKey||ip.activeHydrates[job.tKey])continue;var _dT=_cx(job.envId,job.threadId);if(_dT){
ip.hydratedVersions.set(job.tKey,job.versionKey);$9(_dT,job.envId,job.threadId);continue;}
if(!reg||!ip.threadStore||typeof ip.threadStore.stateAtom!=='function'){continue;}
ip.activeHydrates[job.tKey]=true;ip.inflightHydrates+=1;(function(_b7){var settled=false;var _bM=null;var unsub=null;function _bi(_fV){if(settled)return;settled=true;
clearTimeout(_dn);if(_bM)clearTimeout(_bM);if(typeof unsub==='function'){try{unsub();}catch(_){}
}
delete ip.activeHydrates[_b7.tKey];ip.inflightHydrates=Math.max(0,ip.inflightHydrates-1);if(_fV)ip.hydratedVersions.set(_b7.tKey,_b7.versionKey);$a();_Q();}
var _dn=setTimeout(function(){_bi(false);},_di);try{var stateAtom=ip.threadStore.stateAtom({environmentId:_b7.envId,threadId:_b7.threadId});
unsub=reg.subscribe(stateAtom,function(val){if(!val)return;var raw=val&&val._tag==='Success'?val.value:val;if(raw&&raw.data&&raw.data._tag==='Some'&&raw.data.value){
$9(raw.data.value,_b7.envId,_b7.threadId);if(!_bM){_bM=setTimeout(function(){_bi(true);},350);}
}else if(raw&&raw.error){_bi(false);}
},{immediate:true});}catch(_){_bi(false);}
})(job);}
}
function _bk(){var ip=st.imgPreload;if(!st.config.imagePreload||!st.sharedRegistry)return;var _s=[];var _hs=Object.create(null);
var $L=Array.isArray(st.radar.threads)?st.radar.threads:[];var _f$={completed:0,attention:0,running:1,idle:2};for(var i=0;i<$L.length;i++){var item=$L[i];
if(!item||!item.id||!item.environmentId)continue;var k=item.environmentId+'\u0000'+item.id;_hs[k]=true;_s.push({envId:item.environmentId,threadId:item.id,
priority:_f$[item.bucket]!==undefined?_f$[item.bucket]:2,updatedAt:item.updatedAt||0,versionKey:String(item.completedAtMs||item.runId||item.updatedAt||'1')
});}
if(_s.length===0&&ip.threadsAtom){try{var raw=st.sharedRegistry.get(ip.threadsAtom);var $Y=raw&&raw._tag==='Success'?raw.value:raw;var arr=Array.isArray($Y)?$Y:[];
for(var j=0;j<arr.length;j++){var t=arr[j];if(!t||!t.id||!t.environmentId)continue;if(t.archived===true||t.deleted===true)continue;
if(t.archivedAt!==null&&t.archivedAt!==undefined&&t.archivedAt!=='')continue;var ver=String((t.latestRun&&(t.latestRun.completedAt||t.latestRun.id))||t.updatedAt||'1');_s.push({
envId:String(t.environmentId),threadId:String(t.id),priority:1,updatedAt:Number(t.updatedAt||0)||0,versionKey:ver
});}
}catch(_){}
}
_s.sort(function(a,b){if(a.priority!==b.priority)return a.priority-b.priority;return(b.updatedAt||0)-(a.updatedAt||0);});var top=_s.slice(0,_da);for(var n=0;n<top.length;n++){
_ax(top[n].envId,top[n].threadId,top[n].versionKey,false);}
_Q();}
function preloadThreadImages(envId,threadId,versionKey,_ez){if(!st.config.imagePreload||!envId||!threadId)return false;_bh().then(function(_gA){
if(!st.config.imagePreload||!_gA)return;_ax(String(envId),String(threadId),String(versionKey||Date.now()),_ez!==false);_Q();});return true;}
async function _ad(){if(!st.config.imagePreload)return;var _gA=await _bh();var reg=st.sharedRegistry;if(!st.config.imagePreload||!_gA||!reg||!(reg.nodes instanceof Map))return;
var _gX='environment-thread-state:';var _aa=reg.nodes.values();var $0;while(!($0=_aa.next()).done){var node=$0.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(typeof lbl!=='string'||lbl.indexOf(_gX)!==0)continue;var _ht=lbl.slice(_gX.length);
var sep=_ht.indexOf('\u0000');if(sep<=0)continue;var envId=_ht.slice(0,sep);var threadId=_ht.slice(sep+1);if(!envId||!threadId)continue;var val=node._value;
if(val&&val._tag==='Success')val=val.value;if(!val||!val.data||val.data._tag!=='Some'||!val.data.value)continue;$9(val.data.value,envId,threadId);}
_bk();}
function _m(){var ip=st.imgPreload;if(st.config.imagePreload){_db();_bx();if(!ip.initialScanTimer){ip.initialScanTimer=setTimeout(function(){ip.initialScanTimer=null;_ad();},700);}
if(!ip.scanTimer){ip.scanTimer=setInterval(_ad,_cT);}
}else{_dl();if(ip.initialScanTimer){clearTimeout(ip.initialScanTimer);ip.initialScanTimer=null;}
if(ip.scanTimer){clearInterval(ip.scanTimer);ip.scanTimer=null;}
ip.urlQueue.length=0;ip.resolveQueue.length=0;ip.hydrateQueue.length=0;ip.warmRing.length=0;_eD();}
$a();}
var _ig=['[data-t3-focus-ui="true"]{','--a:rgba(255,255,255,0.94);--b:rgba(15,23,42,0.08);--c:0 22px 54px rgba(15,23,42,0.16),0 2px 10px rgba(15,23,42,0.06);',
'--d:rgba(15,23,42,0.24);--e:#F8FAFC;--f:rgba(15,23,42,0.07);--g:rgba(15,23,42,0.06);--h:#0F172A;--i:#64748B;--j:#94A3B8;',
'--k:#2563EB;--l:#CBD5E1;--m:rgba(15,23,42,0.06);--n:#FFFFFF;--o:rgba(15,23,42,0.06);--p:#475569;--q:#EFF6FF;--r:#2563EB;',
'--s:rgba(37,99,235,0.16);--t:#FFFFFF;--u:rgba(15,23,42,0.025);--v:rgba(255,255,255,0.90);--w:0 6px 20px rgba(15,23,42,0.09);',
'--x:#F1F5F9;--y:rgba(255,255,255,0.92);--z:0 6px 18px rgba(15,23,42,0.12);--aa:rgba(15,23,42,0.05);--ab:rgba(15,23,42,0.08);',
'--ac:#1E293B;--ad:#0F172A;--ae:#0F172A;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif;box-sizing:border-box;','}',
'[data-t3-focus-ui="true"][data-t3-dark="1"]{','--a:rgba(20,25,36,0.94);--b:rgba(255,255,255,0.10);--c:0 24px 60px rgba(0,0,0,0.55),0 2px 12px rgba(0,0,0,0.30);',
'--d:rgba(2,6,23,0.52);--e:rgba(30,38,54,0.72);--f:rgba(255,255,255,0.08);--g:rgba(255,255,255,0.07);--h:#F8FAFC;--i:#94A3B8;--j:#64748B;',
'--k:#3B82F6;--l:#334155;--m:rgba(0,0,0,0.28);--n:#334155;--o:rgba(255,255,255,0.08);--p:#CBD5E1;--q:rgba(59,130,246,0.18);--r:#93C5FD;',
'--s:rgba(96,165,250,0.25);--t:#0F172A;--u:rgba(0,0,0,0.18);--v:rgba(20,25,36,0.86);--w:0 8px 24px rgba(0,0,0,0.40);',
'--x:rgba(255,255,255,0.08);--y:rgba(24,32,48,0.88);--z:0 8px 20px rgba(0,0,0,0.45);--aa:rgba(255,255,255,0.07);--ab:rgba(255,255,255,0.10);',
'--ac:#F1F5F9;--ad:#2563EB;--ae:#3B82F6;','}','[data-t3-focus-ui="true"] *{box-sizing:border-box;}',
'[data-t3-focus-ui="true"] button{font-family:inherit;outline:none;-webkit-tap-highlight-color:transparent;}',
'.t3f-ripple,.t3f-toast,.t3f-qp,.t3f-lb,.t3f-scroll,.t3f-fab,.t3f-bk{position:fixed;}',
'.t3f-toast,.t3f-qp,.t3f-lb-top,.t3f-hd,.t3f-hd-l,.t3f-rbtn,.t3f-row,.t3f-sw,.t3f-pchip{display:flex;align-items:center;}',
'.t3f-qptog,.t3f-qpchip,.t3f-lb-btn,.t3f-lb-nav,.t3f-scroll,.t3f-fab-btn,.t3f-cls,.t3f-tab,.t3f-fpill,.t3f-rbtn,.t3f-fbtn,.t3f-eb,.t3f-sw,.t3f-segb,.t3f-pdel,.t3f-ibtn{cursor:pointer;}',
'.t3f-toast,.t3f-dr{backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);}',
'.t3f-qp,.t3f-scroll{backdrop-filter:blur(16px) saturate(180%);-webkit-backdrop-filter:blur(16px) saturate(180%);}',
'.t3f-tt,.t3f-st{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
'.t3f-cls,.t3f-scroll,.t3f-fab,.t3f-fab-btn,.t3f-bk,.t3f-lb-stage,.t3f-lb-nav{display:flex;align-items:center;justify-content:center;}',
'.t3f-ripple{width:40px;height:40px;border-radius:999px;background:rgba(59,130,246,0.28);',
'border:2px solid rgba(59,130,246,0.65);transform:scale(0.55);opacity:1;transition:transform 220ms ease-out,opacity 220ms ease-out;pointer-events:none;z-index:2147483646;}',
'.t3f-toast{top:max(12px,env(safe-area-inset-top,12px));left:50%;transform:translateX(-50%);z-index:2147483646;',
'max-width:min(420px,calc(100vw - 24px));gap:9px;padding:9px 13px;border-radius:14px;background:var(--a);border:1px solid var(--b);box-shadow:var(--c);color:var(--h);}',
'.t3f-dot{width:8px;height:8px;border-radius:999px;flex-shrink:0;display:block;}.t3f-col{min-width:0;flex:1;}',
'.t3f-tt{font-size:12.5px;font-weight:600;line-height:1.3;color:var(--h);}.t3f-st{font-size:11px;margin-top:1px;line-height:1.25;color:var(--i);}',
'.t3f-toast .t3f-tt{font-size:13.5px;font-weight:700;}',
'.t3f-tact{font-size:11px;font-weight:600;padding:3px 8px;border-radius:999px;flex-shrink:0;background:var(--q);color:var(--r);}',
'.t3f-qp{left:16px;bottom:84px;z-index:35;gap:5px;padding:4px 6px;',
'border-radius:12px;overflow-x:auto;scrollbar-width:none;background:var(--v);border:1px solid var(--b);box-shadow:var(--w);}','.t3f-qp::-webkit-scrollbar{display:none;}',
'.t3f-qptog{flex-shrink:0;border:none;border-radius:8px;padding:4px 8px;font-size:11px;font-weight:600;white-space:nowrap;background:var(--q);color:var(--r);}',
'.t3f-qpchip{flex-shrink:0;border-radius:8px;padding:4px 9px;font-size:11.5px;font-weight:500;white-space:nowrap;background:var(--x);border:1px solid var(--f);color:var(--h);}',
'.t3f-qp[data-t3-qp-dock="footer"]{background:transparent;border:none;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;padding:0;border-radius:8px;gap:4px;}',
'.t3f-qp[data-t3-qp-dock="footer"] .t3f-qptog{height:26px;padding:0 8px;border-radius:7px;font-size:11.5px;}',
'.t3f-qp[data-t3-qp-dock="footer"] .t3f-qpchip{height:26px;padding:0 9px;border-radius:7px;font-size:11.5px;background:var(--o);border:1px solid var(--g);}',
'.t3f-qp[data-t3-qp-pos="abs"]{position:absolute;}','.t3f-lb{inset:0;z-index:2147483647;background:rgba(2,6,23,0.92);backdrop-filter:blur(12px);',
'-webkit-backdrop-filter:blur(12px);display:flex;flex-direction:column;touch-action:none;user-select:none;-webkit-user-select:none;}',
'.t3f-lb-top{justify-content:space-between;padding:max(12px,env(safe-area-inset-top,12px)) 16px 10px;color:#F8FAFC;z-index:2;}',
'.t3f-lb-info{font-size:12.5px;font-weight:600;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.12);}.t3f-lb-acts{display:flex;gap:8px;}',
'.t3f-lb-btn{border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.12);color:#F8FAFC;border-radius:999px;padding:5px 11px;font-size:12px;font-weight:600;}',
'.t3f-lb-stage{flex:1;overflow:hidden;position:relative;padding:12px;}',
'.t3f-lb-img{max-width:94vw;max-height:82vh;object-fit:contain;border-radius:6px;transform-origin:center;transition:transform 60ms linear;pointer-events:auto;}',
'.t3f-lb-nav{position:absolute;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:999px;',
'border:1px solid rgba(255,255,255,0.18);background:rgba(15,23,42,0.7);color:#FFF;font-size:18px;font-weight:600;}',
'.t3f-scroll{right:60px;bottom:118px;width:38px;height:38px;border-radius:999px;z-index:2147483638;',
'display:none;background:var(--y);border:1px solid var(--b);color:var(--h);box-shadow:var(--z);}',
'.t3f-fab{z-index:2147483640;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none;',
'transition:left 200ms cubic-bezier(0.2,0.8,0.2,1),top 200ms cubic-bezier(0.2,0.8,0.2,1);}','.t3f-fab.drag{transition:none;}',
'.t3f-cap{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:30px;padding:0 10px;border-radius:999px;',
'border:1px solid rgba(255,255,255,0.18);background:rgba(15,23,42,0.88);color:#F8FAFC;box-shadow:0 6px 20px rgba(0,0,0,0.28);',
'backdrop-filter:blur(16px) saturate(160%);-webkit-backdrop-filter:blur(16px) saturate(160%);cursor:pointer;margin:0;}',
'.t3f-fab[data-t3-orient="v"] .t3f-cap{flex-direction:column;width:34px;height:auto;padding:8px 4px;gap:6px;border-radius:17px;}',
'.t3f-cap-item{display:inline-flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums;transition:opacity 160ms ease;}','.t3f-cap-item.dim{opacity:0.38;}',
'.t3f-fab[data-t3-orient="v"] .t3f-cap-item{gap:3px;}','.t3f-cap-dot{width:6px;height:6px;border-radius:999px;flex-shrink:0;display:block;}',
'.t3f-cap-num{font-size:11px;font-weight:700;line-height:1;letter-spacing:-0.02em;color:#F8FAFC;}','.t3f-fab[data-t3-orient="v"] .t3f-cap-num{font-size:10.5px;}',
'.t3f-cap-sep{width:1px;height:11px;background:rgba(255,255,255,0.16);flex-shrink:0;}','.t3f-fab[data-t3-orient="v"] .t3f-cap-sep{width:14px;height:1px;}',
'.t3f-bk{inset:0;padding:16px;background:var(--d);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);transition:opacity 160ms ease;opacity:0;}',
'.t3f-dr{width:min(512px,calc(100vw - 24px));max-height:calc(100vh - 32px);overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;border-radius:18px;',
'background:var(--a);border:1px solid var(--b);box-shadow:var(--c);color:var(--h);transition:transform 180ms cubic-bezier(0.2,0.8,0.2,1),opacity 160ms ease;transform:scale(0.96);opacity:0;}',
'.t3f-dr-in{padding:12px 15px 11px;}.t3f-hd{justify-content:space-between;gap:10px;margin-bottom:8px;}.t3f-hd-l{gap:7px;min-width:0;}',
'.t3f-ht{font-size:15.5px;font-weight:700;letter-spacing:-0.01em;color:var(--h);}',
'.t3f-tag{font-size:10.5px;font-weight:600;padding:1px 7px;border-radius:999px;line-height:1.4;background:var(--q);color:var(--r);border:1px solid var(--s);}',
'.t3f-cls{width:28px;height:28px;border-radius:999px;border:none;display:inline-flex;flex-shrink:0;background:var(--o);color:var(--i);}',
'.t3f-tabs{display:grid;grid-template-columns:repeat(3,1fr);padding:3px;border-radius:11px;gap:3px;margin-bottom:8px;background:var(--m);border:1px solid var(--g);}',
'.t3f-tab{border:none;border-radius:8px;padding:6px 8px;font-size:12px;transition:all 150ms ease;background:transparent;color:var(--i);font-weight:500;white-space:nowrap;}',
'.t3f-tab.on{background:var(--n);color:var(--h);font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,0.12);}',
'.t3f-note{font-size:11.5px;line-height:1.4;padding:6px 10px;border-radius:9px;margin-bottom:8px;background:var(--q);border:1px solid var(--s);color:var(--r);}',
'.t3f-fgrid,.t3f-chips,.t3f-pwrap{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;}.t3f-pwrap{margin-bottom:8px;}',
'.t3f-fpill{border:none;border-radius:999px;padding:4px 9px;font-size:11px;font-weight:600;background:var(--o);color:var(--i);}.t3f-fpill.on{background:var(--ad);color:#FFF;}',
'.t3f-card,.t3f-list{background:var(--e);border:1px solid var(--f);border-radius:13px;overflow:hidden;margin-bottom:8px;}',
'.t3f-list{max-height:300px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;margin-bottom:9px;}.t3f-empty{padding:24px 12px;text-align:center;font-size:12px;color:var(--i);}',
'.t3f-rbtn{width:100%;gap:9px;padding:9px 12px;background:transparent;border:none;text-align:left;}','.t3f-rhead{display:flex;align-items:center;gap:6px;min-width:0;}',
'.t3f-rproj{font-size:15px;font-weight:700;line-height:1.3;letter-spacing:-0.01em;color:var(--h);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:0 1 auto;}',
'.t3f-rstat{font-size:10.5px;font-weight:600;line-height:1.25;padding:1.5px 6px;border-radius:999px;flex-shrink:0;white-space:nowrap;background:var(--o);color:var(--i);}',
'.t3f-rstat.run{background:rgba(59,130,246,0.12);color:var(--r);}.t3f-rstat.wait{background:rgba(124,58,237,0.12);color:#6D28D9;}[data-t3-dark="1"] .t3f-rstat.wait{background:rgba(139,92,246,0.2);color:#C4B5FD;}.t3f-rstat.ok{background:rgba(34,197,94,0.12);color:#15803D;}[data-t3-dark="1"] .t3f-rstat.ok{color:#86EFAC;}',
'.t3f-rstat.warn{background:rgba(245,158,11,0.14);color:#B45309;}[data-t3-dark="1"] .t3f-rstat.warn{color:#FCD34D;}',
'.t3f-rstat.err{background:rgba(239,68,68,0.14);color:#DC2626;}[data-t3-dark="1"] .t3f-rstat.err{color:#FCA5A5;}',
'.t3f-rsub{font-size:12px;margin-top:2px;line-height:1.3;color:var(--i);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
'.t3f-rbtn.div,.t3f-row.div{border-top:1px solid var(--g);}.t3f-hk{font-size:10px;font-weight:600;padding:2px 6px;border-radius:6px;flex-shrink:0;background:var(--o);color:var(--i);}',
'.t3f-acts{display:flex;gap:7px;}',
'.t3f-fbtn{flex:1;height:34px;border-radius:10px;font-size:12px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:5px;background:var(--aa);border:1px solid var(--ab);color:var(--ac);}',
'.t3f-fbtn.pri{background:var(--ad);border-color:var(--ae);color:#FFF;}.t3f-icw{display:inline-flex;align-items:center;justify-content:center;}',
'.t3f-chip{font-size:10.5px;font-weight:500;padding:3px 8px;border-radius:999px;display:inline-flex;align-items:center;gap:4px;background:var(--o);color:var(--i);}',
'.t3f-chip.b{background:rgba(59,130,246,0.12);color:var(--r);}.t3f-chip.g{background:rgba(34,197,94,0.12);color:#15803D;}[data-t3-dark="1"] .t3f-chip.g{color:#86EFAC;}',
'.t3f-chip.a{background:rgba(245,158,11,0.13);color:#B45309;}[data-t3-dark="1"] .t3f-chip.a{color:#FCD34D;}.t3f-cdot{width:6px;height:6px;border-radius:999px;display:block;}',
'.t3f-gh{font-size:11px;font-weight:600;color:var(--i);margin:0 0 4px 4px;}.t3f-row{justify-content:space-between;gap:8px;padding:6.5px 11px;}',
'.t3f-c2{display:grid;grid-template-columns:1fr 1fr;}@media(max-width:500px){.t3f-c2{grid-template-columns:1fr;}}',
'.t3f-c2 .t3f-row{padding:7px 10px;}.t3f-c2 .t3f-row.odd{border-left:1px solid var(--g);}',
'@media(max-width:500px){.t3f-c2 .t3f-row.odd{border-left:none;border-top:1px solid var(--g);}}',
'.t3f-rt{font-size:12px;font-weight:600;line-height:1.25;color:var(--h);}.t3f-rd{font-size:10px;margin-top:1px;line-height:1.25;color:var(--i);}',
'.t3f-eb{border:none;border-radius:7px;padding:2px 6px;font-size:10.5px;font-weight:600;flex-shrink:0;background:var(--o);color:var(--p);}',
'.t3f-sw{width:38px;height:22px;border-radius:999px;padding:2px;border:none;display:inline-flex;position:relative;flex-shrink:0;transition:background-color 180ms ease;background:var(--l);}',
'.t3f-sw.on{background:var(--k);}',
'.t3f-thm{width:18px;height:18px;border-radius:999px;background:#FFF;box-shadow:0 1px 3px rgba(0,0,0,0.22);display:block;pointer-events:none;transition:transform 180ms cubic-bezier(0.2,0.8,0.2,1);transform:translateX(0);}',
'.t3f-sw.on .t3f-thm{transform:translateX(16px);}','.t3f-segb{border:none;border-radius:6px;padding:3px 8px;font-size:11px;background:transparent;color:var(--i);font-weight:500;}',
'.t3f-segb.on{background:var(--n);color:var(--h);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,0.12);}',
'.t3f-pe{padding:9px 12px;border-top:1px solid var(--g);background:var(--u);}',
'.t3f-pchip{gap:4px;font-size:11px;padding:3px 7px;border-radius:7px;background:var(--n);border:1px solid var(--f);color:var(--h);}',
'.t3f-pdel{border:none;background:transparent;color:#EF4444;font-weight:700;padding:0 2px;font-size:12px;}.t3f-prow{display:flex;gap:5px;}',
'.t3f-inp{flex:1;min-width:0;border-radius:8px;padding:5px 8px;font-size:11.5px;border:1px solid var(--f);background:var(--t);color:var(--h);}',
'.t3f-ibtn{border:none;border-radius:8px;padding:5px 9px;font-size:11px;font-weight:600;background:var(--o);color:var(--p);}.t3f-ibtn.pri{background:#2563EB;color:#FFF;}',
'.t3f-bbox{background:var(--e);border:1px solid var(--f);border-radius:12px;padding:9px 11px;margin-bottom:10px;}',
'.t3f-ta{width:100%;height:68px;border-radius:8px;padding:6px 8px;font-size:10.5px;font-family:monospace;border:1px solid var(--f);background:var(--t);color:var(--h);}',
'.t3f-brow{display:flex;gap:6px;margin-top:6px;}.t3f-hint{margin-top:9px;text-align:center;font-size:10.5px;line-height:1.35;color:var(--j);}',
'.t3f-qtop{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;}',
'.t3f-qsum{font-size:11.5px;color:var(--i);flex:1;min-width:140px;}','.t3f-qctrl{display:flex;align-items:center;gap:6px;}',
'.t3f-qseg{display:inline-flex;padding:2px;border-radius:8px;background:var(--m);border:1px solid var(--g);}','.t3f-qhd{display:flex;align-items:center;gap:7px;padding:9px 12px;}',
'.t3f-qblk{padding:9px 12px 10px;border-top:1px solid var(--g);}','.t3f-qblk.first{border-top:none;}',
'.t3f-qrow{display:flex;align-items:center;justify-content:space-between;gap:8px;}',
'.t3f-qpill{font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px;font-variant-numeric:tabular-nums;flex-shrink:0;}',
'.t3f-qpill.ok{background:rgba(34,197,94,0.14);color:#15803D;}.t3f-qpill.warn{background:rgba(245,158,11,0.15);color:#B45309;}.t3f-qpill.bad{background:rgba(239,68,68,0.15);color:#DC2626;}',
'[data-t3-dark="1"] .t3f-qpill.ok{color:#86EFAC;}[data-t3-dark="1"] .t3f-qpill.warn{color:#FCD34D;}[data-t3-dark="1"] .t3f-qpill.bad{color:#FCA5A5;}',
'.t3f-qchips{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px;}',
'.t3f-qchip{font-size:10px;font-weight:600;padding:2px 6px;border-radius:6px;background:var(--o);color:var(--p);}',
'.t3f-qwin{margin-top:6px;}.t3f-qwl{display:flex;justify-content:space-between;gap:8px;font-size:10.5px;margin-bottom:3px;font-variant-numeric:tabular-nums;}',
'.t3f-qtrk{height:5px;border-radius:999px;background:var(--g);overflow:hidden;}.t3f-qbar{height:100%;border-radius:999px;transition:width 180ms ease;}',
'.t3f-qwarn{margin:7px 11px;padding:6px 9px;border-radius:7px;font-size:11px;background:rgba(245,158,11,0.13);border:1px solid rgba(245,158,11,0.35);color:#B45309;}',
'[data-t3-dark="1"] .t3f-qwarn{color:#FCD34D;}','.t3f-qmuted{padding:8px 12px;font-size:11px;color:var(--i);border-top:1px solid var(--g);}'
].join('');function $4(){_gv(_f1,_ig,true);}
function _i(el,_ea){if(el)el.setAttribute('data-t3-dark',_ea?'1':'0');return el;}
function mk(tag,cls,txt,_t){var el=doc.createElement(tag);if(cls)el.setAttribute('class',cls);if(txt!==undefined&&txt!==null)el.textContent=txt;if(_t)_t.appendChild(el);return el;}
function __(){var _t=doc.head||doc.documentElement;if(!_t)return;var _b=doc.getElementById(_6);if(!st.config.litongTheme){if(_b&&_b.parentNode)_b.parentNode.removeChild(_b);
if(st.cssObserver){try{st.cssObserver.disconnect();}catch(_){}
st.cssObserver=null;}
return;}
if(!_b){_b=doc.createElement('style');_b.id=_6;}
if(_b.textContent!==_ee)_b.textContent=_ee;if(_b.parentNode!==_t||_t.lastElementChild!==_b){_t.appendChild(_b);}
if(!st.cssObserver&&typeof MutationObserver!=='undefined'){st.cssObserver=new MutationObserver(function(){if(!st.config.litongTheme)return;var cur=doc.getElementById(_6);
var p=doc.head||doc.documentElement;if(!cur||!p||p.lastElementChild===cur)return;var now=Date.now();if(now-st.cssMoveWindowStart>1000){st.cssMoveWindowStart=now;st.cssMoveCount=0;}
if(st.cssMoveCount>=8)return;st.cssMoveCount+=1;p.appendChild(cur);});st.cssObserver.observe(_t,{childList:true});}
}
var _eF=['[data-slot="sidebar"] [data-sidebar-row],','[data-slot="sidebar"] [data-sidebar-row] *:not(input):not(textarea):not([contenteditable="true"]),',
'[data-slot="sidebar"] [role="option"],','[data-slot="sidebar"] [role="option"] *:not(input):not(textarea):not([contenteditable="true"]) {',
'  -webkit-touch-callout: none !important;','  -webkit-user-select: none !important;','  user-select: none !important;','}','[data-slot="sidebar"] input,',
'[data-slot="sidebar"] textarea,','[data-slot="sidebar"] [contenteditable="true"] {','  -webkit-touch-callout: default !important;','  -webkit-user-select: text !important;',
'  user-select: text !important;','}'
].join('\n');function _bl(){_gv(_aZ,_eF,st.config.longPressContextMenu);}
function _aB(e){return(e&&typeof e.pointerId==='number')?e.pointerId:0;}
function _cy(el){if(!el||el.nodeType!==1)return false;var tag=el.tagName?el.tagName.toUpperCase():'';if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return true;
if(el.isContentEditable)return true;if(typeof el.getAttribute==='function'){var ce=el.getAttribute('contenteditable');if(ce===''||ce==='true'||ce==='plaintext-only')return true;}
return false;}
function _cb(el){if(!el||el.nodeType!==1)return false;if(typeof el.getAttribute==='function'){if(el.getAttribute('data-t3-focus-ui')==='true')return true;
if(el.getAttribute('role')==='menu')return true;}
if(el.classList&&typeof el.classList.contains==='function'&&el.classList.contains('dropdown-glass')){return true;}
return false;}
function _fp(el){var cur=(el&&el.nodeType===3)?el.parentNode:el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('.dropdown-glass, [role="menu"]'))return true;
}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(_cb(cur)&&(!cur.getAttribute||cur.getAttribute('data-t3-focus-ui')!=='true'))return true;cur=cur.parentNode;}
return false;}
function _by(el){if(!el)return false;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];if(k.indexOf('__reactProps$')===0){var _hM=el[k];
if(_hM&&typeof _hM.onContextMenu==='function')return true;}
}
}catch(_){}
return false;}
function _ek(el){var cur=el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('[data-slot="sidebar"]'))return true;}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(typeof cur.getAttribute==='function'&&cur.getAttribute('data-slot')==='sidebar')return true;cur=cur.parentNode;}
return false;}
function _cz(_hm){var el=_hm;if(el&&el.nodeType===3)el=el.parentNode;if(!el||el.nodeType!==1)return null;var _cV=el;while(_cV&&_cV!==document&&_cV!==doc.documentElement){
if(_cy(_cV)||_cb(_cV))return null;_cV=_cV.parentNode;}
var cur=el;while(cur&&cur!==document&&cur!==doc.body&&cur!==doc.documentElement&&cur.id!=='root'){if(typeof cur.oncontextmenu==='function')return cur;if(_by(cur))return cur;
if(typeof cur.getAttribute==='function'){if(cur.getAttribute('data-sidebar-row')!==null)return cur;if(cur.getAttribute('role')==='option'&&_ek(cur))return cur;
if(cur.getAttribute('data-thread-item')!==null||cur.getAttribute('data-testid')==='sidebar-project-folder'){if(typeof cur.querySelector==='function'){
var row=cur.querySelector('[data-sidebar-row]');if(row)return row;}
}
}
cur=cur.parentNode;}
return null;}
function _a0(x,y){if(!document||!doc.body||typeof doc.createElement!=='function')return;try{$4();var _bm=mk('div','t3f-ripple');_bm.setAttribute('data-t3-focus-ui','true');
_bm.style.cssText='left:'+Math.round(x-20)+'px;top:'+Math.round(y-20)+'px;';doc.body.appendChild(_bm);var _cA=function(){_bm.style.transform='scale(1.15)';_bm.style.opacity='0';};
if(typeof requestAnimationFrame==='function')requestAnimationFrame(_cA);else setTimeout(_cA,16);setTimeout(function(){if(_bm.parentNode)_bm.parentNode.removeChild(_bm);},260);
}catch(_){}
}
function $e(){var lp=st.longPress;if(lp.timer){clearTimeout(lp.timer);lp.timer=null;}
lp.pointerId=null;lp.rawTarget=null;lp.target=null;}
function _bn(){var lp=st.longPress;lp.timer=null;if(!st.config.longPressContextMenu||!lp.target||lp.target.isConnected===false){$e();return;}
var target=lp.target;var rawTarget=(lp.rawTarget&&lp.rawTarget.isConnected!==false)?lp.rawTarget:target;var _iI=(lp.pointerId!==null)?lp.pointerId:0;
var _h3=lp.pointerType||'touch';var clientX=lp.lastX;var clientY=lp.lastY;var screenX=lp.screenX;var screenY=lp.screenY;lp.triggered=true;lp.suppressNativeCtxUntil=Date.now()+900;
if(typeof PointerEvent==='function'&&rawTarget&&typeof rawTarget.dispatchEvent==='function'){lp.ignoringSyntheticCancel=true;try{
rawTarget.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,cancelable:true,composed:true,pointerId:_iI,pointerType:_h3,isPrimary:true
}));}catch(_){}finally{lp.ignoringSyntheticCancel=false;}
}
try{var sel=(typeof window.getSelection==='function')?window.getSelection():null;if(sel&&sel.rangeCount>0&&typeof sel.removeAllRanges==='function')sel.removeAllRanges();}catch(_){}
var _el=false;lp.dispatchingSynthetic=true;try{var _em=null;if(typeof MouseEvent==='function'){_em=new MouseEvent('contextmenu',{bubbles:true,cancelable:true,composed:true,view:$c,
button:2,buttons:2,clientX:clientX,clientY:clientY,screenX:screenX,screenY:screenY
});}else if(document&&typeof doc.createEvent==='function'){_em=doc.createEvent('MouseEvents');_em.initMouseEvent('contextmenu',true,true,$c,0,screenX,screenY,clientX,clientY,
false,false,false,false,2,null
);}
if(_em&&typeof target.dispatchEvent==='function'){target.dispatchEvent(_em);_el=true;}
}catch(_){}finally{lp.dispatchingSynthetic=false;}
if(_el){lp.triggerCount+=1;_a0(clientX,clientY);try{if(typeof navigator!=='undefined'&&typeof navigator.vibrate==='function')navigator.vibrate(15);}catch(_){}
$a();}
}
function _bN(){var lp=st.longPress;if(lp.installed||typeof window==='undefined'||typeof window.addEventListener!=='function')return;lp.installed=true;
window.addEventListener('pointerdown',function(e){if(!st.config.longPressContextMenu)return;if(e.isPrimary===false){$e();return;}
lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;$e();if(e.pointerType==='mouse')return;
if(typeof e.button==='number'&&e.button!==0)return;var target=_cz(e.target);if(!target)return;lp.pointerId=_aB(e);lp.pointerType=e.pointerType||'touch';
lp.rawTarget=(e.target&&e.target.nodeType===3)?e.target.parentNode:e.target;lp.target=target;lp.startX=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:0;
lp.startY=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:0;lp.lastX=lp.startX;lp.lastY=lp.startY;
lp.screenX=(typeof e.screenX==='number'&&Number.isFinite(e.screenX))?e.screenX:lp.startX;lp.screenY=(typeof e.screenY==='number'&&Number.isFinite(e.screenY))?e.screenY:lp.startY;
lp.timer=setTimeout(_bn,_fa);},true);window.addEventListener('pointermove',function(e){if(!lp.timer||_aB(e)!==lp.pointerId)return;
var cx=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:lp.lastX;var cy=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:lp.lastY;lp.lastX=cx;
lp.lastY=cy;if(typeof e.screenX==='number'&&Number.isFinite(e.screenX))lp.screenX=e.screenX;if(typeof e.screenY==='number'&&Number.isFinite(e.screenY))lp.screenY=e.screenY;
if(Math.hypot(cx-lp.startX,cy-lp.startY)>_de)$e();},true);window.addEventListener('pointerup',function(e){if(lp.pointerId===null||_aB(e)!==lp.pointerId)return;if(lp.triggered){
if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$e();},true);window.addEventListener('pointercancel',function(e){if(lp.ignoringSyntheticCancel)return;if(lp.pointerId===null||_aB(e)!==lp.pointerId)return;if(lp.triggered){
lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$e();},true);window.addEventListener('touchstart',function(e){if(!st.config.longPressContextMenu)return;if(e.touches&&e.touches.length>1)$e();else if(!lp.triggered){
lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
},{capture:true,passive:true});window.addEventListener('touchend',function(e){if(!st.config.longPressContextMenu)return;if(lp.triggered||Date.now()<lp.suppressTouchEndUntil){
if(e.cancelable!==false&&typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=0;}
},{capture:true,passive:false});window.addEventListener('scroll',function(){if(lp.timer)$e();},{capture:true,passive:true});window.addEventListener('contextmenu',function(e){
if(!lp.dispatchingSynthetic&&(lp.triggered||Date.now()<lp.suppressNativeCtxUntil)){if(typeof e.preventDefault==='function')e.preventDefault();
if(typeof e.stopPropagation==='function')e.stopPropagation();if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();}
},true);['click','mousedown','mouseup'].forEach(function(_hn){window.addEventListener(_hn,function(e){if(Date.now()<lp.suppressClickUntil&&!_fp(e.target)){
if(typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();
if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();if(_hn==='click')lp.suppressClickUntil=0;}
},true);});}
function _F(){var lp=st.longPress;_bl();if(!st.config.longPressContextMenu){$e();lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
$a();}
var _fc=2500;var _bY=2000;var _do=35;function $S(v){if(typeof v==='number')return Number.isFinite(v)?v:0;if(typeof v==='string'){var _G=v.trim();if(!_G)return 0;
if(/^\d+$/.test(_G)){var num=Number(_G);return Number.isFinite(num)?num:0;}
var $h=Date.parse(_G);return Number.isFinite($h)?$h:0;}
return 0;}
function _dp(raw){if(!raw||typeof raw!=='object')return'';if(raw.latestRun&&typeof raw.latestRun==='object'){return String(raw.latestRun.runId||raw.latestRun.id||'');}
return String(raw.latestRunId||raw.runId||'');}
function _eG(raw,pendingCount){var completedAtMs=0,runStatus='';
function res(b,r,k,ls){return{bucket:b,reason:r||'',attentionKey:k||'',completedAtMs:completedAtMs,latestRunStatus:ls!==undefined?ls:runStatus};}
if(!raw||typeof raw!=='object')return res('idle');var rt=(raw.runtime&&typeof raw.runtime==='object')?raw.runtime:null;var rts=String((rt&&rt.status)||'').toLowerCase();
var _iO=String((rt&&rt.lastErrorClass)||'').toLowerCase();var lt=(raw.latestRun&&typeof raw.latestRun==='object')?raw.latestRun:null;
runStatus=String((lt&&(lt.status||lt.state||lt.phase))||raw.runStatus||raw.status||raw.phase||'').toLowerCase();var runId=_dp(raw);
completedAtMs=Math.max($S(lt&&lt.completedAt),$S(raw.completedAt));var _cB=$S(raw.lastVisitedAt);
var _iP=Boolean(completedAtMs>0&&runStatus!=='interrupted'&&runStatus!=='cancelled'&&_cB>0&&completedAtMs>_cB);
var _hu=runStatus==='failed'&&(_cB<=0||completedAtMs<=0||completedAtMs>_cB);var _iQ=String(raw.attentionReason||raw.blockedReason||raw.error||'').toLowerCase();
var _cC=Number(pendingCount||raw.pendingRequestCount||raw.pendingApprovalCount||0);if(Array.isArray(raw.pendingRequests))_cC=Math.max(_cC,raw.pendingRequests.length);
if(Array.isArray(raw.pendingApprovals))_cC=Math.max(_cC,raw.pendingApprovals.length);var sub=String(raw.pendingSubagentRequest||'').toLowerCase();
if(raw.hasPendingApprovals===true||sub==='approval'||raw.needsApproval===true||runStatus==='approval'||runStatus==='needs_approval'||_cC>0)return res('attention','approval','approval:'+(runId||_cC||'1'));
if(raw.hasPendingUserInput===true||sub==='user_input'||raw.needsInput===true||runStatus==='input'||runStatus==='needs_input'||(!rt&&!lt&&String(raw.status||'').toLowerCase()==='waiting'))return res('attention','input','input:'+(runId||'1'));
if(Number(raw.pendingGuestMessageCount||0)>0||runStatus==='request')return res('attention','request','request:'+Number(raw.pendingGuestMessageCount||1));
if((rts==='failed'&&_iO==='usage_limit')||runStatus==='limited')return res('attention','limited','limited:'+(runId||'1'));
if(rts==='failed'||raw.hasError===true||_iQ==='failed'||(/^(?:failed|error|errored)$/.test(runStatus)&&(_hu||!rt)))return res('attention','failed','failed:'+(runId||completedAtMs||'1'));
if(/^(?:preparing|queued|starting|running|waiting)$/.test(rts)||/^(?:preparing|queued|starting|running|working|waiting_for_children)$/.test(runStatus)||raw.isRunning===true||raw.running===true||raw.remoteWorking===true)
return res('running',(rts==='running'&&raw.blockedOnThreadWait===true)?'waiting':(rts||runStatus||'running'));
if(!raw.hasPendingUserInput&&raw.interactionMode==='plan'&&raw.hasActionableProposedPlan===true)return res('attention','plan','plan:'+(runId||'1'));
if((runStatus==='completed'&&_iP)||(!rt&&!lt&&completedAtMs===0&&_cB===0&&/^(?:completed|done|succeeded)$/.test(runStatus))||raw.unread===true||raw.hasUnread===true||Number(raw.unreadCount||0)>0)return res('completed','completed','',runStatus||'completed');
return res('idle');}
function _cD(envId,threadId){if(envId&&threadId)return'/'+encodeURIComponent(envId)+'/'+encodeURIComponent(threadId);if(threadId)return'/'+encodeURIComponent(threadId);return'';}
function _4(val){if(!val)return[];if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;if(!val)return[];if(Array.isArray(val))return val;
if(typeof Symbol!=='undefined'&&Symbol.iterator&&typeof val[Symbol.iterator]==='function'){var _eH=[];try{for(var entry of val){
if(Array.isArray(entry)&&entry.length===2&&entry[1]&&typeof entry[1]==='object')_eH.push(entry[1]);else _eH.push(entry);}
return _eH;}catch(_){}
}
if(val instanceof Map||(typeof val.forEach==='function'&&typeof val.size==='number')){var arr=[];val.forEach(function(item){arr.push(item);});return arr;}
if(typeof val==='object')return Object.keys(val).map(function(k){return val[k];});return[];}
function _cE(val){var set=Object.create(null);if(!val)return set;if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;try{
if(val&&typeof val.forEach==='function')val.forEach(function(k){set[String(k)]=true;});else if(Array.isArray(val)){for(var i=0;i<val.length;i++)set[String(val[i])]=true;}
}catch(_){}
return set;}
function _H(item){if(!item||typeof item!=='object'||typeof item.id!=='string')return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item||'cwd'in item)return true;if((typeof item.title==='string'||typeof item.name==='string')&&
!('projectId'in item)&&!('latestRun'in item)&&!('runtime'in item)&&!('archivedAt'in item)&&!('threadId'in item)&&!('status'in item)&&!('isRunning'in item)
)return true;return false;}
function _cW(item){if(!item||typeof item!=='object')return false;if(_H(item))return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item)return false;var _iJ=typeof item.id==='string'||typeof item.threadId==='string';
if(!_iJ)return false;return('projectId'in item||'latestRun'in item||'runtime'in item||'hasPendingApprovals'in item||'hasPendingUserInput'in item||'archivedAt'in item||
'lastVisitedAt'in item||'pendingGuestMessageCount'in item||'status'in item||'phase'in item||'isRunning'in item||'unread'in item||'hasUnread'in item||'unreadCount'in item
);}
function _R(registry,atom,result){try{var val=registry.get(atom);var entries=_4(val);if(entries.length===0)return;var _gB=entries[0];if(!result.projectsAtom&&_H(_gB)){
result.projectsAtom=atom;return;}
if(!result.threadsAtom&&_cW(_gB)){result.threadsAtom=atom;if(!result.source)result.source='duck-node';return;}
if(!result.pendingAtom&&val instanceof Map&&entries.length>0&&Array.isArray(_gB)){result.pendingAtom=atom;}
}catch(_){}
}
function _cX($I,result){if(!$I||typeof $I!=='object')return;if('visibleThreadShellsAtom'in $I&&_c($I.visibleThreadShellsAtom)){result.threadsAtom=$I.visibleThreadShellsAtom;
result.source='entities-visible';}else if('threadShellsAtom'in $I&&_c($I.threadShellsAtom)&&result.source!=='entities-visible'){result.threadsAtom=$I.threadShellsAtom;
result.source='entities-all';}
if('projectsAtom'in $I&&_c($I.projectsAtom))result.projectsAtom=$I.projectsAtom;
if('hiddenThreadKeysAtom'in $I&&_c($I.hiddenThreadKeysAtom))result.hiddenKeysAtom=$I.hiddenThreadKeysAtom;
if('delegatedUnderParentAtom'in $I&&_c($I.delegatedUnderParentAtom))result.delegatedAtom=$I.delegatedUnderParentAtom;}
async function _dq(registry,$8){var $E={threadsAtom:null,projectsAtom:null,hiddenKeysAtom:null,delegatedAtom:null,pendingAtom:null,source:''};
if(registry&&registry.nodes instanceof Map){registry.nodes.forEach(function(_,_O){if(!_c(_O))return;var lbl=Array.isArray(_O.label)?String(_O.label[0]||''):'';
if(lbl==='environment-visible-thread-shell-list'||lbl==='visibleThreadShells'){$E.threadsAtom=_O;$E.source='entities-visible';
}else if((lbl==='environment-thread-shell-list'||lbl==='threadShells')&&$E.source!=='entities-visible'){$E.threadsAtom=_O;$E.source='entities-all';
}else if(lbl==='environment-hidden-thread-keys'){$E.hiddenKeysAtom=_O;}else if(lbl==='environment-delegated-under-parent'){$E.delegatedAtom=_O;
}else if(lbl==='projects'&&!$E.projectsAtom){$E.projectsAtom=_O;}
});}
if($E.threadsAtom&&$E.projectsAtom&&$E.source==='entities-visible')return $E;var _gC=/\/assets\/(?:entities|runtime)-[^/?#]+\.js(?:[?#]|$)/i;for(var i=0;i<$8.length;i++){
var url=$8[i];if(!_gC.test(url))continue;try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++)_cX(mod[keys[k]],$E);
if(!$E.threadsAtom||!$E.projectsAtom){for(var j=0;j<keys.length;j++){var _d3=mod[keys[j]];if(_c(_d3))_R(registry,_d3,$E);else if(_d3&&typeof _d3==='object'){
var _a7=Object.keys(_d3);for(var s=0;s<_a7.length;s++){if(_c(_d3[_a7[s]]))_R(registry,_d3[_a7[s]],$E);}
}
}
}
}catch(_){}
}
if($E.threadsAtom&&$E.projectsAtom)return $E;if(registry&&registry.nodes instanceof Map){registry.nodes.forEach(function(_,_O){if(_c(_O))_R(registry,_O,$E);});}
return $E;}
function _cm(){var items=[];try{var _dH=doc.querySelectorAll('a[href]');var _$=Object.create(null);for(var i=0;i<_dH.length;i++){var a=_dH[i];var href=a.getAttribute('href')||'';
var m=href.match(/^\/([^/?#]+)\/([^/?#]+)(?:[?#]|$)/);if(!m)continue;var envId=decodeURIComponent(m[1]);var threadId=decodeURIComponent(m[2]);
if(envId==='assets'||envId==='settings'||envId==='api')continue;var key=envId+':'+threadId;if(_$[key])continue;_$[key]=true;
var title=(a.textContent||'').replace(/\s+/g,' ').trim();if(!title)continue;var cls=(a.className||'')+' '+(a.innerHTML||'');var bucket='idle';var reason='';
if(/animate-spin|spinner|running|text-sky-|bg-sky-/i.test(cls)){bucket='running';reason='running';}
else if(/failed|destructive|error|red-|amber-|approval|waiting/i.test(cls)){bucket='attention';reason=/failed|error|red-/i.test(cls)?'failed':'input';}
items.push({id:threadId,environmentId:envId,title:title.slice(0,80),projectName:'',bucket:bucket,reason:reason,attentionKey:bucket==='attention'?(reason+':dom'):'',
completedAtMs:0,latestRunStatus:'',routePath:'/'+m[1]+'/'+m[2],updatedAt:Date.now()-i*1000,runId:''
});}
}catch(_){}
return items;}
function _I(_0,_ao,$5,_fg,_ed){var _aO=Object.create(null);for(var p=0;p<_ao.length;p++){var _J=_ao[p];if(_J&&typeof _J.id==='string'){var _dr=String(_J.title||_J.name||'').trim();
if(_dr){_aO[_J.id]=_dr;if(_J.environmentId)_aO[String(_J.environmentId)+':'+_J.id]=_dr;}
}
}
var _ds=_cE(_fg);var _bZ=_cE(_ed);var _bz=Object.create(null);if($5 instanceof Map){$5.forEach(function(val,key){var count=Array.isArray(val)?val.length:Number(val||0);
if(key&&count>0)_bz[String(key)]=count;});}else if($5&&typeof $5==='object'){Object.keys($5).forEach(function(key){
var count=Array.isArray($5[key])?$5[key].length:Number($5[key]||0);if(count>0)_bz[String(key)]=count;});}
var _en=Date.now();var _u=[];for(var i=0;i<_0.length;i++){var t=_0[i];if(!t||typeof t!=='object'||_H(t))continue;if(t.archived===true||t.deleted===true)continue;
if(t.archivedAt!==null&&t.archivedAt!==undefined&&t.archivedAt!=='')continue;if(t.deletedAt!==null&&t.deletedAt!==undefined&&t.deletedAt!=='')continue;
if(t.settledOverride==='settled'||t.settled===true)continue;if(t.snoozedUntil&&$S(t.snoozedUntil)>_en)continue;var id=String(t.id||t.threadId||'');if(!id)continue;
var envId=String(t.environmentId||t.envId||'');if(_ds[envId+'\u0000'+id]||_ds[envId+':'+id]||_ds[id])continue;if(_bZ[envId+'\u0000'+id]||_bZ[envId+':'+id]||_bZ[id])continue;
var _eo=String(t.projectId||'');var title=String(t.title||t.name||'未命名会话').trim();var cls=_eG(t,_bz[id]||0);var updatedAt=Math.max(
$S(t.updatedAt),$S(t.lastActivityAt),$S(t.latestUserMessageAt),$S(t.latestRun&&(t.latestRun.completedAt||t.latestRun.startedAt||t.latestRun.requestedAt)),
$S(t.runtime&&t.runtime.updatedAt),$S(t.createdAt),0
);var _hv=String(t.projectName||(_eo&&envId&&_aO[envId+':'+_eo])||(_eo&&_aO[_eo])||''
);_u.push({id:id,environmentId:envId,title:title.slice(0,96),projectName:_hv.slice(0,48),bucket:cls.bucket,reason:cls.reason,attentionKey:cls.attentionKey,
completedAtMs:cls.completedAtMs,latestRunStatus:cls.latestRunStatus,routePath:_cD(envId,id),updatedAt:updatedAt,runId:_dp(t)
});}
var _ep={attention:0,running:1,completed:2,idle:3};_u.sort(function(a,b){var wa=_ep[a.bucket]!==undefined?_ep[a.bucket]:4;var wb=_ep[b.bucket]!==undefined?_ep[b.bucket]:4;
if(wa!==wb)return wa-wb;return(b.updatedAt||0)-(a.updatedAt||0);});var attentionCount=0;var runningCount=0;var completedCount=0;for(var n=0;n<_u.length;n++){
if(_u[n].bucket==='attention')attentionCount+=1;else if(_u[n].bucket==='running')runningCount+=1;else if(_u[n].bucket==='completed')completedCount+=1;}
return{attentionCount:attentionCount,runningCount:runningCount,completedCount:completedCount,totalCount:_u.length,threads:_u.slice(0,40)
};}
function _eI(kind){if(!st.config.radarSound)return;try{var Ctx=$c.AudioContext||$c.webkitAudioContext||(typeof AudioContext!=='undefined'?AudioContext:null);if(!Ctx)return;
var ctx=new Ctx();var now=ctx.currentTime;var _hN=(kind==='failed')?[520,420]:(kind==='attention'?[660,880]:[587,784]);for(var i=0;i<_hN.length;i++){var osc=ctx.createOscillator();
var gain=ctx.createGain();osc.type='sine';osc.frequency.value=_hN[i];var t0=now+i*0.11;gain.gain.setValueAtTime(0.0001,t0);gain.gain.exponentialRampToValueAtTime(0.08,t0+0.02);
gain.gain.exponentialRampToValueAtTime(0.0001,t0+0.14);osc.connect(gain);gain.connect(ctx.destination);osc.start(t0);osc.stop(t0+0.16);}
setTimeout(function(){try{ctx.close();}catch(_){}},600);}catch(_){}
}
function _b0(){if(st.toast.timer){clearTimeout(st.toast.timer);st.toast.timer=null;}
if(st.toast.el&&st.toast.el.parentNode){st.toast.el.parentNode.removeChild(st.toast.el);}
st.toast.el=null;}
function _cF(_cv){if(!document||!doc.body||typeof doc.createElement!=='function')return;$4();_b0();var box=mk('div','t3f-toast');box.setAttribute('data-t3-focus-ui','true');
_i(box,$2());if(_cv.onClick)box.style.cursor='pointer';var dot=mk('span','t3f-dot','',box);dot.style.background=_cv.dotColor||'#3B82F6';var _ga=mk('div','t3f-col','',box);
mk('div','t3f-tt',_cv.title||'',_ga);if(_cv.sub)mk('div','t3f-st',_cv.sub,_ga);if(_cv.actionLabel)mk('span','t3f-tact',_cv.actionLabel,box);if(_cv.onClick){
box.addEventListener('click',function(){var fn=_cv.onClick;_b0();fn();});}
doc.body.appendChild(box);st.toast.el=box;st.toast.timer=setTimeout(_b0,_cv.durationMs||4800);}
function _bA(text,_hJ){var dot=_hJ==='error'?'#EF4444':(_hJ==='amber'?'#F59E0B':(_hJ==='green'?'#22C55E':'#3B82F6'));_cF({title:text,dotColor:dot,durationMs:2400});}
function _cc(kind,reason){if(reason==='approval')return'待审批';if(reason==='input')return'待输入';if(reason==='plan')return'方案待确认';if(reason==='request')return'有新消息';
if(reason==='limited')return'额度受限';if(kind==='failed'||reason==='failed')return'执行出错';if(kind==='completed')return'已完成';if(reason==='waiting')return'等待中';return'运行中';}
function _bG(name){var s=String(name||'').trim();if(!s)return false;if(/^(no\s*project|无项目)$/i.test(s))return false;return true;}
function _am(item,kind){st.radar.alertCount+=1;var _eY=_cc(kind,item&&item.reason);var dotColor=(kind==='failed')?'#EF4444':(kind==='completed'?'#22C55E':'#F59E0B');
var _cG=item&&_bG(item.projectName);var _gD=_cG
?('['+_eY+'] '+String(item.projectName).trim())
:('['+_eY+'] '+((item&&item.title)||'会话状态更新'));var _hw=_cG
?(((item&&item.title)?(item.title+' · '):'')+'点击立即切换')
:'点击立即切换至此会话';_eI(kind);_cF({dotColor:dotColor,title:_gD,sub:_hw,actionLabel:'切换',durationMs:4800,onClick:function(){if(item&&item.id)_an(item.environmentId||'',item.id);}
});}
function _an(environmentId,threadId){var env=String(environmentId||'').trim();var tid=String(threadId||'').trim();if(!tid)return false;try{
var _hx=doc.querySelectorAll('[data-sidebar-row]');for(var r=0;r<_hx.length;r++){var _gY=_hx[r].getAttribute('data-sidebar-row')||'';if(_gY===tid||_gY.indexOf(tid)!==-1){
_hx[r].click();return true;}
}
var _dH=doc.querySelectorAll('a[href]');for(var i=0;i<_dH.length;i++){var href=_dH[i].getAttribute('href')||'';
if(href.indexOf('/'+tid)!==-1&&(!env||href.indexOf('/'+env+'/')!==-1)){_dH[i].click();return true;}
}
}catch(_){}
var path=_cD(env,tid);try{if(typeof history!=='undefined'&&typeof history.pushState==='function'){history.pushState({},'',path);
if(typeof PopStateEvent==='function')window.dispatchEvent(new PopStateEvent('popstate',{state:{}}));else window.dispatchEvent(new Event('popstate'));setTimeout(function(){
if(location.pathname.indexOf(tid)===-1)location.assign(location.origin+path);},250);return true;}
}catch(_){}
try{location.assign(location.origin+path);}catch(_){}
return true;}
function _cn(threads){if(!threads||threads.length===0)return;var r=st.radar;var now=Date.now();var _eq=Object.create(null);var _cd=!r.seeded;if(_cd){r.seeded=true;r.seededAt=now;}
var _f4=_cd||(now-r.seededAt)<_bY;var _iR=(typeof document==='undefined')?true:(doc.visibilityState!=='hidden');for(var i=0;i<threads.length;i++){var item=threads[i];
var key=(item.environmentId||'')+'::'+item.id;_eq[key]={bucket:item.bucket,reason:item.reason,runId:item.runId||'',
completedAtMs:item.completedAtMs||0,attentionKey:item.attentionKey||''
};if(_f4)continue;var _fq=r.prevStates[key];var _ce=Boolean(_fq&&(
(_fq.bucket==='running'&&(item.bucket==='completed'||(item.bucket==='idle'&&item.latestRunStatus==='completed')))||
(item.completedAtMs>0&&item.completedAtMs>(_fq.completedAtMs||0)&&item.latestRunStatus==='completed')
));if(_ce&&st.config.imagePreload){preloadThreadImages(item.environmentId||'',item.id,String(item.completedAtMs||item.runId||now),true);}
if(!st.config.radarAlerts)continue;var _h4=Boolean(_iR&&typeof location==='object'&&location.pathname&&location.pathname.indexOf('/'+item.id)!==-1);if(_h4)continue;if(!_fq){
if(item.attentionKey)_am(item,item.reason==='failed'?'failed':'attention');continue;}
if(_ce){_am(item,'completed');}else if(item.attentionKey&&_fq.attentionKey!==item.attentionKey){_am(item,item.reason==='failed'?'failed':'attention');}
}
r.prevStates=_eq;}
function $C(){var r=st.radar;if(!st.config.threadRadar)return;var $O=null;if(st.sharedRegistry&&r.threadsAtom){try{var _0=_4(st.sharedRegistry.get(r.threadsAtom));
var _ao=r.projectsAtom?_4(st.sharedRegistry.get(r.projectsAtom)):[];var _gZ=r.hiddenKeysAtom?st.sharedRegistry.get(r.hiddenKeysAtom):null;
var _fr=r.delegatedAtom?st.sharedRegistry.get(r.delegatedAtom):null;var $5=r.pendingAtom?st.sharedRegistry.get(r.pendingAtom):null;
if(_0.length>0||r.source==='entities-visible'||r.source==='entities-all'){$O=_I(_0,_ao,$5,_gZ,_fr);}
}catch(_){}
}
if(!$O){$O=_I(_cm(),[],null,null);}
r.attentionCount=$O.attentionCount;r.runningCount=$O.runningCount;r.completedCount=$O.completedCount;r.totalCount=$O.totalCount;r.threads=$O.threads;_cn($O.threads);$i();var _gb=[
$O.attentionCount,$O.runningCount,$O.completedCount,$O.totalCount,$O.threads.slice(0,8).map(function(x){return x.id+':'+x.bucket+':'+x.reason;}).join('|')
].join('#');if(_gb!==r.lastSnapshotKey){r.lastSnapshotKey=_gb;$a();}else{_5();}
}
function _e(){var r=st.radar;if(r.debounceTimer)return;r.debounceTimer=setTimeout(function(){r.debounceTimer=null;$C();},220);}
async function _a8(){var r=st.radar;if(!st.config.threadRadar||r.attaching)return;if(r.attached&&r.source==='entities-visible')return;r.attaching=true;try{var _v=$A();
var registry=await _D(_v);if(!st.config.threadRadar)return;if(registry){var _S=await _dq(registry,_v);if(_S.threadsAtom&&(!r.attached||_S.threadsAtom!==r.threadsAtom)){
for(var u=0;u<r.unsubs.length;u++){try{r.unsubs[u]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=_S.threadsAtom;r.projectsAtom=_S.projectsAtom;r.hiddenKeysAtom=_S.hiddenKeysAtom;r.delegatedAtom=_S.delegatedAtom;r.pendingAtom=_S.pendingAtom;
r.source=_S.source;r.attached=true;r.attempts=0;try{r.unsubs.push(registry.subscribe(_S.threadsAtom,_e));}catch(_){}
if(_S.projectsAtom){try{r.unsubs.push(registry.subscribe(_S.projectsAtom,_e));}catch(_){}
}
if(_S.delegatedAtom){try{r.unsubs.push(registry.subscribe(_S.delegatedAtom,_e));}catch(_){}
}
if(_S.pendingAtom){try{r.unsubs.push(registry.subscribe(_S.pendingAtom,_e));}catch(_){}
}
$C();return;}
}
}catch(_){}finally{r.attaching=false;}
r.attempts+=1;$C();if(st.config.threadRadar&&r.attempts<_do&&(!r.attached||r.source!=='entities-visible')){if(r.retryTimer)clearTimeout(r.retryTimer);
r.retryTimer=setTimeout(_a8,1500);}
}
function _ar(){var r=st.radar;if(st.config.threadRadar){if(!r.pollTimer){r.pollTimer=setInterval(function(){if(st.config.threadRadar)$C();},_fc);}
if(!r.attached||r.source!=='entities-visible'){r.attempts=0;_a8();}else{$C();}
}else{if(r.pollTimer){clearInterval(r.pollTimer);r.pollTimer=null;}
if(r.retryTimer){clearTimeout(r.retryTimer);r.retryTimer=null;}
if(r.debounceTimer){clearTimeout(r.debounceTimer);r.debounceTimer=null;}
for(var i=0;i<r.unsubs.length;i++){try{r.unsubs[i]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=null;r.projectsAtom=null;r.hiddenKeysAtom=null;r.delegatedAtom=null;r.pendingAtom=null;r.attached=false;r.attentionCount=0;r.runningCount=0;
r.completedCount=0;r.totalCount=0;r.threads=[];$i();$a();}
}
function _bo(){var _eZ=['[data-testid="composer-editor"]','[data-workspace-area="composer"] [contenteditable="true"]',
'[data-chat-composer-overlay="true"] [contenteditable="true"]','[data-workspace-area="composer"] textarea','[data-chat-composer-overlay="true"] textarea',
'main .ProseMirror[contenteditable="true"]','main [contenteditable="true"][role="textbox"]','main textarea','[contenteditable="true"][role="textbox"]'
];for(var i=0;i<_eZ.length;i++){try{var $L=doc.querySelectorAll(_eZ[i]);for(var j=0;j<$L.length;j++){var el=$L[j];if(!el||(el.closest&&el.closest('[data-t3-focus-ui]')))continue;
var $u=typeof el.getBoundingClientRect==='function'?el.getBoundingClientRect():null;if(!$u||$u.height===0||($u.width>0&&$u.height>0))return el;}
}catch(_){}
}
var active=doc.activeElement;if(active&&(active.tagName==='TEXTAREA'||active.isContentEditable)&&(!active.closest||!active.closest('[data-t3-focus-ui]'))){return active;}
return null;}
function _dc(el,text){try{el.focus();}catch(_){}
var value=typeof el.value==='string'?el.value:'';var start=typeof el.selectionStart==='number'?el.selectionStart:value.length;
var end=typeof el.selectionEnd==='number'?el.selectionEnd:value.length;var next=value.slice(0,start)+text+value.slice(end);try{
var _hO=el.tagName==='INPUT'?window.HTMLInputElement.prototype:window.HTMLTextAreaElement.prototype;var _fs=_hO?Object.getOwnPropertyDescriptor(_hO,'value'):null;
if(_fs&&typeof _fs.set==='function')_fs.set.call(el,next);else el.value=next;}catch(_){el.value=next;}
try{el.setSelectionRange(start+text.length,start+text.length);}catch(_){}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){try{el.dispatchEvent(new Event('input',{bubbles:true}));}catch(_){}
}
try{el.dispatchEvent(new Event('change',{bubbles:true}));}catch(_){}
return true;}
function _bO(el,text){try{el.focus({preventScroll:true});}catch(_){try{el.focus();}catch(_){}}
var sel=typeof window.getSelection==='function'?window.getSelection():null;if(sel&&typeof doc.createRange==='function'){try{
var _ih=sel.rangeCount>0&&typeof el.contains==='function'&&el.contains(sel.getRangeAt(0).commonAncestorContainer);if(!_ih){var r=doc.createRange();r.selectNodeContents(el);
r.collapse(false);sel.removeAllRanges();sel.addRange(r);}
}catch(_){}
}
var _cY=false;try{if(typeof doc.execCommand==='function')_cY=Boolean(doc.execCommand('insertText',false,text));}catch(_){}
if(!_cY&&typeof DataTransfer==='function'&&typeof ClipboardEvent==='function'){try{var dt=new DataTransfer();dt.setData('text/plain',text);
el.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:dt}));_cY=true;}catch(_){}
}
if(!_cY){try{if(typeof doc.createTextNode==='function'){var _dI=sel&&sel.rangeCount>0?sel.getRangeAt(0):null;var tn=doc.createTextNode(text);if(_dI){_dI.deleteContents();
_dI.insertNode(tn);_dI.setStartAfter(tn);_dI.collapse(true);sel.removeAllRanges();sel.addRange(_dI);}else{el.appendChild(tn);}
}else{el.textContent=(el.textContent||'')+text;}
}catch(_){el.textContent=(el.textContent||'')+text;}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){}
}
return true;}
function _bp(_eT){var text=typeof _eT==='string'?_eT:String(_eT||'');if(!text)return false;var el=_bo();if(!el){_bA('未找到当前输入框','amber');return false;}
if(el.tagName==='TEXTAREA'||el.tagName==='INPUT')return _dc(el,text);return _bO(el,text);}
function _d4(_aP){var sel='[data-slot="composer-host"], [data-slot="composer-shell"], [data-chat-composer-stack="true"], [data-workspace-area="composer"]';
if(_aP&&typeof _aP.closest==='function'){try{var _ii=_aP.closest(sel);if(_ii)return _ii;}catch(_){}
}
try{return doc.querySelector(sel)||_aP;}catch(_){return _aP;}
}
function _dd(_T){var qp=st.phrases;if(!st.config.quickPhrasesEnabled||!_T||typeof ResizeObserver!=='function')return;if(qp.resizeObserver&&qp.observedHost===_T)return;
if(qp.resizeObserver){try{qp.resizeObserver.disconnect();}catch(_){}
qp.resizeObserver=null;}
try{qp.resizeObserver=new ResizeObserver($s);qp.resizeObserver.observe(_T);if(document&&doc.documentElement)qp.resizeObserver.observe(doc.documentElement);qp.observedHost=_T;
}catch(_){qp.resizeObserver=null;qp.observedHost=null;}
}
function _q(){var bar=st.phrases.barEl;if(!bar)return;if(!st.config.quickPhrasesEnabled){bar.style.display='none';return;}
var _aP=_bo();if(!_aP){bar.style.display='none';return;}
var _T=_d4(_aP);_dd(_T);var _b1=null;try{_b1=(_T&&typeof _T.querySelector==='function'?_T.querySelector('[data-chat-composer-footer="true"]'):null)||
(typeof doc.querySelector==='function'?doc.querySelector('[data-chat-composer-footer="true"]'):null);}catch(_){}
var vw=window.innerWidth||1024;var vh=window.innerHeight||768;var _ae=st.config.quickPhrasesCollapsed;
var _a9=(_T&&typeof _T.getBoundingClientRect==='function')?_T.getBoundingClientRect():null;
var _eJ=Boolean(_T&&_T!==_aP&&typeof _T.appendChild==='function'&&_a9&&_a9.width>0&&_a9.height>0);
var $6=(_b1&&typeof _b1.getBoundingClientRect==='function')?_b1.getBoundingClientRect():null;var _ft=0;var _bq=0;var _U=null;if($6&&$6.width>120&&$6.height>=24){var _V=null;try{
_V=typeof _b1.querySelector==='function'?_b1.querySelector('[data-chat-composer-actions="right"]'):null;}catch(_){}
_bq=$6.left+8;var _e0=_b1.children||[];for(var fi=0;fi<_e0.length;fi++){var fCh=_e0[fi];if(!fCh)continue;
if(_V&&(fCh===_V||(typeof fCh.contains==='function'&&fCh.contains(_V))))continue;var cr=typeof fCh.getBoundingClientRect==='function'?fCh.getBoundingClientRect():null;
if(!cr||cr.width<=0||cr.height<=0)continue;if(cr.right+6>_bq)_bq=cr.right+6;if(!_U)_U=cr;}
var _er=$6.right-8;if(_V&&typeof _V.querySelectorAll==='function'){try{var _hP=_V.querySelectorAll('button, [role="button"]');var _bP=Infinity;for(var ri=0;ri<_hP.length;ri++){
var rb=_hP[ri];if(!rb||typeof rb.getBoundingClientRect!=='function')continue;var rr=rb.getBoundingClientRect();if(!rr||rr.width<=0||rr.height<=0)continue;
if(rr.left<_bP)_bP=rr.left;if(!_U)_U=rr;}
if(_bP<Infinity)_er=_bP-8;}catch(_){}
}
_ft=Math.floor(_er-_bq);}
var _h5=_ae?68:160;if(_eJ){if(bar.parentNode!==_T)_T.appendChild(bar);if(typeof window!=='undefined'&&typeof window.getComputedStyle==='function'){try{
if(window.getComputedStyle(_T).position==='static')_T.style.position='relative';}catch(_){}
}
bar.setAttribute('data-t3-qp-pos','abs');if($6&&$6.width>120&&$6.height>=24&&_ft>=_h5){bar.setAttribute('data-t3-qp-dock','footer');bar.style.display='flex';
var _h6=_U?((_U.top+_U.bottom)/2):($6.top+$6.height/2);var _iS=bar.offsetHeight||26;var _h7=Math.max(8,Math.round(_bq-_a9.left));
var _g0=Math.max(4,Math.round(_a9.bottom-_h6-_iS/2));bar.style.left=_h7+'px';bar.style.top='auto';bar.style.bottom=_g0+'px';bar.style.maxWidth=_ft+'px';return;}
bar.setAttribute('data-t3-qp-dock','above');bar.style.left='0px';bar.style.top='auto';bar.style.bottom='calc(100% + 6px)';bar.style.maxWidth=_ae?'none':'100%';
bar.style.display='flex';return;}
if(document&&doc.body&&bar.parentNode!==doc.body){doc.body.appendChild(bar);}
bar.setAttribute('data-t3-qp-pos','fixed');bar.setAttribute('data-t3-qp-dock','above');var $u=_a9;if($u&&$u.height>0&&$u.width>0){var _g1=Math.max(10,Math.round($u.left));
var _hy=Math.max(8,Math.round(vh-$u.top+6));var _iT=Math.max(160,Math.min(vw-_g1-16,Math.round($u.width)));bar.style.left=_g1+'px';bar.style.top='auto';bar.style.bottom=_hy+'px';
bar.style.maxWidth=_ae?'none':(_iT+'px');}else{bar.style.left='16px';bar.style.top='auto';bar.style.bottom='84px';bar.style.maxWidth=_ae?'none':'calc(100vw - 84px)';}
bar.style.display='flex';}
function $s(){if(!st.config.quickPhrasesEnabled||st.phrases.posTimer)return;st.phrases.posTimer=setTimeout(function(){st.phrases.posTimer=null;_q();},80);}
function _K(){var qp=st.phrases;if(!document||!doc.body)return;if(!st.config.quickPhrasesEnabled){if(qp.barEl&&qp.barEl.parentNode)qp.barEl.parentNode.removeChild(qp.barEl);
qp.barEl=null;return;}
$4();var bar=qp.barEl;if(!bar){bar=mk('div','t3f-qp');bar.id='t3-ipad-quick-phrases';bar.setAttribute('data-t3-focus-ui','true');
bar.addEventListener('pointerdown',function(e){if(e&&e.stopPropagation)e.stopPropagation();});
bar.addEventListener('mousedown',function(e){if(e&&e.stopPropagation)e.stopPropagation();});bar.addEventListener('click',function(e){if(e&&e.stopPropagation)e.stopPropagation();});
doc.body.appendChild(bar);qp.barEl=bar;}
_i(bar,$2());var _ae=st.config.quickPhrasesCollapsed;bar.innerHTML='';var _dt=mk('button','t3f-qptog',_ae?'短语 ›':'短语 ‹',bar);_dt.type='button';
_dt.addEventListener('pointerdown',function(e){if(e){if(e.preventDefault)e.preventDefault();if(e.stopPropagation)e.stopPropagation();}
});_dt.addEventListener('click',function(e){if(e&&e.stopPropagation)e.stopPropagation();st.config.quickPhrasesCollapsed=!st.config.quickPhrasesCollapsed;$3(st.config);_K();$a();});
if(!_ae){var $L=st.config.quickPhrases||[];for(var i=0;i<$L.length;i++){(function(_ho){var _eK=mk('button','t3f-qpchip',_ho,bar);_eK.type='button';
_eK.addEventListener('pointerdown',function(e){if(e){if(e.preventDefault)e.preventDefault();if(e.stopPropagation)e.stopPropagation();}
});_eK.addEventListener('click',function(e){if(e&&e.stopPropagation)e.stopPropagation();_bp(_ho);});})($L[i]);}
}
_q();}
function $t(){var qp=st.phrases;if(st.config.quickPhrasesEnabled){if(!qp.installedListeners&&typeof window!=='undefined'&&typeof window.addEventListener==='function'){
qp.installedListeners=true;window.addEventListener('resize',$s,{passive:true});
if(typeof window.visualViewport!=='undefined'&&window.visualViewport&&typeof window.visualViewport.addEventListener==='function'){
window.visualViewport.addEventListener('resize',$s);window.visualViewport.addEventListener('scroll',$s);}
}
if(!qp.observer&&typeof MutationObserver!=='undefined'&&doc.body){qp.observer=new MutationObserver($s);qp.observer.observe(doc.body,{childList:true,subtree:true});}
_K();}else{if(qp.observer){try{qp.observer.disconnect();}catch(_){}
qp.observer=null;}
if(qp.resizeObserver){try{qp.resizeObserver.disconnect();}catch(_){}
qp.resizeObserver=null;qp.observedHost=null;}
if(qp.posTimer){clearTimeout(qp.posTimer);qp.posTimer=null;}
_K();}
}
function _aQ(target){if(!target||target.nodeType!==1)return null;if(typeof target.closest==='function'){
if(target.closest('[data-t3-focus-ui]')||target.closest('[data-slot="sidebar"]')||target.closest('pre[data-t3-fold]')||target.closest('nav')||target.closest('header')){return null;
}
}
var img=(target.tagName&&target.tagName.toUpperCase()==='IMG')?target:(target.closest?target.closest('img'):null);if(!img&&target.closest){
var btn=target.closest('button, a, [role="button"]');if(btn&&typeof btn.querySelectorAll==='function'){var _e1=btn.querySelectorAll('img');if(_e1.length===1)img=_e1[0];}
}
if(!img)return null;if(img.closest&&(img.closest('[data-t3-focus-ui]')||img.closest('[data-slot="sidebar"]')||img.closest('nav')||img.closest('header'))){return null;}
var $u=typeof img.getBoundingClientRect==='function'?img.getBoundingClientRect():null;var w=$u?$u.width:0;var h=$u?$u.height:0;var nw=img.naturalWidth||0;
var nh=img.naturalHeight||0;if(w<44&&h<44&&nw<80&&nh<80)return null;return img;}
function _f(_fW){if(!_fW)return'';return st.imgPreload.blobUrls.get(_fW)||_fW;}
function _co(){var out=[];var _$=Object.create(null);try{var _bW=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img');
if(!_bW||_bW.length===0)_bW=doc.querySelectorAll('img');for(var i=0;i<_bW.length;i++){var im=_aQ(_bW[i]);if(!im)continue;var raw=im.currentSrc||im.src||'';
if(!raw||_$[raw])continue;_$[raw]=true;out.push({src:_f(raw),origSrc:raw,alt:String(im.alt||'').trim()});}
}catch(_){}
return out;}
function $x(){var lb=st.lightbox;if(!lb.open)return;if(lb.imgEl){
lb.imgEl.style.transform='translate3d('+Math.round(lb.tx)+'px,'+Math.round(lb.ty)+'px,0) scale('+lb.scale.toFixed(3)+')';}
if(lb.infoEl){lb.infoEl.textContent=(lb.index+1)+' / '+lb.items.length+' · '+Math.round(lb.scale*100)+'%';}
}
function closeLightbox(){var lb=st.lightbox;lb.open=false;if(lb.backdropEl&&lb.backdropEl.parentNode)lb.backdropEl.parentNode.removeChild(lb.backdropEl);lb.backdropEl=null;
lb.imgEl=null;lb.infoEl=null;lb.prevBtn=null;lb.nextBtn=null;lb.items=[];lb.scale=1;lb.tx=0;lb.ty=0;}
function _af(idx){var lb=st.lightbox;if(!st.config.imagePreload||!lb.items||lb.items.length<=1)return;for(var d=-1;d<=1;d+=2){var _iU=(idx+d+lb.items.length)%lb.items.length;
var item=lb.items[_iU];if(item&&item.origSrc)_9(item.origSrc);}
}
function _b2(_gN){var lb=st.lightbox;if(!lb.open||lb.items.length<=1)return;lb.index=(lb.index+_gN+lb.items.length)%lb.items.length;lb.scale=1;lb.tx=0;lb.ty=0;
var cur=lb.items[lb.index];if(lb.imgEl&&cur)lb.imgEl.src=_f(cur.origSrc||cur.src);_af(lb.index);$x();}
function _br(src,alt){if(!src||!document||!doc.body)return false;if(st.lightbox.open)closeLightbox();var items=_co();var idx=-1;for(var i=0;i<items.length;i++){
if(items[i].origSrc===src||items[i].src===src){idx=i;break;}
}
if(idx===-1){items.unshift({src:_f(src),origSrc:src,alt:alt||''});idx=0;}
var lb=st.lightbox;lb.open=true;lb.items=items;lb.index=idx;lb.scale=1;lb.tx=0;lb.ty=0;$4();var $v=mk('div','t3f-lb');$v.setAttribute('data-t3-focus-ui','true');
var _g2=mk('div','t3f-lb-top','',$v);var _iV=mk('div','t3f-lb-info','',_g2);var _g3=mk('div','t3f-lb-acts','',_g2);function _d5(txt,fn){var b=mk('button','t3f-lb-btn',txt,_g3);
b.type='button';b.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();fn();});return b;}
_d5('重置',function(){lb.scale=1;lb.tx=0;lb.ty=0;$x();});_d5('原图',function(){var _eL=lb.items[lb.index];var _e2=(_eL&&(_eL.origSrc||_eL.src))||'';
if(_e2){try{window.open(_e2,'_blank','noopener');}catch(_){}}
});_d5('✕',closeLightbox);var _cf=mk('div','t3f-lb-stage','',$v);var imgEl=mk('img','t3f-lb-img','',_cf);imgEl.src=items[idx].src;imgEl.alt=items[idx].alt||'';_af(idx);
if(items.length>1){var _hQ=function(label,_hK,_gN){var nb=mk('button','t3f-lb-nav',label,_cf);nb.type='button';nb.style[_hK?'left':'right']='12px';
nb.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();_b2(_gN);});return nb;};lb.prevBtn=_hQ('‹',true,-1);lb.nextBtn=_hQ('›',false,1);}
var $j={mode:'',startDist:1,startScale:1,sx:0,sy:0,stx:0,sty:0,moved:false,lastTap:0};_cf.addEventListener('touchstart',function(e){if(!e.touches)return;$j.moved=false;
if(e.touches.length===2){$j.mode='pinch';$j.startDist=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
$j.startScale=lb.scale;}else if(e.touches.length===1){$j.mode=lb.scale>1.05?'pan':'swipe';$j.sx=e.touches[0].clientX;$j.sy=e.touches[0].clientY;$j.stx=lb.tx;$j.sty=lb.ty;}
},{passive:true});_cf.addEventListener('touchmove',function(e){if(!e.touches)return;if($j.mode==='pinch'&&e.touches.length===2){if(e.cancelable!==false)e.preventDefault();
var _gE=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
lb.scale=Math.min(5,Math.max(1,$j.startScale*(_gE/$j.startDist)));if(lb.scale<=1.02){lb.tx=0;lb.ty=0;}
$j.moved=true;$x();}else if(e.touches.length===1){var dx=e.touches[0].clientX-$j.sx;var dy=e.touches[0].clientY-$j.sy;if(Math.hypot(dx,dy)>8)$j.moved=true;if($j.mode==='pan'){
if(e.cancelable!==false)e.preventDefault();lb.tx=Math.max(-600,Math.min(600,$j.stx+dx));lb.ty=Math.max(-600,Math.min(600,$j.sty+dy));$x();}
}
},{passive:false});_cf.addEventListener('touchend',function(e){if($j.mode==='swipe'&&e.changedTouches&&e.changedTouches.length===1){var dx=e.changedTouches[0].clientX-$j.sx;
var dy=e.changedTouches[0].clientY-$j.sy;if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.4){closeLightbox();return;}
}
if(!$j.moved&&e.touches&&e.touches.length===0){var now=Date.now();if(now-$j.lastTap<280){$j.lastTap=0;if(lb.scale>1.2){lb.scale=1;lb.tx=0;lb.ty=0;}
else{lb.scale=2.5;}
$x();}else{$j.lastTap=now;}
}
$j.mode='';},{passive:true});_cf.addEventListener('click',function(e){if(e.target===_cf&&!$j.moved)closeLightbox();});$v.appendChild(_cf);doc.body.appendChild($v);lb.backdropEl=$v;
lb.imgEl=imgEl;lb.infoEl=_iV;$x();return true;}
function _b3(){if(st.lightbox.installed)return;st.lightbox.installed=true;_a2(doc,'click',function(e){if(!st.config.imageLightbox||st.lightbox.open||st.ui.drawerOpen)return;
if(Date.now()<st.longPress.suppressClickUntil)return;var img=_aQ(e.target);if(!img)return;var src=img.currentSrc||img.src||'';if(!src)return;pd(e);
if(_cQ(e.stopPropagation))e.stopPropagation();if(_cQ(e.stopImmediatePropagation))e.stopImmediatePropagation();_br(src,img.alt||'');},true);}
var _fd=['main pre[data-t3-fold="collapsed"] {','  position: relative !important;','  max-height: 240px !important;','  overflow: hidden !important;',
'  padding-bottom: 42px !important;','}','main pre[data-t3-fold="expanded"] {','  position: relative !important;','  padding-bottom: 42px !important;','}',
'main pre[data-t3-fold]::after {','  content: attr(data-t3-fold-label);','  position: absolute;','  left: 0;','  right: 0;','  bottom: 0;','  height: 38px;','  display: flex;',
'  align-items: center;','  justify-content: center;','  font-family: -apple-system, BlinkMacSystemFont, system-ui, sans-serif;','  font-size: 12px;','  font-weight: 600;',
'  cursor: pointer;','  color: #2563EB;','  background: linear-gradient(to bottom, rgba(248,250,252,0.25), rgba(241,245,249,0.96) 42%);',
'  border-top: 1px solid rgba(15,23,42,0.07);','}','html.dark main pre[data-t3-fold]::after {','  color: #93C5FD;',
'  background: linear-gradient(to bottom, rgba(15,23,42,0.2), rgba(15,23,42,0.95) 42%);','  border-top: 1px solid rgba(255,255,255,0.10);','}'
].join('\n');function _bH(){_gv(_bd,_fd,st.config.codeBlockFold);}
function _ap(){st.codeFold.scanTimer=null;try{if(!st.config.codeBlockFold){var _fu=doc.querySelectorAll('[data-t3-fold]');for(var f=0;f<_fu.length;f++){
_fu[f].removeAttribute('data-t3-fold');_fu[f].removeAttribute('data-t3-fold-label');}
return;}
var $1=doc.querySelectorAll('main pre, [data-timeline-row-id] pre, [data-message-id] pre, .prose pre');if(!$1||$1.length===0)$1=doc.querySelectorAll('pre');
for(var i=0;i<$1.length;i++){var pre=$1[i];if(!pre||(pre.closest&&(pre.closest('[data-slot="sidebar"]')||pre.closest('[data-t3-focus-ui]'))))continue;var text=pre.textContent||'';
var _es=text?text.split('\n').length:0;var sh=pre.scrollHeight||0;if(_es>=18||sh>360){var mode=pre.getAttribute('data-t3-fold')||'collapsed';
if(!pre.getAttribute('data-t3-fold'))pre.setAttribute('data-t3-fold','collapsed');var lbl=mode==='expanded'
?('▴ 收起长代码（共 '+Math.max(_es,18)+' 行）')
:('▾ 展开全部代码（共 '+Math.max(_es,18)+' 行）');if(pre.getAttribute('data-t3-fold-label')!==lbl)pre.setAttribute('data-t3-fold-label',lbl);}
}
}catch(_){}
}
function _cZ(){if(!st.config.codeBlockFold||st.codeFold.scanTimer)return;st.codeFold.scanTimer=setTimeout(_ap,200);}
function _du(){if(st.scroll.btnEl||!doc.body)return;$4();var btn=mk('button','t3f-scroll');btn.id='t3-ipad-scroll-btn';btn.type='button';
btn.setAttribute('data-t3-focus-ui','true');btn.setAttribute('aria-label','回到底部');
btn.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>';
_i(btn,$2());btn.addEventListener('click',_as);doc.body.appendChild(btn);st.scroll.btnEl=btn;}
function $Q(visible){_du();st.scroll.visible=Boolean(visible&&st.config.scrollToBottomBtn);if(!st.scroll.btnEl)return;if(st.scroll.visible){_i(st.scroll.btnEl,$2());
st.scroll.btnEl.style.display='flex';}else{st.scroll.btnEl.style.display='none';}
}
function _as(){var target=st.scroll.container;if(!target||target.isConnected===false){try{var _s=doc.querySelectorAll('main, main div');var $R=null;var _hR=0;
for(var i=0;i<_s.length;i++){var c=_s[i];var sh=c.scrollHeight||0;var ch=c.clientHeight||0;if(sh>ch+200&&(c.clientWidth||0)>=240&&sh>_hR){$R=c;_hR=sh;}
}
target=$R||doc.scrollingElement||doc.documentElement;}catch(_){}
}
if(!target)return false;try{if(typeof target.scrollTo==='function')target.scrollTo({top:target.scrollHeight,behavior:'smooth'});else target.scrollTop=target.scrollHeight;}catch(_){
target.scrollTop=target.scrollHeight;}
$Q(false);return true;}
function _ay(){if(!st.scroll.installed&&typeof window!=='undefined'){st.scroll.installed=true;_a2(window,'scroll',function(e){if(!st.config.scrollToBottomBtn)return;
var el=(e&&e.target===document)?(doc.scrollingElement||doc.documentElement):(e?e.target:null);if(!el||el.nodeType!==1)return;var tag=el.tagName?el.tagName.toUpperCase():'';
if(tag==='PRE'||tag==='CODE'||tag==='TEXTAREA')return;
if(el.closest&&(el.closest('[data-t3-focus-ui]')||el.closest('[data-slot="sidebar"]')||el.closest('.dropdown-glass, [role="menu"]')))return;
var sh=el.scrollHeight||0,ch=el.clientHeight||0,cw=el.clientWidth||0;if(sh<=ch+200||(cw>0&&cw<240))return;st.scroll.container=el;var _gE=sh-ch-(el.scrollTop||0);
if(_gE>280)$Q(true);else if(_gE<120)$Q(false);},{capture:true,passive:true});}
if(!st.codeFold.installed){st.codeFold.installed=true;_a2(doc,'click',function(e){if(!st.config.codeBlockFold||!e.target||!_cQ(e.target.closest))return;
var pre=e.target.closest('pre[data-t3-fold]');if(!pre)return;try{var sel=_cQ(window.getSelection)?window.getSelection():null;if(sel&&String(sel.toString()||'').length>0)return;
}catch(_){}
var $u=_cQ(pre.getBoundingClientRect)?pre.getBoundingClientRect():null;if($u&&$u.height>0&&!(e.clientY>=$u.bottom-52&&e.clientY<=$u.bottom+4))return;
var next=(ga(pre,'data-t3-fold')||'collapsed')==='collapsed'?'expanded':'collapsed';var _es=pre.textContent?pre.textContent.split('\n').length:18;
pre.setAttribute('data-t3-fold',next);pre.setAttribute('data-t3-fold-label',(next==='expanded'?'▴ 收起长代码（共 ':'▾ 展开全部代码（共 ')+Math.max(_es,18)+' 行）');
if(next==='collapsed'&&_cQ(pre.scrollIntoView)){try{pre.scrollIntoView({block:'nearest'});}catch(_){}
}
},true);}
}
function $F(){_bH();if(st.config.codeBlockFold){if(!st.codeFold.observer&&typeof MutationObserver!=='undefined'&&doc.body){st.codeFold.observer=new MutationObserver(_cZ);
st.codeFold.observer.observe(doc.body,{childList:true,subtree:true});}
_ap();}else{if(st.codeFold.observer){try{st.codeFold.observer.disconnect();}catch(_){}
st.codeFold.observer=null;}
if(st.codeFold.scanTimer){clearTimeout(st.codeFold.scanTimer);st.codeFold.scanTimer=null;}
_ap();}
if(!st.config.scrollToBottomBtn)$Q(false);}
function _b4(){if(st.shortcutsInstalled||typeof window==='undefined')return;st.shortcutsInstalled=true;_a2(window,'keydown',function(e){if(e.isComposing)return;
if(e.key==='Escape'){if(st.lightbox.open){pd(e);closeLightbox();return;}
if(st.ui.drawerOpen){pd(e);_2();return;}
}
if(st.lightbox.open){if(e.key==='ArrowLeft'){pd(e);_b2(-1);return;}
if(e.key==='ArrowRight'){pd(e);_b2(1);return;}
}
if(!st.config.keyboardShortcuts)return;var code=e.code||'',altOnly=Boolean(e.altKey&&!e.ctrlKey&&!e.metaKey);
if((altOnly&&code==='KeyF')||((e.ctrlKey||e.metaKey)&&e.shiftKey&&!e.altKey&&code==='KeyF'&&!_cy(e.target))){pd(e);$D(true);return;}
if(altOnly&&code==='KeyM'){pd(e);if(st.ui.drawerOpen)_2();else _c7();return;}
if(altOnly&&code==='ArrowDown'){pd(e);_as();return;}
if(altOnly&&/^Digit[1-5]$/.test(code)){var item=st.radar.threads[Number(code.slice(5))-1];if(item&&item.id){pd(e);_an(item.environmentId||'',item.id);}
}
},true);}
function _ca(){var $U=$c&&$c.WebSocket;if(typeof $U!=='function')return;if($U.__t3FocusWrapped){st.conn.wrapped=true;return;}
function $y(url,_e9){var ws=(arguments.length>=2&&_e9!==undefined)
?new $U(url,_e9)
:new $U(url);var now=Date.now();try{ws.__t3CreatedAt=now;}catch(_){}
var rec={ws:ws,createdAt:now};st.conn.tracked.add(rec);if(ws.readyState===0)st.conn.connectingSockets.add(ws);else if(ws.readyState===1)st.conn.openSockets.add(ws);
if(typeof ws.addEventListener==='function'){ws.addEventListener('open',function(){st.conn.connectingSockets.delete(ws);st.conn.openSockets.add(ws);st.conn.lastInboundAt=Date.now();
st.conn.phase='connected';$a();});ws.addEventListener('message',function(){st.conn.lastInboundAt=Date.now();});var _a6=function(){st.conn.connectingSockets.delete(ws);
st.conn.openSockets.delete(ws);st.conn.tracked.delete(rec);if(st.conn.openSockets.size===0&&st.conn.connectingSockets.size===0&&st.conn.phase==='connected'){st.conn.phase='idle';}
$a();};ws.addEventListener('close',_a6);ws.addEventListener('error',_a6);}
return ws;}
try{$y.prototype=$U.prototype;try{Object.setPrototypeOf($y,$U);}catch(_){}
$y.CONNECTING=typeof $U.CONNECTING==='number'?$U.CONNECTING:0;$y.OPEN=typeof $U.OPEN==='number'?$U.OPEN:1;$y.CLOSING=typeof $U.CLOSING==='number'?$U.CLOSING:2;
$y.CLOSED=typeof $U.CLOSED==='number'?$U.CLOSED:3;$y.__t3FocusWrapped=true;$c.WebSocket=$y;if($c!==window)window.WebSocket=$y;st.conn.wrapped=true;}catch(_){}
}
function _c9(obj){if(!obj||typeof obj!=='object')return false;var _fv=Boolean(obj.retryNow&&(typeof obj.retryNow==='function'||typeof obj.retryNow.run==='function'));
if(_fv&&obj.catalogValueAtom&&typeof obj.stateAtom==='function')return true;if(_fv&&typeof obj.getSnapshot==='function')return true;return false;}
function _bs(fn){if(typeof fn!=='function')return false;try{var src=Function.prototype.toString.call(fn);
return src.length>0&&src.length<480&&src.indexOf('.run(')!==-1&&src.indexOf('.label')!==-1;}catch(_){return false;}
}
function _dU(v){if(!v||typeof v!=='object')return false;if(!v.run&&typeof v!=='function')return false;if(Array.isArray(v.label)){for(var i=0;i<v.label.length;i++){
if(String(v.label[i]||'').toLowerCase().indexOf('retry')!==-1)return true;}
}
return false;}
function _dS(v){if(_c9(v))return v;if(v&&typeof v==='object'){var ks=Object.keys(v);for(var i=0;i<ks.length;i++){if(_c9(v[ks[i]]))return v[ks[i]];}
}
return null;}
async function _bB(){var c=st.conn;if(c.catalog&&(c.runAtomCommand||typeof c.catalog.retryNow==='function'))return true;if(c.handlesPromise)return c.handlesPromise;
c.handlesPromise=(async function(){try{var _v=$A();var reg=await _D(_v);if(!c.runAtomCommand||!c.retryAtom){await $N(_v,/\/assets\/utils-[^/?#]+\.js(?:[?#]|$)/i,
/\/assets\/(?:main|index|catalog)[^/?#]*\.js(?:[?#]|$)/i,function(v){if(!c.runAtomCommand&&_bs(v))c.runAtomCommand=v;if(!c.retryAtom&&_dU(v))c.retryAtom=v;
return(c.runAtomCommand&&c.retryAtom)?v:null;}
);}
if(!c.catalog){c.catalog=await $N(_v,/\/assets\/catalog-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:runtime|utils|main|index)[^/?#]*\.js(?:[?#]|$)/i,_dS
);}
if(reg&&reg.nodes instanceof Map&&!c.retryAtom){var _aa=reg.nodes.keys();var $0;while(!($0=_aa.next()).done){if(_dU($0.value)){c.retryAtom=$0.value;break;}
}
}
return Boolean(c.catalog||(c.runAtomCommand&&c.retryAtom));}catch(_){return false;}finally{c.handlesPromise=null;}
})();return c.handlesPromise;}
function _c0(){var c=st.conn;var cat=c.catalog;var out=[];var _$=Object.create(null);function _dv(id,entry){if(!id||typeof id!=='string')return;
if(entry&&typeof entry==='object'&&(entry.enabled===false||(entry.unsupportedReason!==undefined&&entry.unsupportedReason!==null)))return;if(!_$[id]){_$[id]=true;out.push(id);}
}
try{if(cat&&typeof cat.getSnapshot==='function'){var $o=cat.getSnapshot();if($o&&$o._tag==='Success')$o=$o.value;
var _et=Array.isArray($o)?$o:($o&&Array.isArray($o.environments)?$o.environments:($o&&$o.entries?$o.entries:null));if(Array.isArray(_et)){for(var s=0;s<_et.length;s++){
var it=_et[s];_dv(typeof it==='string'?it:(it&&(it.environmentId||it.id)),it);}
}else if(_et instanceof Map){_et.forEach(function(entry,k){_dv(typeof k==='string'?k:(entry&&entry.environmentId),entry);});}
}
if(out.length===0&&cat&&cat.catalogValueAtom&&st.sharedRegistry&&typeof st.sharedRegistry.get==='function'){var cv=st.sharedRegistry.get(cat.catalogValueAtom);
if(cv&&cv._tag==='Success')cv=cv.value;var src=(cv&&cv.entries)?cv.entries:cv;if(src instanceof Map){
src.forEach(function(entry,k){_dv(typeof k==='string'?k:(entry&&entry.environmentId),entry);});}else if(Array.isArray(src)){for(var a=0;a<src.length;a++){var av=src[a];
_dv(typeof av==='string'?av:(av&&(av.environmentId||av.id)),av);}
}else if(src&&typeof src==='object'){var ks=Object.keys(src);for(var b=0;b<ks.length;b++){if(ks[b]!=='isReady')_dv(ks[b],src[ks[b]]);}
}
}
}catch(_){}
return out;}
function _aH(){var c=st.conn;var _bt=0;var _aR=_c0();var reg=st.sharedRegistry||_C();try{if(c.catalog&&c.catalog.retryNow){if(typeof c.catalog.retryNow==='function'){
if(_aR.length>0){for(var i=0;i<_aR.length;i++){c.catalog.retryNow(_aR[i]);_bt+=1;}
}else{c.catalog.retryNow();_bt+=1;}
}else if(c.runAtomCommand&&reg){if(_aR.length>0){for(var j=0;j<_aR.length;j++){c.runAtomCommand(reg,c.catalog.retryNow,_aR[j]);_bt+=1;}
}else{c.runAtomCommand(reg,c.catalog.retryNow);_bt+=1;}
}
}
}catch(_){}
if(_bt===0&&c.runAtomCommand&&reg&&c.retryAtom){try{if(_aR.length>0){for(var k=0;k<_aR.length;k++){c.runAtomCommand(reg,c.retryAtom,_aR[k]);_bt+=1;}
}else{c.runAtomCommand(reg,c.retryAtom);_bt+=1;}
}catch(_){}
}
return _bt;}
function _bu(_fX){var _g4=typeof _fX==='number'?_fX:2500;var now=Date.now();var _g5=0;var $L=[];st.conn.connectingSockets.forEach(function(ws){$L.push(ws);});
for(var i=0;i<$L.length;i++){var ws=$L[i];var createdAt=(ws&&typeof ws.__t3CreatedAt==='number')?ws.__t3CreatedAt:0;if(ws&&ws.readyState===0&&(now-createdAt)>=_g4){
st.conn.connectingSockets.delete(ws);try{ws.close(4000,'t3-focus-stale-connecting');}catch(_){try{ws.close();}catch(_){}}
_g5+=1;}
}
return _g5;}
function _b5(_L,_at,reason){if(st.conn.lastInboundAt>_at){if(st.conn.openSockets.size>0)st.conn.phase='connected';$a();return 0;}
var _hz=0;for(var i=0;i<_L.length;i++){var ws=_L[i];if(ws&&ws.readyState===1&&st.conn.openSockets.has(ws)){st.conn.openSockets.delete(ws);_hz+=1;st.conn.zombieCuts+=1;
try{ws.close(4000,'t3-focus-zombie-cut-'+String(reason||'check'));}catch(_){try{ws.close();}catch(_){}}
}
}
if(_hz>0){st.conn.phase='reconnecting';_aH();$a();}
return _hz;}
function $V(reason){var c=st.conn;var why=String(reason||'manual');if(!st.config.fastReconnect&&why!=='manual')return false;var now=Date.now();
if(why!=='manual'&&(now-c.lastForceAt)<800)return false;c.lastForceAt=now;c.phase='reconnecting';c.detail=why;c.reconnectCount+=1;var _at=c.lastInboundAt;var _L=[];
c.openSockets.forEach(function(ws){if(ws&&ws.readyState===1)_L.push(ws);});_bu(why==='manual'?500:2500);_bB().then(function(){_aH();$a();});if(c.zombieTimer){
clearTimeout(c.zombieTimer);c.zombieTimer=null;}
if(_L.length>0){c.zombieTimer=setTimeout(function(){c.zombieTimer=null;_b5(_L,_at,why);},3000);}
$a();return true;}
var $m={claudeAgent:0,codex:1,antigravity:2,cursor:3,commandcode:4,workbuddy:5,grok:6,opencode:7,copilot:8,gemini:9,pi:10,muse:11,http:12
};function _y(atom){if(!atom||typeof atom!=='object')return'';if(Array.isArray(atom.label)&&typeof atom.label[0]==='string')return atom.label[0];
if(typeof atom.label==='string')return atom.label;return'';}
function _aE(raw){var cur=raw;for(var _hS=0;_hS<4;_hS++){if(!cur||typeof cur!=='object')break;if(cur._tag==='Success'&&'value'in cur){cur=cur.value;continue;}
if(cur._tag==='Some'&&'value'in cur){cur=cur.value;continue;}
if(cur._tag==='None'||cur._tag==='Initial'||cur._tag==='Failure')return null;break;}
return cur;}
function $f(reg,atom,_P){var raw=undefined;try{if(reg&&atom)raw=reg.get(atom);}catch(_){}
if(raw===undefined&&_P&&'_value'in _P)raw=_P._value;var val=_aE(raw);if((val===undefined||val===null)&&_P&&'_value'in _P){val=_aE(_P._value);}
return val;}
function $$(raw){if(typeof raw==='number'&&Number.isFinite(raw))return raw;if(typeof raw==='string'&&raw.trim()){var ms=Date.parse(raw.trim());return Number.isFinite(ms)?ms:0;}
return 0;}
function _z(raw){var num=Number(raw);if(!Number.isFinite(num))return 0;return Math.max(0,Math.min(100,Math.round(num)));}
function _bI(driver,$7){if(!Array.isArray($7)||$7.length===0)return[];var _W=$7;if(driver==='cursor'){var _gc=false;var _g6=false;for(var c=0;c<$7.length;c++){
var wid=$7[c]&&String($7[c].id||'');if(wid==='autoPercentUsed')_gc=true;if(wid==='apiPercentUsed')_g6=true;}
if(_gc&&_g6){_W=[];for(var f=0;f<$7.length;f++){if(!$7[f]||String($7[f].id||'')!=='totalPercentUsed'){_W.push($7[f]);}
}
}
}
var out=[];for(var i=0;i<_W.length;i++){var w=_W[i];if(!w||typeof w!=='object')continue;var _gd=typeof w.usedPercent==='number'&&Number.isFinite(w.usedPercent);
var _g7=typeof w.remainingPercent==='number'&&Number.isFinite(w.remainingPercent);if(!_gd&&!_g7)continue;var _ij=_gd?_z(w.usedPercent):_z(100-w.remainingPercent);
var rem=_g7?_z(w.remainingPercent):_z(100-_ij);out.push({id:String(w.id||('win-'+i)),kind:String(w.kind||'other'),label:String(w.label||''),usedPercent:_ij,remainingPercent:rem,
resetsAtMs:$$(w.resetsAt),windowDurationMins:typeof w.windowDurationMins==='number'&&Number.isFinite(w.windowDurationMins)?w.windowDurationMins:0
});}
return out;}
function _x(_aW){var _M=_aW.usageLimits||null;var windows=_M?_bI(_aW.driver,_M.windows):[];var unavailable=_M&&_M.unavailable?_M.unavailable:null;var unavailableReason='';
var unavailableMessage='';if(_M&&_M.needsUsageAccess===true){unavailableReason='needs_usage_access';unavailableMessage='需在 T3 授权读取用量';}else if(unavailable&&unavailable.reason){
unavailableReason=String(unavailable.reason);unavailableMessage=String(unavailable.message||'');}else if(windows.length===0){unavailableReason='no_windows';}
var resetCreditsCount=0;if(_M&&_M.resetCredits&&typeof _M.resetCredits.availableCount==='number'){resetCreditsCount=_M.resetCredits.availableCount;}
return{key:String(_aW.key),driver:String(_aW.driver||''),displayName:String(_aW.displayName||''),accountHint:String(_aW.accountHint||''),plan:String(_aW.plan||''),
sourceKind:String(_aW.sourceKind||'provider'),sourceLabel:String(_aW.sourceLabel||''),checkedAtMs:_M?$$(_M.checkedAt):0,unavailableReason:unavailableReason,
unavailableMessage:unavailableMessage,resetCreditsCount:resetCreditsCount,windows:windows
};}
function $G(raw){var s=String(raw||'').trim();if(!s)return'';var _h8=s.toLowerCase().replace(/[^a-z0-9]/g,'');switch(_h8){case'codex':return'codex';case'claude':case'claudecode':
case'claudeagent':return'claudeAgent';case'antigravity':return'antigravity';case'cursor':return'cursor';case'workbuddy':return'workbuddy';case'commandcode':
case'commandcodeplan':return'commandcode';case'grok':return'grok';case'opencode':return'opencode';case'copilot':return'copilot';case'gemini':case'geminicli':return'gemini';
case'pi':return'pi';case'muse':case'musecode':return'muse';default:return'';}
}
function inferQuotaAccountMeta(qa){var _gF=String((qa&&qa.id)||'').trim();var _ge=String((qa&&qa.label)||'').trim();var driver=$G(qa&&qa.providerInstanceId);if(!driver&&_gF){
var _dV=/^magpie:([a-z0-9_-]+):/i.exec(_gF);if(_dV){driver=$G(_dV[1]);}else{var _dW=/^([a-z0-9_-]+)[:\-]/i.exec(_gF);if(_dW){driver=$G(_dW[1]);}
}
}
var _X=/^([A-Za-z][A-Za-z0-9 ]*?)(?:\s*\(([^()]{1,24})\))?(?:\s*[·•]\s*(.+))?$/.exec(_ge);var _aS=_X?$G(_X[1]):'';if(!driver&&_aS){driver=_aS;}
if(driver&&_X&&(!_aS||_aS===driver)){return{driver:driver,displayName:'',plan:_X[2]?String(_X[2]).trim():'',accountHint:_X[3]?String(_X[3]).trim():''
};}
return{driver:driver||'http',displayName:String(_ge||_gF||'额度账号'),plan:'',accountHint:''
};}
function _n(reg){var q=st.quota;if(!reg||!(reg.nodes instanceof Map))return;var _aa=reg.nodes.values();var $0;while(!($0=_aa.next()).done){var node=$0.value;
var atom=node&&node.atom;if(!atom)continue;var lbl=_y(atom);if(!lbl)continue;if(lbl==='environment-catalog-value')q.catalogValueAtom=atom;
else if(lbl==='environment-server-configs')q.serverConfigsAtom=atom;else if(lbl==='environment-presentations-with-providers')q.presentationsWithProvidersAtom=atom;
else if(lbl==='web-primary-server-config')q.primaryConfigAtom=atom;else if(lbl==='web-primary-environment-id')q.primaryEnvIdAtom=atom;
else if(lbl==='web-primary-server-state')q.primaryStateAtom=atom;}
}
function _ag(v){return Boolean(v&&typeof v==='object'&&v.catalogValueAtom&&typeof v.stateAtom==='function');}
function _bC(mod){if(!mod||typeof mod!=='object')return null;if(_ag(mod))return mod;var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(_ag(v))return v;
if(v&&typeof v==='object'){var _a7=Object.keys(v);for(var j=0;j<_a7.length;j++){if(_ag(v[_a7[j]]))return v[_a7[j]];}
}
}
return null;}
function scanExportsForQuotaConfigFactory(mod){if(!mod||typeof mod!=='object')return null;if(typeof mod.configValueAtom==='function')return mod.configValueAtom;
var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var exp=mod[keys[i]];if(exp&&typeof exp==='object'&&typeof exp.configValueAtom==='function'){return exp.configValueAtom;}
}
return null;}
function _aX(mod){if(!mod||typeof mod!=='object')return null;if(mod.label==='environment-data:server:refresh-providers'&&typeof mod.run==='function')return mod;
var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(!v||typeof v!=='object')continue;
if(v.label==='environment-data:server:refresh-providers'&&typeof v.run==='function')return v;
if(v.refreshProviders&&typeof v.refreshProviders==='object'&&typeof v.refreshProviders.run==='function'){return v.refreshProviders;}
}
return null;}
function _bQ(mod){if(!mod||typeof mod!=='object')return null;var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(typeof v!=='function')continue;try{
var src=Function.prototype.toString.call(v);if(_bs(v)||(src.length<320&&src.indexOf('.run(')!==-1&&src.indexOf('.label')!==-1&&/label\s*:/.test(src)&&v.length>=2)){return v;}
}catch(_){}
}
return null;}
function _aY(envId){var reg=st.sharedRegistry;if(!reg||!(reg.nodes instanceof Map))return null;var _hA='environment-data:server:config:'+envId;
var _h9='environment-data:server:config-projection:'+envId;var _dw=null;var _aa=reg.nodes.values();var $0;while(!($0=_aa.next()).done){var node=$0.value;
var lbl=_y(node&&node.atom);if(lbl===_hA)return{node:node,isProjection:false};if(lbl===_h9)_dw={node:node,isProjection:true};}
return _dw;}
function _az(){var reg=st.sharedRegistry;var out=Object.create(null);if(!reg||!(reg.nodes instanceof Map))return out;var _e3='environment-data:server:config:';
var _eu='environment-data:server:config-projection:';var _aa=reg.nodes.values();var $0;while(!($0=_aa.next()).done){var node=$0.value;var lbl=_y(node&&node.atom);if(!lbl)continue;
if(lbl.indexOf(_e3)===0){var _ik=lbl.slice(_e3.length);var _eM=$f(reg,node.atom,node);if(_ik&&_eM&&typeof _eM==='object'){
var _fw=_eM.environment&&typeof _eM.environment==='object'?_eM.environment:null;out[_ik]={config:_eM,label:(_fw&&(_fw.label||_fw.hostname))?String(_fw.label||_fw.hostname):''
};}
}else if(lbl.indexOf(_eu)===0){var _hB=lbl.slice(_eu.length);if(!_hB||out[_hB])continue;var _dx=$f(reg,node.atom,node);
if(_dx&&typeof _dx==='object'&&_dx.config&&typeof _dx.config==='object'){var _fx=_dx.config.environment&&typeof _dx.config.environment==='object'?_dx.config.environment:null;
out[_hB]={config:_dx.config,label:(_fx&&(_fx.label||_fx.hostname))?String(_fx.label||_fx.hostname):''
};}
}
}
return out;}
function _cH(envId){var reg=st.sharedRegistry;var q=st.quota;if(!reg)return null;if(typeof q.configAtomFactory==='function'){var val=$f(reg,q.configAtomFactory(envId),null);
if(val&&typeof val==='object')return val;}
if(q.serverConfigsAtom){var _cI=$f(reg,q.serverConfigsAtom,null);if(_cI instanceof Map&&_cI.has(envId)){var $P=_cI.get(envId);if($P&&typeof $P==='object')return $P;}
}
if(q.presentationsWithProvidersAtom){var _bS=$f(reg,q.presentationsWithProvidersAtom,null);if(_bS instanceof Map&&_bS.has(envId)){var $1=_bS.get(envId);
if($1&&typeof $1==='object'&&$1.serverConfig&&typeof $1.serverConfig==='object'){return $1.serverConfig;}
}
}
var $E=_aY(envId);if($E){var raw=$f(reg,$E.node.atom,$E.node);if($E.isProjection&&raw&&typeof raw==='object'&&raw.config&&typeof raw.config==='object'){return raw.config;}
if(raw&&typeof raw==='object')return raw;}
return null;}
function _a_(envId,cfg){var entries=[];if(!cfg||typeof cfg!=='object')return entries;var providers=Array.isArray(cfg.providers)?cfg.providers:[];
for(var i=0;i<providers.length;i++){var p=providers[i];if(!p||p.enabled===false)continue;var driver=String(p.driver||p.driverKind||'');
var auth=p.auth&&typeof p.auth==='object'?p.auth:{};entries.push(_x({key:envId+':provider:'+String(p.instanceId||driver||i),driver:driver,
displayName:(p.displayName&&String(p.displayName).trim())||'',accountHint:auth.email?String(auth.email):'',plan:auth.label?String(auth.label):'',sourceKind:'provider',
sourceLabel:'',usageLimits:p.usageLimits||null
}));}
var _gf=Array.isArray(cfg.usageLimitSources)?cfg.usageLimitSources:[];for(var _gG=0;_gG<_gf.length;_gG++){var src=_gf[_gG];if(!src||typeof src!=='object')continue;
var _c1=String(src.label||src.kind||'');var _gH=String(src.id||('src-'+_gG));var accounts=Array.isArray(src.accounts)?src.accounts:[];for(var _gI=0;_gI<accounts.length;_gI++){
var acc=accounts[_gI];if(!acc||typeof acc!=='object')continue;var _h_=String(acc.id||'').replace(/\.json$/i,'');entries.push(_x({key:envId+':src:'+_gH+':acc:'+String(acc.id||_gI),
driver:String(acc.driver||''),displayName:acc.email?'':_h_,accountHint:acc.email?String(acc.email):'',plan:acc.plan?String(acc.plan):'',sourceKind:'source_account',sourceLabel:_c1,
usageLimits:acc.usageLimits||null
}));}
var quotaAccounts=Array.isArray(src.quotaAccounts)?src.quotaAccounts:[];for(var _gJ=0;_gJ<quotaAccounts.length;_gJ++){var qa=quotaAccounts[_gJ];
if(!qa||typeof qa!=='object')continue;var _dy=inferQuotaAccountMeta(qa);var _il=_bI(_dy.driver,qa.windows);entries.push({key:envId+':src:'+_gH+':qa:'+String(qa.id||_gJ),
driver:_dy.driver,displayName:_dy.displayName,accountHint:_dy.accountHint,plan:_dy.plan,sourceKind:'quota_account',sourceLabel:_c1,checkedAtMs:$$(src.checkedAt),
unavailableReason:_il.length===0?'no_windows':'',unavailableMessage:'',resetCreditsCount:0,windows:_il
});}
if(src.error&&accounts.length===0&&quotaAccounts.length===0){entries.push({key:envId+':src:'+_gH+':err',driver:'http',displayName:_c1||'HTTP 额度源',accountHint:'',plan:'',
sourceKind:'source_error',sourceLabel:_c1,checkedAtMs:$$(src.checkedAt),unavailableReason:'source_error',unavailableMessage:String(src.error),resetCreditsCount:0,windows:[]
});}
}
return entries;}
function _Y($o){var _eh=0;var _au=($o&&Array.isArray($o.devices))?$o.devices:[];for(var i=0;i<_au.length;i++){var _a$=(_au[i]&&Array.isArray(_au[i].entries))?_au[i].entries:[];
for(var j=0;j<_a$.length;j++){if(_a$[j]&&Array.isArray(_a$[j].windows)&&_a$[j].windows.length>0)_eh+=1;}
}
return _eh;}
function _aI($o){var count=0;var _au=($o&&Array.isArray($o.devices))?$o.devices:[];for(var i=0;i<_au.length;i++){if(_au[i]&&_au[i].connected)count+=1;}
return count;}
function $w(){var q=st.quota;var reg=st.sharedRegistry;var _o=Object.create(null);function _bv(id,label,phase){if(!_o[id]){_o[id]={environmentId:id,label:label||id,
phase:phase||'idle',connected:false,config:null
};}else{if(label&&_o[id].label===id)_o[id].label=label;if(phase&&_o[id].phase==='idle')_o[id].phase=phase;}
}
var _cJ=q.catalogValueAtom||(q.catalog&&q.catalog.catalogValueAtom)||null;var _cK=(reg&&_cJ)?$f(reg,_cJ,null):null;var _fy=0;if(_cK&&_cK.entries instanceof Map){
_fy=_cK.entries.size;_cK.entries.forEach(function(entry,_iF){if(!entry||entry.enabled===false)return;
var envId=String((entry.environment&&entry.environment.environmentId)||_iF||'');if(!envId)return;var lbl=String((entry.target&&entry.target.label)||envId);
var _d6=(q.catalog&&typeof q.catalog.stateAtom==='function')
?$f(reg,q.catalog.stateAtom(envId),null)
:null;var phase=String((_d6&&_d6.connection&&_d6.connection.phase)||'idle');_bv(envId,lbl,phase);});}
if(reg&&q.serverConfigsAtom){var _cI=$f(reg,q.serverConfigsAtom,null);if(_cI instanceof Map){_cI.forEach(function(_cP,envId){if(!envId||!_cP||typeof _cP!=='object')return;
var _fz=_cP.environment&&typeof _cP.environment==='object'?_cP.environment:null;_bv(String(envId),(_fz&&(_fz.label||_fz.hostname))?String(_fz.label||_fz.hostname):'','connected');
_o[String(envId)].config=_cP;});}
}
if(reg&&q.presentationsWithProvidersAtom){var _bS=$f(reg,q.presentationsWithProvidersAtom,null);if(_bS instanceof Map){_bS.forEach(function($1,envId){
if(!$1||typeof $1!=='object')return;var lbl=($1.entry&&$1.entry.target&&$1.entry.target.label)||
($1.serverConfig&&$1.serverConfig.environment&&($1.serverConfig.environment.label||$1.serverConfig.environment.hostname))||'';
var phase=($1.connection&&$1.connection.phase)||($1.serverConfig?'connected':'idle');_bv(String(envId),lbl?String(lbl):'',String(phase));
if(!_o[String(envId)].config&&$1.serverConfig&&typeof $1.serverConfig==='object'){_o[String(envId)].config=$1.serverConfig;}
});}
}
var _cp=_az();var _cq=Object.keys(_cp);for(var nk=0;nk<_cq.length;nk++){var _dz=_cq[nk];_bv(_dz,_cp[_dz].label,'connected');if(!_o[_dz].config)_o[_dz].config=_cp[_dz].config;}
if(reg&&q.primaryConfigAtom){var _dA=$f(reg,q.primaryConfigAtom,null);if(_dA&&typeof _dA==='object'){var _im=(q.primaryEnvIdAtom&&$f(reg,q.primaryEnvIdAtom,null))||
(_dA.environment&&_dA.environment.environmentId)||'primary';var _fA=String(_im);var _dr=(_dA.environment&&(_dA.environment.label||_dA.environment.hostname))||'主设备 (本机)';
_bv(_fA,String(_dr),'connected');if(!_o[_fA].config)_o[_fA].config=_dA;}
}
var devices=[];var _gg=Object.keys(_o);for(var ek=0;ek<_gg.length;ek++){var item=_o[_gg[ek]];var cfg=item.config||_cH(item.environmentId);
var connected=item.phase==='connected'||Boolean(cfg);devices.push({environmentId:item.environmentId,label:item.label,phase:connected&&item.phase==='idle'?'connected':item.phase,
connected:connected,configLoaded:Boolean(cfg),entries:cfg?_a_(item.environmentId,cfg):[]
});}
devices.sort(function(a,b){if(a.connected!==b.connected)return a.connected?-1:1;return String(a.label||'').localeCompare(String(b.label||''));});
var _hC=reg&&reg.nodes instanceof Map?reg.nodes.size:0;var $o={updatedAtMs:Date.now(),debugInfo:'reg='+_hC+' cat='+_fy+' cfg='+_cq.length,devices:devices
};q.snapshot=$o;return $o;}
function $X(){var q=st.quota;if(q.emitTimer)return;q.emitTimer=setTimeout(function(){q.emitTimer=null;$w();$a();},80);}
function $Z(){var q=st.quota;var reg=st.sharedRegistry;if(!reg)return;var _cJ=q.catalogValueAtom||(q.catalog&&q.catalog.catalogValueAtom)||null;if(_cJ&&!q.catalogUnsub){try{
q.catalogUnsub=reg.subscribe(_cJ,function(_cK){var $Y=_aE(_cK);if($Y&&$Y.entries instanceof Map){$Y.entries.forEach(function(entry,envId){
var id=String((entry&&entry.environment&&entry.environment.environmentId)||envId||'');if(!id)return;if(q.catalog&&typeof q.catalog.stateAtom==='function'&&!q.stateUnsubs[id]){try{
q.stateUnsubs[id]=reg.subscribe(q.catalog.stateAtom(id),$X);}catch(_){}
}
if(typeof q.configAtomFactory==='function'&&!q.configUnsubs[id]){try{q.configUnsubs[id]=reg.subscribe(q.configAtomFactory(id),$X);}catch(_){}
}
});}
$X();},{immediate:true});}catch(_){}
}
if(q.serverConfigsAtom&&!q.configsMapUnsub){try{q.configsMapUnsub=reg.subscribe(q.serverConfigsAtom,$X);}catch(_){}
}
if(q.presentationsWithProvidersAtom&&!q.presWithProvidersUnsub){try{q.presWithProvidersUnsub=reg.subscribe(q.presentationsWithProvidersAtom,$X);}catch(_){}
}
var _fB=q.primaryStateAtom||q.primaryConfigAtom;if(_fB&&!q.primaryUnsub){try{q.primaryUnsub=reg.subscribe(_fB,$X);}catch(_){}
}
}
async function $q(){var q=st.quota;var _hD=(q.testHooksActive?$r(st.sharedRegistry):$p(st.sharedRegistry))&&Boolean(q.catalog||q.catalogValueAtom)&&
Boolean(q.configAtomFactory||q.serverConfigsAtom||q.presentationsWithProvidersAtom)&&
(q.testHooksActive||Boolean(q.refreshProvidersCmd&&(q.runAtomCommand||st.conn.runAtomCommand)));if(_hD){q.attached=true;$Z();$w();return true;}
if(q.attaching)return false;q.attaching=true;q.attempts+=1;try{if(!q.testHooksActive){var reg=_C();if(reg)st.sharedRegistry=$k(st.sharedRegistry,reg);}
if(st.sharedRegistry)_n(st.sharedRegistry);var _eN=!$p(st.sharedRegistry)||(!q.catalog&&!q.catalogValueAtom)||
(!q.configAtomFactory&&!q.serverConfigsAtom&&!q.presentationsWithProvidersAtom)||!q.refreshProvidersCmd||!(q.runAtomCommand||st.conn.runAtomCommand);if(!q.testHooksActive&&_eN){
var _v=await _a($A());await _D(_v);if(!q.catalog||!q.configAtomFactory||!q.serverConfigsAtom||!q.refreshProvidersCmd||!q.runAtomCommand){
var _iK=/\/assets\/(?:catalog|themePalette|runtime|entities|button)-[^/?#]*\.js(?:[?#]|$)/i;for(var i=0;i<_v.length;i++){if(!_iK.test(_v[i]))continue;try{
var mod=await import(_v[i]);if(!q.catalog){var _in=_bC(mod);if(_in)q.catalog=_in;}
if(!q.configAtomFactory){var _hT=scanExportsForQuotaConfigFactory(mod);if(_hT)q.configAtomFactory=_hT;}
if(!q.refreshProvidersCmd){var _io=_aX(mod);if(_io)q.refreshProvidersCmd=_io;}
if(!q.runAtomCommand){var _g8=_bQ(mod);if(_g8)q.runAtomCommand=_g8;}
if(!q.serverConfigsAtom){var ks=Object.keys(mod);for(var k=0;k<ks.length;k++){if(_y(mod[ks[k]])==='environment-server-configs'){q.serverConfigsAtom=mod[ks[k]];break;}
}
}
}catch(_){}
}
}
}
if(st.sharedRegistry){_n(st.sharedRegistry);$Z();}
$w();q.attached=Boolean(st.sharedRegistry&&(q.catalog||q.catalogValueAtom||q.serverConfigsAtom||q.presentationsWithProvidersAtom||q.primaryConfigAtom||q.primaryStateAtom)
);if(!q.attached&&!q.testHooksActive&&q.attempts<15&&!q.retryTimer){var _iL=Math.min(10000,1200+q.attempts*800);q.retryTimer=setTimeout(function(){q.retryTimer=null;$q();},_iL);}
$a();return q.attached;}finally{q.attaching=false;}
}
function _bR(_gO,_fY){var q=st.quota;var _hE=_gO?8000:60000;var now=Date.now();if(now-q.lastRemoteRefreshAt<_hE)return 0;
if(!st.sharedRegistry||!q.refreshProvidersCmd||typeof q.refreshProvidersCmd.run!=='function'){return 0;}
var $o=_fY||$w();var _au=Array.isArray($o.devices)?$o.devices:[];var _g9=q.runAtomCommand||st.conn.runAtomCommand;var triggered=0;for(var i=0;i<_au.length;i++){var dev=_au[i];
if(!dev||!dev.connected||!dev.environmentId||dev.environmentId==='primary')continue;try{var $O={environmentId:String(dev.environmentId),input:{limitsOnly:true}};
if(typeof _g9==='function'){Promise.resolve(_g9(st.sharedRegistry,q.refreshProvidersCmd,$O,{reportFailure:false,reportDefect:false
})).catch(function(){});}else{Promise.resolve(q.refreshProvidersCmd.run(st.sharedRegistry,$O)).catch(function(){});}
triggered+=1;}catch(_){}
}
if(triggered>0)q.lastRemoteRefreshAt=now;return triggered;}
async function $_(_f5){var q=st.quota;await $q();$Z();var $o=$w();var triggered=_bR(_f5!==false,$o);q.refreshing=Boolean(triggered>0||!q.attached);$a();
if(q.followUpTimer1)clearTimeout(q.followUpTimer1);if(q.followUpTimer2)clearTimeout(q.followUpTimer2);if(q.refreshFlagTimer)clearTimeout(q.refreshFlagTimer);
q.followUpTimer1=setTimeout(function(){q.followUpTimer1=null;$w();$a();},1500);q.followUpTimer2=setTimeout(function(){q.followUpTimer2=null;q.refreshing=false;$w();$a();},3500);
q.refreshFlagTimer=setTimeout(function(){q.refreshFlagTimer=null;if(q.refreshing){q.refreshing=false;$a();}
},2200);return $o;}
function friendlyQuotaDriverName(driver,displayName){var _G=String(displayName||'').trim();var $P;switch(driver){case'claudeAgent':$P='Claude Code';break;
case'codex':$P='Codex';break;case'antigravity':$P='Antigravity';break;case'cursor':$P='Cursor';break;case'workbuddy':$P='WorkBuddy';break;case'commandcode':$P='CommandCode';break;
case'grok':$P='Grok';break;case'opencode':$P='OpenCode';break;case'copilot':$P='Copilot';break;case'gemini':$P='Gemini CLI';break;case'pi':$P='Pi';break;
case'muse':$P='Muse Code';break;case'http':$P=_G||'HTTP 额度源';break;default:$P=_G||String(driver||'Agent');break;}
if(_G&&_G.toLowerCase()!==$P.toLowerCase()&&_G.toLowerCase()!==String(driver||'').toLowerCase()){return _G;}
return $P;}
function friendlyQuotaWindowLabel(kind,_hL,_fZ){var _aF=String(_hL||'').trim();var _fC=_aF;var _b6='';if(_aF.slice(-1)===')'){var _eO=_aF.lastIndexOf(' (');if(_eO>0){
_fC=_aF.slice(0,_eO).trim();_b6=_aF.slice(_eO);}
}
var $d=_fC.toLowerCase();var $M=null;if((!_b6&&_fZ===300)||$d==='5h'||$d==='5 hours'||$d==='5 hour'||$d==='5h limit'||$d==='session'||$d==='session limit'){$M='5小时';
}else if($d==='weekly'||$d==='weekly limit'||$d==='week'||$d==='7d'||$d==='7d limit'||$d==='7 days'||$d==='7 day'){$M='本周';
}else if($d==='monthly'||$d==='monthly limit'||$d==='month'||$d==='30d'||$d==='30 days'){$M='本月';}else if($d==='credits'){$M='点数';}else if($d==='total credits'){$M='总点数';
}else if($d==='extra credits'){$M='额外点数';}else if($d==='image generation'){$M='生图额度';}else if($d==='cursor models'){$M='Cursor 模型';}else if($d==='other models'){$M='其他模型';
}else if($d==='on-demand'||$d==='on demand'){$M='按需额度';}
if($M)return $M+_b6;if(_aF)return _aF;if(kind==='session')return'5小时';if(kind==='weekly')return'本周';if(kind==='monthly')return'本月';return'周期额度';}
function formatQuotaResetCountdown(resetsAtMs,_en){if(!resetsAtMs||resetsAtMs<=0)return'';var _d7=resetsAtMs-(_en||Date.now());if(_d7<=60000)return'即将重置';
var _cg=Math.floor(_d7/60000);if(_cg<60)return _cg+'分钟后重置';var _ev=Math.floor(_cg/60);var _ip=_cg%60;if(_ev<24)return _ip===0?(_ev+'小时后重置'):(_ev+'h '+_ip+'m 后重置');
var _iq=Math.floor(_ev/24);var _fD=_ev%24;return _fD===0?(_iq+'天后重置'):(_iq+'天'+_fD+'h后重置');}
function formatQuotaSummaryLine($o,_en){var _au=($o&&Array.isArray($o.devices))?$o.devices:[];var _g_=_aI($o);var _g$=_Y($o);var _gh=($o&&$o.updatedAtMs)||0;var rel;if(!_gh){
rel='待刷新';}else{var _d7=Math.max(0,(_en||Date.now())-_gh);if(_d7<60000)rel='刚刚更新';else if(_d7<3600000)rel=Math.floor(_d7/60000)+'分钟前';else rel=Math.floor(_d7/3600000)+'小时前';}
return'已连 '+_g_+'/'+_au.length+' 台设备 · '+_g$+' 项实时额度 · '+rel;}
function _bJ(entry){var _gK=entry&&Array.isArray(entry.windows)?entry.windows:[];if(_gK.length===0)return-1;var min=101;for(var i=0;i<_gK.length;i++){
if(_gK[i].remainingPercent<min)min=_gK[i].remainingPercent;}
return min>100?-1:min;}
function _d8(entries){return entries.slice().sort(function(a,b){var _hU=a.windows&&a.windows.length>0?1:0;var _hV=b.windows&&b.windows.length>0?1:0;if(_hU!==_hV)return _hV-_hU;
var pa=(a.driver in $m)?$m[a.driver]:99;var pb=(b.driver in $m)?$m[b.driver]:99;if(pa!==pb)return pa-pb;
return String(a.displayName||a.accountHint||a.driver||'').localeCompare(String(b.displayName||b.accountHint||b.driver||''));});}
function mergeQuotasByAgent($o){var _au=($o&&Array.isArray($o.devices))?$o.devices:[];var _dJ=Object.create(null);var _ch=[];for(var d=0;d<_au.length;d++){var dev=_au[d];
var _a$=(dev&&Array.isArray(dev.entries))?dev.entries:[];for(var e=0;e<_a$.length;e++){var entry=_a$[e];if(!entry||!Array.isArray(entry.windows)||entry.windows.length===0)continue;
var _dB='';if(String(entry.accountHint||'').trim()){_dB=String(entry.accountHint).trim().toLowerCase();}else if(String(entry.displayName||'').trim()){
_dB=String(entry.displayName).trim().toLowerCase();}else if(entry.sourceKind==='quota_account'){var _ha=String(entry.key||'').toLowerCase();_dB=String(entry.plan||'').trim()
?(String(entry.plan).trim().toLowerCase()+'::'+_ha)
:_ha;}else{_dB=String(entry.sourceLabel||'').trim().toLowerCase();}
var mergeKey=String(entry.driver||'')+'::'+_dB+'::'+String(entry.sourceLabel||'').trim().toLowerCase();if(!_dJ[mergeKey]){_dJ[mergeKey]=[];_ch.push(mergeKey);}
_dJ[mergeKey].push({deviceLabel:dev.label||dev.environmentId,entry:entry});}
}
var $K=[];for(var k=0;k<_ch.length;k++){var $L=_dJ[_ch[k]];var _d9=$L[0];var _fE=Object.create(null);var _e4=[];for(var i=0;i<$L.length;i++){
if(($L[i].entry.checkedAtMs||0)>=(_d9.entry.checkedAtMs||0))_d9=$L[i];if($L[i].deviceLabel&&!_fE[$L[i].deviceLabel]){_fE[$L[i].deviceLabel]=true;_e4.push($L[i].deviceLabel);}
}
var rep=_d9.entry;$K.push({mergeKey:_ch[k],driver:rep.driver,title:friendlyQuotaDriverName(rep.driver,rep.displayName),accountHint:rep.accountHint,plan:rep.plan,
sourceLabel:rep.sourceLabel,deviceLabels:_e4,windows:rep.windows.slice(),minRemainingPercent:_bJ(rep)
});}
$K.sort(function(a,b){var pa=(a.driver in $m)?$m[a.driver]:99;var pb=(b.driver in $m)?$m[b.driver]:99;if(pa!==pb)return pa-pb;
if(a.minRemainingPercent!==b.minRemainingPercent)return a.minRemainingPercent-b.minRemainingPercent;return String(a.title||'').localeCompare(String(b.title||''));});return $K;}
var _aJ={w:34,h:94};var _aK={w:112,h:30};async function $D(_e_){try{if(typeof GM!=='undefined'&&GM&&typeof GM.setFullscreen==='function'){var cur=false;
if(typeof GM.getFullscreenStatus==='function')cur=Boolean(await GM.getFullscreenStatus());else if(st.fullscreenStatus!==null)cur=st.fullscreenStatus;var next=!cur;
await GM.setFullscreen(next);st.fullscreenStatus=next;var msg=next?'已进入 Focus 全屏（长按胶囊或 ⌥F 退出）':'已退出 Focus 全屏';st.ui.statusNotice=msg;
if(_e_&&!st.ui.drawerOpen)_bA(msg,next?'blue':'green');$a();return next;}
st.ui.statusNotice='当前浏览器未暴露 GM.setFullscreen（仅 iPad Focus 浏览器支持）';if(_e_&&!st.ui.drawerOpen)_bA(st.ui.statusNotice,'amber');$a();return null;}catch(e){
st.ui.statusNotice='切换全屏失败：'+String((e&&e.message)||e||'unknown');$a();return null;}
}
function $2(){return Boolean(doc.documentElement&&doc.documentElement.classList&&doc.documentElement.classList.contains('dark'));}
function _A(edge){return(edge==='left'||edge==='right'||edge==='top'||edge==='bottom')?edge:'bottom';}
function _B(){var vw=($c.visualViewport&&$c.visualViewport.width)||$c.innerWidth||1024;var vh=($c.visualViewport&&$c.visualViewport.height)||$c.innerHeight||768;
return{vw:Math.max(240,vw),vh:Math.max(240,vh)};}
function _av(_ah){var $v=st.ui.fabWrap;if($v&&typeof $v.getBoundingClientRect==='function'){try{var $u=$v.getBoundingClientRect();if($u&&$u.width>0&&$u.height>0){
var _fe=_ah?($u.height>=$u.width):($u.width>=$u.height);if(_fe)return{w:$u.width,h:$u.height};}
}catch(_){}
}
return _ah?_aJ:_aK;}
function _aT(edge,fraction,_gP,_gQ,vw,vh){var e=_A(edge);var _ah=(e==='left'||e==='right');
var f=(typeof fraction==='number'&&Number.isFinite(fraction))?Math.min(1,Math.max(0,fraction)):0.92;if(_ah){var _eP=6;var _bw=16;var _ew=Math.max(_bw,vh-_gQ-118);
var x=e==='left'?_eP:Math.max(_eP,vw-_gP-_eP);var y=_bw+f*(_ew-_bw);return{edge:e,orient:'v',fraction:f,x:Math.round(x),y:Math.round(y),w:_gP,h:_gQ};}
var _gi=10;var _aL=_gi;var _dK=Math.max(_aL,vw-_gP-_gi);var hx=_aL+f*(_dK-_aL);var hy=e==='top'?14:Math.max(16,vh-_gQ-118);
return{edge:e,orient:'h',fraction:f,x:Math.round(hx),y:Math.round(hy),w:_gP,h:_gQ};}
function _bD(left,top,_iZ,_i0,vw,vh){var _ff=Math.max(80,vh-_i0-118);var _hW=[['left',Math.max(0,left)],['right',Math.max(0,vw-(left+_iZ))],['top',Math.max(0,top)],
['bottom',Math.abs(top-_ff)]
];_hW.sort(function(a,b){return a[1]-b[1];});var edge=_hW[0][0];var _ah=(edge==='left'||edge==='right');var _e5=_ah?_aJ:_aK;var fraction;if(_ah){var _bw=16;
var _ew=Math.max(_bw,vh-_e5.h-118);fraction=_ew>_bw?((top-_bw)/(_ew-_bw)):0.5;}else{var _aL=10;var _dK=Math.max(_aL,vw-_e5.w-10);fraction=_dK>_aL?((left-_aL)/(_dK-_aL)):0.5;}
return{edge:edge,fraction:Math.min(1,Math.max(0,fraction)),orient:_ah?'v':'h'
};}
function $z(_cA){var $v=st.ui.fabWrap;if(!$v)return null;var edge=_A(st.config.fabDockEdge);var _ah=(edge==='left'||edge==='right');var orient=_ah?'v':'h';
$v.setAttribute('data-t3-orient',orient);$v.setAttribute('class',_cA?'t3f-fab':'t3f-fab drag');var _ai=_B();var dim=_av(_ah);
var _fF=_aT(edge,st.config.fabDockFraction,dim.w,dim.h,_ai.vw,_ai.vh);$v.style.left=_fF.x+'px';$v.style.top=_fF.y+'px';$v.style.right='auto';$v.style.bottom='auto';
if(!_cA&&typeof requestAnimationFrame==='function'){requestAnimationFrame(function(){if(st.ui.fabWrap)st.ui.fabWrap.setAttribute('class','t3f-fab');});}else{
$v.setAttribute('class','t3f-fab');}
return _fF;}
function snapFabToPoint(left,top){var _ai=_B();var _gj=_A(st.config.fabDockEdge);var _hb=_av(_gj==='left'||_gj==='right');var $o=_bD(left,top,_hb.w,_hb.h,_ai.vw,_ai.vh);
st.config.fabDockEdge=$o.edge;st.config.fabDockFraction=$o.fraction;$3(st.config);return $z(true);}
function _aj(val){var n=Number(val||0)||0;if(n<=0)return'0';return n>99?'99+':String(Math.floor(n));}
function _c2(){if(st.ui.fabWrap||!doc.body)return;$4();var $v=mk('div','t3f-fab');$v.setAttribute('data-t3-focus-ui','true');var _ba=mk('button','t3f-cap','',$v);_ba.type='button';
_ba.setAttribute('data-t3-focus-ui','true');_ba.setAttribute('aria-label','T3 Code iPad 控制台（长按切全屏）');function _cr(dotColor){var item=mk('span','t3f-cap-item dim','',_ba);
var dot=mk('span','t3f-cap-dot','',item);dot.style.background=dotColor;var num=mk('span','t3f-cap-num','0',item);return{item:item,num:num};}
var _fG=_cr('#FBBF24');mk('span','t3f-cap-sep','',_ba);var _gk=_cr('#60A5FA');mk('span','t3f-cap-sep','',_ba);var _fH=_cr('#34D399');doc.body.appendChild($v);st.ui.fabWrap=$v;
st.ui.capsuleBtn=_ba;st.ui.attnEl=_fG.item;st.ui.attnNumEl=_fG.num;st.ui.runEl=_gk.item;st.ui.runNumEl=_gk.num;st.ui.compEl=_fH.item;st.ui.compNumEl=_fH.num;var startX=0;
var startY=0;var _dC=0;var _d_=0;var _fi=112;var _fj=30;var _ak=false;var _N=false;var _al=null;var $W=null;function _ci(){if(_al){clearTimeout(_al);_al=null;}
}
$v.addEventListener('pointerdown',function(e){$W=e.pointerId!==undefined?e.pointerId:1;startX=e.clientX||0;startY=e.clientY||0;var _ai=_B();
var _hc=$v.getAttribute('data-t3-orient')==='v';var _hd=_av(_hc);_fi=_hd.w;_fj=_hd.h;var _eQ=parseFloat($v.style.left);var _fI=parseFloat($v.style.top);
if(!Number.isFinite(_eQ)||!Number.isFinite(_fI)){var _fJ=_aT(st.config.fabDockEdge,st.config.fabDockFraction,_fi,_fj,_ai.vw,_ai.vh);_eQ=_fJ.x;_fI=_fJ.y;}
_dC=_eQ;_d_=_fI;_ak=false;_N=false;_ci();_al=setTimeout(function(){_al=null;if(_ak||$W===null)return;_N=true;
var $u=(typeof $v.getBoundingClientRect==='function')?$v.getBoundingClientRect():null;var rx=($u&&$u.width>0)?($u.left+$u.width/2):(_dC+_fi/2);
var ry=($u&&$u.height>0)?($u.top+$u.height/2):(_d_+_fj/2);_a0(rx,ry);try{if(navigator.vibrate)navigator.vibrate(18);}catch(_){}
$D(true);},_f2);try{$v.setPointerCapture(e.pointerId);}catch(_){}
});$v.addEventListener('pointermove',function(e){var pid=e.pointerId!==undefined?e.pointerId:1;if($W!==pid)return;var dx=(e.clientX||0)-startX;var dy=(e.clientY||0)-startY;
if(Math.hypot(dx,dy)>8){_ci();_ak=true;}
if(_ak){var _ai=_B();var _hF=Math.min(Math.max(4,_ai.vw-_fi-4),Math.max(4,_dC+dx));var _h$=Math.min(Math.max(4,_ai.vh-_fj-4),Math.max(4,_d_+dy));
$v.setAttribute('class','t3f-fab drag');$v.style.left=Math.round(_hF)+'px';$v.style.top=Math.round(_h$)+'px';}
});function _ia(e){_ci();var pid=e.pointerId!==undefined?e.pointerId:1;if($W!==null&&$W!==pid)return;$W=null;$v.setAttribute('class','t3f-fab');if(_N){_N=false;_ak=false;return;}
if(_ak){_ak=false;var _fK=parseFloat($v.style.left);var _gl=parseFloat($v.style.top);if(Number.isFinite(_fK)&&Number.isFinite(_gl)){snapFabToPoint(_fK,_gl);}else{$z(true);}
}else{_c7();}
}
$v.addEventListener('pointerup',_ia);$v.addEventListener('pointercancel',function(){_ci();$W=null;_ak=false;_N=false;$z(true);});$z(false);_5();}
function _5(){if(!st.ui.attnNumEl||!st.ui.runNumEl||!st.ui.compNumEl)return;var r=st.radar;var bg=st.bgSync;var _ir=st.config.threadRadar?r.attentionCount:0;
var run=Math.max(st.config.bgThreadSync?bg.syncedCount:0,st.config.threadRadar?r.runningCount:0);var _is=st.config.threadRadar?r.completedCount:0;
st.ui.attnNumEl.textContent=_aj(_ir);st.ui.runNumEl.textContent=_aj(run);st.ui.compNumEl.textContent=_aj(_is);
if(st.ui.attnEl)st.ui.attnEl.setAttribute('class','t3f-cap-item'+(_ir>0?'':' dim'));if(st.ui.runEl)st.ui.runEl.setAttribute('class','t3f-cap-item'+(run>0?'':' dim'));
if(st.ui.compEl)st.ui.compEl.setAttribute('class','t3f-cap-item'+(_is>0?'':' dim'));}
function _2(){st.ui.drawerOpen=false;st.ui.statusNotice='';if(st.ui.drawerUnlockTimer){clearTimeout(st.ui.drawerUnlockTimer);st.ui.drawerUnlockTimer=null;}
st.ui.drawerInteracting=false;st.ui.drawerScrollLockUntil=0;st.ui.pendingDrawerRender=false;st.ui.lastRenderKey='';st.ui.lastRenderedTab='';st.ui.lastRenderedFilter='';
st.ui.listEl=null;if(st.ui.backdropEl&&st.ui.backdropEl.parentNode)st.ui.backdropEl.parentNode.removeChild(st.ui.backdropEl);st.ui.backdropEl=null;st.ui.drawerEl=null;}
function _g(){if(st.ui.drawerUnlockTimer)clearTimeout(st.ui.drawerUnlockTimer);var _it=Math.max(80,st.ui.drawerScrollLockUntil-Date.now()+25);
st.ui.drawerUnlockTimer=setTimeout(function(){st.ui.drawerUnlockTimer=null;if(!st.ui.drawerOpen)return;if(st.ui.drawerInteracting||Date.now()<st.ui.drawerScrollLockUntil){_g();
return;}
if(st.ui.pendingDrawerRender){st.ui.pendingDrawerRender=false;$b(false);}
},_it);}
function _cs(){var _ib=$2()?'1':'0';var _aM=[st.ui.activeTab,_ib,st.ui.statusNotice,String(st.fullscreenStatus),String(Boolean(st.config.keyboardShortcuts))
];if(st.ui.activeTab==='radar'){_aM.push(String(Boolean(st.config.threadRadar)));_aM.push(st.ui.radarFilter);
_aM.push(st.radar.attentionCount,st.radar.runningCount,st.radar.completedCount,st.radar.totalCount);var _iu=[];var $L=st.radar.threads||[];for(var i=0;i<$L.length&&i<60;i++){
_iu.push($L[i].id+':'+$L[i].bucket+':'+$L[i].reason+':'+$L[i].title+':'+($L[i].projectName||''));}
_aM.push(_iu.join('|'));return _aM.join('#');}
if(st.ui.activeTab==='quota'){var _aC=st.quota.snapshot||{updatedAtMs:0,debugInfo:'',devices:[]};var _dL=Array.isArray(_aC.devices)?_aC.devices:[];var _iv=[];
for(var d=0;d<_dL.length;d++){var dev=_dL[d];var _iw=[];var _a$=Array.isArray(dev.entries)?dev.entries:[];for(var e=0;e<_a$.length;e++){var _ix=[];
var ws=Array.isArray(_a$[e].windows)?_a$[e].windows:[];for(var w=0;w<ws.length;w++)_ix.push(ws[w].remainingPercent+'@'+ws[w].resetsAtMs);
_iw.push(_a$[e].key+':'+_a$[e].unavailableReason+':'+_ix.join(','));}
_iv.push(dev.environmentId+'='+(dev.connected?'1':'0')+'/'+_iw.join(';'));}
_aM.push(String(Boolean(st.config.quotaGroupByDevice)));_aM.push(String(Boolean(st.quota.refreshing)));_aM.push(_aC.debugInfo||'');_aM.push(_iv.join('|'));return _aM.join('#');}
_aM.push(JSON.stringify(st.config),String(Boolean(st.ui.phraseEditorOpen)),String(Boolean(st.ui.backupOpen)),st.imgPreload.loadedUrls.size,st.imgPreload.blobUrls.size,
st.conn.openSockets.size,st.conn.phase,String(Boolean(st.wakeLock.active)),st.wakeLock.lastError||'',st.bgSync.syncedCount,st.radar.runningCount,String(Boolean(st.radar.attached)),
String(Boolean(st.quota.attached))
);return _aM.join('#');}
function $b(_gO){var $J=st.ui.drawerEl;if(!$J)return;$4();var _gm=_cs();if(!_gO){if(_gm===st.ui.lastRenderKey)return;
if(st.ui.drawerInteracting||Date.now()<st.ui.drawerScrollLockUntil){st.ui.pendingDrawerRender=true;_g();return;}
}
var _fL=st.ui.lastRenderedTab===st.ui.activeTab&&st.ui.lastRenderedFilter===st.ui.radarFilter;var _d$=_fL?($J.scrollTop||0):0;
var _cL=(_fL&&st.ui.listEl)?(st.ui.listEl.scrollTop||0):0;st.ui.lastRenderKey=_gm;st.ui.lastRenderedTab=st.ui.activeTab;st.ui.lastRenderedFilter=st.ui.radarFilter;
st.ui.pendingDrawerRender=false;st.ui.listEl=null;var _ea=$2();_i(st.ui.backdropEl,_ea);_i($J,_ea);$J.innerHTML='';var container=mk('div','t3f-dr-in','',$J);
var _he=mk('div','t3f-hd','',container);var _e6=mk('div','t3f-hd-l','',_he);mk('div','t3f-ht','T3 Code',_e6);mk('span','t3f-tag','iPad v2.2.6',_e6);
var _c3=mk('button','t3f-cls','',_he);_c3.type='button';_c3.setAttribute('aria-label','关闭');
_c3.innerHTML='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
_c3.addEventListener('click',_2);var _ct=st.radar.attentionCount+st.radar.runningCount+st.radar.completedCount;var _cM=_Y(st.quota.snapshot);
var _hG=mk('div','t3f-tabs','',container);[['radar',_ct>0?('会话雷达 ('+_ct+')'):'会话雷达'],['quota',_cM>0?('设备额度 ('+_cM+')'):'设备额度'],['settings','功能设置']
].forEach(function(_aw){var tb=mk('button','t3f-tab'+(st.ui.activeTab===_aw[0]?' on':''),_aw[1],_hG);tb.type='button';tb.addEventListener('click',function(){st.ui.activeTab=_aw[0];
if(_aw[0]==='quota')$_(false);$b(true);});});if(st.ui.statusNotice)mk('div','t3f-note',st.ui.statusNotice,container);function $T(label,_gt,_id,onClick){
var b=mk('button','t3f-fbtn'+(_id?' pri':''));b.type='button';if(_gt)mk('span','t3f-icw','',b).innerHTML=_gt;mk('span','',label,b);b.addEventListener('click',onClick);return b;}
var _eR=(st.fullscreenStatus===true)?'退出全屏':((st.fullscreenStatus===false)?'Focus 全屏':'切换全屏');
var _fM='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
var _cu='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>';
if(st.ui.activeTab==='radar'){var _hf=mk('div','t3f-fgrid','',container);[['active','活跃 '+_ct],['attention','待处理 '+st.radar.attentionCount],
['running','运行中 '+st.radar.runningCount],['completed','完成 '+st.radar.completedCount],['all','全部 '+st.radar.totalCount]
].forEach(function(_aw){var fb=mk('button','t3f-fpill'+(st.ui.radarFilter===_aw[0]?' on':''),_aw[1],_hf);fb.type='button';fb.addEventListener('click',function(){
st.ui.radarFilter=_aw[0];$b(true);});});var _c4=mk('div','t3f-list','',container);st.ui.listEl=_c4;var _W=st.radar.threads.filter(function(item){var f=st.ui.radarFilter;
if(f==='active')return item.bucket==='attention'||item.bucket==='running'||item.bucket==='completed';if(f==='all')return true;return item.bucket===f;});if(!st.config.threadRadar){
mk('div','t3f-empty','会话雷达已关闭，请在「功能设置」中开启。',_c4);}else if(_W.length===0){mk('div','t3f-empty',st.radar.totalCount>0?'当前筛选暂无会话，可切到「全部」查看。':'暂未检测到会话数据（请确认页面已完成加载）。',_c4);}else{
for(var ti=0;ti<_W.length;ti++){(function(item,_eA,_ie){var _dD=mk('button','t3f-rbtn'+(_ie?' div':''),'',_c4);_dD.type='button';
var _dE=item.bucket==='running'&&item.reason==='waiting';var dotColor=item.bucket==='attention'
?(item.reason==='failed'?'#EF4444':'#F59E0B')
:(_dE?'#8B5CF6':(item.bucket==='running'?'#3B82F6':(item.bucket==='completed'?'#22C55E':'#94A3B8')));mk('span','t3f-dot','',_dD).style.background=dotColor;
var _gn=mk('div','t3f-col','',_dD);var _hg=item.bucket==='idle'?'空闲':_cc(item.reason==='failed'?'failed':item.bucket,item.reason);var _hH=item.bucket==='attention'
?(item.reason==='failed'?'err':'warn')
:(_dE?'wait':(item.bucket==='running'?'run':(item.bucket==='completed'?'ok':'idle')));var _cG=_bG(item.projectName);var _go=mk('div','t3f-rhead','',_gn);
mk('div','t3f-rproj',_cG?String(item.projectName).trim():item.title,_go);mk('span','t3f-rstat '+_hH,_hg,_go);mk('div','t3f-rsub',_cG?item.title:'无项目',_gn);
if(_eA<5&&st.config.keyboardShortcuts)mk('span','t3f-hk','⌥'+(_eA+1),_dD);_dD.addEventListener('click',function(){_2();_an(item.environmentId||'',item.id);});
})(_W[ti],st.radar.threads.indexOf(_W[ti]),ti>0);}
}
var _eb=mk('div','t3f-acts','',container);_eb.appendChild($T(_eR,_fM,true,function(){$D(true);}));_eb.appendChild($T('测试提醒','',false,function(){api.testRadarAlert();
st.ui.statusNotice='已发出测试顶部提醒与状态检测';$b(true);}));_eb.appendChild($T('刷新',_cu,false,function(){$B();$q();}));}else if(st.ui.activeTab==='quota'){
var _aC=st.quota.snapshot||{updatedAtMs:0,debugInfo:'',devices:[]};var _iy=Date.now();var _iz=mk('div','t3f-qtop','',container);
mk('div','t3f-qsum',formatQuotaSummaryLine(_aC,_iy),_iz);var _hX=mk('div','t3f-qctrl','',_iz);var _iW=mk('div','t3f-qseg','',_hX);
[[true,'按设备'],[false,'按 Agent']].forEach(function(_aw){var sb=mk('button','t3f-segb'+(st.config.quotaGroupByDevice===_aw[0]?' on':''),_aw[1],_iW);sb.type='button';
sb.addEventListener('click',function(){st.config.quotaGroupByDevice=_aw[0];$3(st.config);$b(true);});});var _gp=mk('button','t3f-eb',st.quota.refreshing?'刷新中...':'刷新',_hX);
_gp.type='button';_gp.addEventListener('click',function(){$_(true);});function _ex(_t,pct){var cls=pct>50?'ok':(pct>=20?'warn':'bad');mk('span','t3f-qpill '+cls,'剩余 '+pct+'%',_t);}
function _a1(_t,title,_e$,_hp,windows,_dN,_if){var blk=mk('div','t3f-qblk'+(_if?' first':''),'',_t);var row=mk('div','t3f-qrow','',blk);var left=mk('div','t3f-col','',row);
mk('div','t3f-tt',title,left);if(_e$.length>0)mk('div','t3f-st',_e$.join(' · '),left);if(_hp>=0)_ex(row,_hp);if(_dN&&_dN.length>0){var _ic=mk('div','t3f-qchips','',blk);
for(var ci=0;ci<_dN.length;ci++){mk('span','t3f-qchip',_dN[ci],_ic);}
}
for(var wi=0;wi<windows.length;wi++){var win=windows[wi];var _iA=mk('div','t3f-qwin','',blk);var _gq=mk('div','t3f-qwl','',_iA);
mk('span','',friendlyQuotaWindowLabel(win.kind,win.label,win.windowDurationMins),_gq);var cd=formatQuotaResetCountdown(win.resetsAtMs,_iy);
mk('span','',win.remainingPercent+'%'+(cd?(' · '+cd):''),_gq);var trk=mk('div','t3f-qtrk','',_iA);var bar=mk('div','t3f-qbar','',trk);
bar.style.width=Math.max(0,Math.min(100,win.remainingPercent))+'%';bar.style.background=win.remainingPercent>50?'#22C55E':(win.remainingPercent>=20?'#F59E0B':'#EF4444');}
}
function _aU(_t,_dF){var _dX=friendlyQuotaDriverName(_dF.driver,_dF.displayName);var msg=_dF.unavailableReason==='needs_usage_access'
?(_dX+'：需在电脑端 T3 Code 授权读取用量权限（Usage Access）')
:(_dX+'：读取失败'+(_dF.unavailableMessage?('（'+_dF.unavailableMessage+'）'):''));mk('div','t3f-qwarn',msg,_t);}
var _dL=Array.isArray(_aC.devices)?_aC.devices:[];if(_dL.length===0){var _e7=mk('div','t3f-card','',container);
mk('div','t3f-empty','暂未读取到设备额度，请确认已在桌面端 T3 Code 登录或配置 HTTP 额度源。',_e7);if(_aC.debugInfo)mk('div','t3f-qmuted','诊断：'+_aC.debugInfo,_e7);}else if(st.config.quotaGroupByDevice){
for(var di=0;di<_dL.length;di++){var dev=_dL[di];var _dM=mk('div','t3f-card','',container);var _gL=mk('div','t3f-qhd','',_dM);var _iX=mk('span','t3f-dot','',_gL);
_iX.style.background=dev.connected?'#22C55E':'#94A3B8';var _iY=mk('div','t3f-col','',_gL);mk('div','t3f-tt',dev.label||dev.environmentId,_iY);
mk('span','t3f-tag',dev.connected?'在线':'离线',_gL);var _gr=_d8(Array.isArray(dev.entries)?dev.entries:[]);var _c5=[];var _aq=[];var _j=[];for(var ei=0;ei<_gr.length;ei++){
var ent=_gr[ei];if(ent.windows&&ent.windows.length>0)_c5.push(ent);else if(ent.unavailableReason==='source_error'||ent.unavailableReason==='needs_usage_access')_aq.push(ent);
else _j.push(ent);}
if(_c5.length===0){for(var ni=0;ni<_aq.length;ni++)_aU(_dM,_aq[ni]);if(_aq.length===0||_j.length>0){var _cN;if(!dev.connected&&!dev.configLoaded)_cN='设备当前未连接，暂无可展示的额度数据';
else if(!dev.configLoaded)_cN='正在等待该设备同步 Agent 配置…';else if(_j.length>0){var _fN=[];for(var mi=0;mi<_j.length;mi++){
var fn=friendlyQuotaDriverName(_j[mi].driver,_j[mi].displayName);if(_fN.indexOf(fn)===-1)_fN.push(fn);}
_cN='已启用 '+_fN.join(' · ')+'（暂未上报订阅剩余额度）';}else{_cN='该设备暂未配置或上报 Agent 额度';}
mk('div','t3f-qmuted',_cN,_dM);}
}else{for(var li=0;li<_c5.length;li++){var le=_c5[li];var _iB=friendlyQuotaDriverName(le.driver,le.displayName);var _fk=[];if(le.sourceLabel)_fk.push(le.sourceLabel);
if(le.plan)_fk.push(le.plan);if(le.accountHint)_fk.push(le.accountHint);_a1(_dM,_iB,_fk,_bJ(le),le.windows,[],false);}
for(var ni2=0;ni2<_aq.length;ni2++)_aU(_dM,_aq[ni2]);if(_j.length>0){var _eS=[];for(var mi2=0;mi2<_j.length;mi2++){
var fn2=friendlyQuotaDriverName(_j[mi2].driver,_j[mi2].displayName);if(_eS.indexOf(fn2)===-1)_eS.push(fn2);}
mk('div','t3f-qmuted','无订阅额度上报：'+_eS.join(' · '),_dM);}
}
}
}else{var _c6=mergeQuotasByAgent(_aC);if(_c6.length===0){var _hh=mk('div','t3f-card','',container);mk('div','t3f-empty','当前所有在线设备均未上报实时剩余额度。',_hh);
if(_aC.debugInfo)mk('div','t3f-qmuted','诊断：'+_aC.debugInfo,_hh);}else{var _iM=mk('div','t3f-card','',container);for(var ai=0;ai<_c6.length;ai++){var mg=_c6[ai];var _fl=[];
if(mg.sourceLabel)_fl.push(mg.sourceLabel);if(mg.plan)_fl.push(mg.plan);if(mg.accountHint)_fl.push(mg.accountHint);
_a1(_iM,mg.title,_fl,mg.minRemainingPercent,mg.windows,mg.deviceLabels,ai===0);}
}
}
var _fO=mk('div','t3f-acts','',container);_fO.appendChild($T(_eR,_fM,true,function(){$D(true);}));_fO.appendChild($T(st.quota.refreshing?'刷新中...':'刷新额度',_cu,false,function(){
$_(true);}));}else{var _hI=mk('div','t3f-chips','',container);function _r(text,cls,dotColor){var _eK=mk('span','t3f-chip'+(cls?(' '+cls):''),'',_hI);
mk('span','t3f-cdot','',_eK).style.background=dotColor;mk('span','',text,_eK);}
var _c_=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(!st.config.bgThreadSync&&!st.config.threadRadar)_r('后台同步已关','','#94A3B8');
else if(_c_>0)_r('同步 · '+_c_+' 运行','b','#3B82F6');else if(st.bgSync.mounted||st.radar.attached)_r('雷达/同步就绪','g','#22C55E');else _r('等待挂载','a','#F59E0B');
if(!st.wakeLock.supported)_r('不支持亮屏锁','','#94A3B8');else if(st.config.wakeLockMode==='off')_r('亮屏锁关','','#94A3B8');else if(st.wakeLock.active)_r('亮屏生效','g','#22C55E');
else _r('亮屏待机','','#94A3B8');_r('图片 '+st.imgPreload.loadedUrls.size+' (缓存 '+st.imgPreload.blobUrls.size+')','','#94A3B8');
if(st.conn.openSockets.size>0)_r('WS 就绪 ('+st.conn.openSockets.size+')','g','#22C55E');else if(st.conn.phase==='reconnecting')_r('极速重连中','a','#F59E0B');
else _r('WS 待连接','','#94A3B8');function tog(_i1,title,_fs,_aG,key,div,fn,_f0,_gu){var row=mk('div','t3f-row'+(div?' div':''),'',_i1);var left=mk('div','t3f-col','',row);
mk('div','t3f-rt',title,left);mk('div','t3f-rd',_fs,left);if(_f0&&_gu){var eb=mk('button','t3f-eb',_f0,row);eb.type='button';eb.addEventListener('click',_gu);}
var sw=mk('button','t3f-sw'+(_aG?' on':''),'',row);sw.type='button';sw.setAttribute('role','switch');sw.setAttribute('aria-checked',_aG?'true':'false');
sw.setAttribute('aria-label',title);mk('span','t3f-thm','',sw);sw.addEventListener('click',function(){if(key){st.config[key]=!_aG;$3(st.config);}
if(fn)fn(!_aG);});}
mk('div','t3f-gh','后台与提醒',container);var _hY=mk('div','t3f-card','',container);[['切会话后台持续加载','切换对话时继续拉取运行结果',st.config.bgThreadSync,'bgThreadSync',_ab,'',null],
['唤醒极速重连与假死断开','切回前台/切网时自动跳过退避并清理假死连接',st.config.fastReconnect,'fastReconnect',function(n){if(n)$V('settings');else $a();},'立即重连',function(){$V('manual');
st.ui.statusNotice='已触发极速重连与假死检测';$b(true);}],['多会话雷达与顶部提醒','后台待审批/完成/出错时顶部横幅提示',st.config.threadRadar&&st.config.radarAlerts,'',function(n){
st.config.threadRadar=n;st.config.radarAlerts=n;$3(st.config);_ar();},'',null],['提醒提示音','状态变化弹出横幅时轻响提示',st.config.radarSound,'radarSound',$a,'',null]
].forEach(function(sp,idx){tog(_hY,sp[0],sp[1],sp[2],sp[3],idx>0,sp[4],sp[5],sp[6]);});var _gs=mk('div','t3f-row div','',_hY);var _fP=mk('div','t3f-col','',_gs);
mk('div','t3f-rt','亮屏防休眠',_fP);mk('div','t3f-rd',st.wakeLock.lastError?('受限: '+st.wakeLock.lastError):'运行自动亮屏，空闲30秒释放',_fP);var _hi=mk('div','t3f-seg','',_gs);
[['auto','自动'],['always','常亮'],['off','关闭']].forEach(function(_aw){var mb=mk('button','t3f-segb'+(st.config.wakeLockMode===_aw[0]?' on':''),_aw[1],_hi);mb.type='button';
mb.addEventListener('click',function(){st.config.wakeLockMode=_aw[0];$3(st.config);$i();$a();});});mk('div','t3f-gh','触控与阅读',container);var _hZ=mk('div','t3f-card','',container);
var _ey=mk('div','t3f-c2','',_hZ);[['长按触发右键','侧栏长按 0.46s 菜单','longPressContextMenu',_F],['快捷短语栏','输入栏上方常用胶囊','quickPhrasesEnabled',function(){$t();$a();}],
['图片手势灯箱','双击/双指缩放与下滑关闭','imageLightbox',$a],['聊天图片预加载','后台预解析与缓存图片','imagePreload',_m],['回到底部按钮','上翻历史显示 ↓ 回底','scrollToBottomBtn',function(){$F();$a();}],
['长代码自动折叠','超过 18 行代码点击展开','codeBlockFold',function(){$F();$a();}],['外接键盘快捷键','⌥F全屏 ⌥M面板 ⌥1~5 ⌥↓','keyboardShortcuts',$a],
['Litong 浅色主题','侧栏按状态分色显示卡片','litongTheme',function(){__();$a();}]
].forEach(function(sp,idx){tog(_ey,sp[0],sp[1],st.config[sp[2]],sp[2],idx>=2,sp[3],idx===1?(st.ui.phraseEditorOpen?'收起':'管理'):'',idx===1?function(){
st.ui.phraseEditorOpen=!st.ui.phraseEditorOpen;$b(true);}:null);if(idx%2===1&&_ey.lastChild)_ey.lastChild.setAttribute('class',_ey.lastChild.getAttribute('class')+' odd');});
if(st.ui.phraseEditorOpen){var pe=mk('div','t3f-pe','',_hZ);var _dN=mk('div','t3f-pwrap','',pe);(st.config.quickPhrases||[]).forEach(function(_iN,_i2){
var pc=mk('span','t3f-pchip','',_dN);mk('span','',_iN,pc);var del=mk('button','t3f-pdel','×',pc);del.type='button';_a2(del,'click',function(){
st.config.quickPhrases.splice(_i2,1);$3(st.config);$t();$b(true);});});var _fQ=mk('div','t3f-prow','',pe);var inp=mk('input','t3f-inp','',_fQ);inp.type='text';
inp.placeholder='新增常用指令...';var _hj=mk('button','t3f-ibtn pri','添加',_fQ);_hj.type='button';_a2(_hj,'click',function(){var val=String(inp.value||'').trim().slice(0,80);
if(!val)return;if(st.config.quickPhrases.indexOf(val)===-1)st.config.quickPhrases.push(val);$3(st.config);$t();$b(true);});var _hk=mk('button','t3f-ibtn','默认',_fQ);
_hk.type='button';_a2(_hk,'click',function(){st.config.quickPhrases=_7.slice();$3(st.config);$t();$b(true);});}
if(st.ui.backupOpen){var _iC=mk('div','t3f-bbox','',container);var bTa=mk('textarea','t3f-ta','',_iC);bTa.value=api.exportConfig();var _iD=mk('div','t3f-brow','',_iC);
_iD.appendChild($T('复制 JSON','',false,function(){try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(bTa.value);}catch(_){}
st.ui.statusNotice='配置 JSON 已尝试复制到剪贴板（也可全选文本框复制）';$b(true);}));_iD.appendChild($T('应用导入','',true,function(){
st.ui.statusNotice=api.importConfig(bTa.value)?'配置已导入并立即生效':'JSON 格式无效，未修改配置';$b(true);}));}
var _ec=mk('div','t3f-acts','',container);_ec.appendChild($T(_eR,_fM,true,function(){$D(true);}));_ec.appendChild($T('重新检测',_cu,false,function(){
st.ui.statusNotice='已刷新运行状态、设备额度与预加载队列';$B();$q();}));_ec.appendChild($T('备份/恢复','',false,function(){st.ui.backupOpen=!st.ui.backupOpen;$b(true);}));}
mk('div','t3f-hint','提示：拖拽悬浮胶囊贴左右边变竖排、贴上下边变横排 · 长按直接切换全屏 · 侧栏长按打开右键菜单',container);$J.appendChild(container);$J.scrollTop=_d$;if(st.ui.listEl&&_cL>0)st.ui.listEl.scrollTop=_cL;}
function _c7(){if(st.ui.drawerOpen||!doc.body)return;$4();st.ui.drawerOpen=true;st.ui.lastRenderKey='';st.ui.lastRenderedTab='';st.ui.lastRenderedFilter='';
st.ui.pendingDrawerRender=false;st.ui.drawerInteracting=false;st.ui.drawerScrollLockUntil=0;var _ea=$2();var _Z=mk('div','t3f-bk');_Z.setAttribute('data-t3-focus-ui','true');
_i(_Z,_ea);_Z.style.cssText='z-index:2147483645';_Z.addEventListener('click',function(e){if(e.target===_Z)_2();});var $J=mk('div','t3f-dr','',_Z);
$J.setAttribute('data-t3-focus-ui','true');_i($J,_ea);function _cj(){st.ui.drawerInteracting=true;st.ui.drawerScrollLockUntil=Date.now()+1200;}
function _bE(){st.ui.drawerScrollLockUntil=Date.now()+750;_g();}
function _aV(){st.ui.drawerInteracting=false;st.ui.drawerScrollLockUntil=Date.now()+700;_g();}
$J.addEventListener('touchstart',_cj,{capture:true,passive:true});$J.addEventListener('pointerdown',_cj,{capture:true,passive:true});
$J.addEventListener('touchmove',_bE,{capture:true,passive:true});$J.addEventListener('scroll',_bE,{capture:true,passive:true});
$J.addEventListener('wheel',_bE,{capture:true,passive:true});$J.addEventListener('touchend',_aV,{capture:true,passive:true});
$J.addEventListener('touchcancel',_aV,{capture:true,passive:true});$J.addEventListener('pointerup',_aV,{capture:true,passive:true});
$J.addEventListener('pointercancel',_aV,{capture:true,passive:true});doc.body.appendChild(_Z);st.ui.backdropEl=_Z;st.ui.drawerEl=$J;$b(true);var _e8=function(){
_Z.style.opacity='1';$J.style.opacity='1';$J.style.transform='scale(1)';};if(typeof requestAnimationFrame==='function')requestAnimationFrame(_e8);else setTimeout(_e8,16);}
function $a(){_5();if(st.ui.drawerOpen)$b(false);}
function _iE(){_ca();$4();__();_c2();_bN();_b3();_ay();_b4();_F();_ab();_ar();_m();$t();$F();$i();setTimeout(function(){$q();},600);_a2(doc,'visibilitychange',function(){
if(doc.visibilityState==='visible'){$B();$q();}else{$e();$i();}
});_a2($c,'pageshow',function(){$B();$q();});_a2($c,'resize',function(){$z(false);});if($c.visualViewport&&typeof $c.visualViewport.addEventListener==='function'){
$c.visualViewport.addEventListener('resize',function(){$z(false);});}
_a2($c,'focus',$i);_a2($c,'online',function(){if(st.config.fastReconnect)$V('online');$B();$_(false);});_a2(doc,'pointerdown',function(){
if(st.config.wakeLockMode!=='off'&&!st.wakeLock.active)$i();},{passive:true});}
var api={getState:function(){return{config:Object.assign({},st.config,{quickPhrases:(st.config.quickPhrases||[]).slice()}),fab:{dockEdge:_A(st.config.fabDockEdge),
dockFraction:st.config.fabDockFraction,
orientation:(st.ui.fabWrap&&st.ui.fabWrap.getAttribute('data-t3-orient'))||((st.config.fabDockEdge==='left'||st.config.fabDockEdge==='right')?'v':'h')
},bgSync:{mounted:st.bgSync.mounted,syncedCount:st.bgSync.syncedCount,state:st.bgSync.state
},radar:{enabled:st.config.threadRadar,attached:st.radar.attached,source:st.radar.source,attentionCount:st.radar.attentionCount,runningCount:st.radar.runningCount,
completedCount:st.radar.completedCount,totalCount:st.radar.totalCount,alertCount:st.radar.alertCount,threads:st.radar.threads.slice()
},quota:{attached:st.quota.attached,refreshing:st.quota.refreshing,connectedDeviceCount:_aI(st.quota.snapshot),totalLiveQuotas:_Y(st.quota.snapshot),
debugInfo:(st.quota.snapshot&&st.quota.snapshot.debugInfo)||'',devices:((st.quota.snapshot&&st.quota.snapshot.devices)||[]).slice()
},longPress:{enabled:st.config.longPressContextMenu,triggerCount:st.longPress.triggerCount,cssApplied:Boolean(doc.getElementById(_aZ))
},wakeLock:{supported:st.wakeLock.supported,active:st.wakeLock.active,lastError:st.wakeLock.lastError,lastRecoveredAt:st.wakeLock.lastRecoveredAt
},imagePreload:{loadedCount:st.imgPreload.loadedUrls.size,pendingCount:_dQ(),blobCachedCount:st.imgPreload.blobUrls.size
},lightbox:{open:st.lightbox.open,index:st.lightbox.index,scale:st.lightbox.scale
},scrollBtnVisible:st.scroll.visible,codeFoldCssApplied:Boolean(doc.getElementById(_bd)),litongThemeApplied:Boolean(doc.getElementById(_6)),fastReconnect:{
enabled:st.config.fastReconnect,wrapped:st.conn.wrapped,openCount:st.conn.openSockets.size,connectingCount:st.conn.connectingSockets.size,phase:st.conn.phase,
reconnectCount:st.conn.reconnectCount,zombieCuts:st.conn.zombieCuts
}
};},setConfig:function(_gR){if(_gR&&typeof _gR==='object'){_bT(st.config,_gR);$3(st.config);__();_F();_ab();_ar();_m();$t();$F();$i();$z(false);$a();}
return api.getState();},toggleFullscreen:function(toast){return $D(toast);},recheckNow:function(){$B();$q();},refreshQuota:function(){return $_(true);},
preloadThreadImages:preloadThreadImages,openPanel:_c7,closePanel:_2,openThread:_an,insertPhrase:_bp,openLightbox:_br,closeLightbox:closeLightbox,scrollToBottom:_as,
forceReconnect:$V,_test:{setConnDeps:function($n){if(!$n||typeof $n!=='object')return;if('catalog'in $n)st.conn.catalog=$n.catalog;
if('runAtomCommand'in $n)st.conn.runAtomCommand=$n.runAtomCommand;if('retryAtom'in $n)st.conn.retryAtom=$n.retryAtom;if('registry'in $n&&$n.registry)st.sharedRegistry=$n.registry;
},setQuotaDeps:function($n){if(!$n||typeof $n!=='object')return;st.quota.testHooksActive=true;if('registry'in $n&&$n.registry)st.sharedRegistry=$n.registry;
if('catalog'in $n)st.quota.catalog=$n.catalog;if('catalogValueAtom'in $n)st.quota.catalogValueAtom=$n.catalogValueAtom;
if('configAtomFactory'in $n)st.quota.configAtomFactory=$n.configAtomFactory;if('serverConfigsAtom'in $n)st.quota.serverConfigsAtom=$n.serverConfigsAtom;
if('presentationsWithProvidersAtom'in $n)st.quota.presentationsWithProvidersAtom=$n.presentationsWithProvidersAtom;
if('refreshProvidersCmd'in $n)st.quota.refreshProvidersCmd=$n.refreshProvidersCmd;if('runAtomCommand'in $n)st.quota.runAtomCommand=$n.runAtomCommand;
if(st.sharedRegistry)_n(st.sharedRegistry);$Z();$w();},setImageDeps:function($n){if(!$n||typeof $n!=='object')return;if('registry'in $n&&$n.registry)st.sharedRegistry=$n.registry;
if('assetsApi'in $n)st.imgPreload.assetsApi=$n.assetsApi;if('sessionStore'in $n)st.imgPreload.sessionStore=$n.sessionStore;
if('threadStore'in $n)st.imgPreload.threadStore=$n.threadStore;if('threadsAtom'in $n)st.imgPreload.threadsAtom=$n.threadsAtom;},snapFabToPoint:snapFabToPoint,
getQuotaHelpers:function(){return{inferQuotaAccountMeta:inferQuotaAccountMeta,friendlyQuotaDriverName:friendlyQuotaDriverName,friendlyQuotaWindowLabel:friendlyQuotaWindowLabel,
formatQuotaResetCountdown:formatQuotaResetCountdown,mergeQuotasByAgent:mergeQuotasByAgent,formatQuotaSummaryLine:formatQuotaSummaryLine,
scanExportsForQuotaConfigFactory:scanExportsForQuotaConfigFactory
};}
},testRadarAlert:function(){var target=st.radar.threads[0]||{id:'demo-thread',environmentId:'',title:'测试会话：等待你的审批确认',projectName:'T3 Code',reason:'approval'
};_am(target,'attention');return true;},exportConfig:function(){return JSON.stringify(st.config,null,2);},importConfig:function(_eU){try{
var $h=(typeof _eU==='string')?JSON.parse(_eU):_eU;if(!$h||typeof $h!=='object')return false;api.setConfig($h);return true;}catch(_){return false;}
}
};$c.__t3IpadFocusSuite=api;if($c!==window)window.__t3IpadFocusSuite=api;if(doc.readyState==='loading'){doc.addEventListener('DOMContentLoaded',_iE,{once:true});}else{_iE();}
})();
