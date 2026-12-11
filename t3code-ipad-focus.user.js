// ==UserScript==
// @name T3 Code iPad Focus 增强套件
// @name:zh-CN T3 Code iPad Focus 增强套件
// @namespace https://app.t3.codes/
// @version 2.2.8
// @author T3 Code iPad
// @homepageURL https://github.com/xtongtong/t3code-ipad-userscript
// @downloadURL https://raw.githubusercontent.com/xtongtong/t3code-ipad-userscript/main/t3code-ipad-focus.user.js
// @updateURL https://raw.githubusercontent.com/xtongtong/t3code-ipad-userscript/main/t3code-ipad-focus.user.js
// @description iPad Focus 浏览器增强：三态灵动悬浮胶囊（四边吸附自动横竖排）、跨设备 Agent/Magpie 额度面板、全局断连遮罩与诊断、微信语音/IME发送防回显、4 源大图预加载与灯箱缓存复用、唤醒极速重连与假死断开、多会话雷达、快捷短语栏、长代码折叠、键盘快捷键与LitongTheme浅色卡片
// @match https://app.t3.codes/*
// @match https://t3-direct.ricemiso.com/*
// @run-at document-idle
// @grant GM.setFullscreen
// @grant GM.getFullscreenStatus
// @grant GM_getValue
// @grant GM_setValue
// @grant unsafeWindow
// ==/UserScript==
(function(){'use strict';var $d=(typeof unsafeWindow!=='undefined'&&unsafeWindow)?unsafeWindow:window;if($d.__t3IpadFocusSuiteInstalled){return;}
$d.__t3IpadFocusSuiteInstalled=true;if($d!==window){window.__t3IpadFocusSuiteInstalled=true;}
var doc=typeof document!=='undefined'?document:(($d&&$d.document)||null);function _dn(v){return typeof v==='function';}
function _C(t,ev,fn,o){if(t&&_dn(t.addEventListener))t.addEventListener(ev,fn,o);}
function ga(el,k){return(el&&_dn(el.getAttribute))?el.getAttribute(k):null;}
function pd(e){if(e&&_dn(e.preventDefault))e.preventDefault();}
function _if(id,css,en){var p=doc&&(doc.head||doc.documentElement);if(!p)return;var ex=doc.getElementById(id);if(!en){if(ex&&ex.parentNode)ex.parentNode.removeChild(ex);return;}
if(!ex){ex=doc.createElement('style');ex.id=id;ex.textContent=css;p.appendChild(ex);}
else if(ex.textContent!==css)ex.textContent=css;}
var _cB='t3_ipad_focus_suite_v1';var _aJ='t3-ipad-litong-css';var _bN='t3-ipad-longpress-css';var _b1='t3-ipad-codefold-css';var _hK='t3-ipad-ui-css';var _gH=460;var _ev=10;
var _hL=520;var _fE=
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
'e-600))\n) {\n  background: #450a0a !important;\n  border: 2px solid #ef4444 !important;\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2) !important;\n}\n';var _aK=['继续','先分析原因，先别改代码','跑一下测试并修复报错','用中文简洁总结改动','提交代码并推送'
];var _f1={bgThreadSync:true,fastReconnect:true,threadRadar:true,radarAlerts:true,radarSound:false,longPressContextMenu:true,wakeLockMode:'auto',imagePreload:true,
imageLightbox:true,quickPhrasesEnabled:true,quickPhrasesCollapsed:false,quickPhrases:_aK.slice(),scrollToBottomBtn:true,codeBlockFold:true,keyboardShortcuts:true,litongTheme:true,
quotaGroupByDevice:true,connectionOverlay:true,imeEchoGuard:true,fabDockEdge:'bottom',fabDockFraction:0.92,fabBottomPx:128
};function _fi(list){if(!Array.isArray(list))return _aK.slice();var out=[];for(var i=0;i<list.length&&out.length<16;i++){var s=String(list[i]||'').trim().slice(0,80);
if(s&&out.indexOf(s)===-1)out.push(s);}
return out;}
function _cM(target,$f){if(!$f||typeof $f!=='object')return;var _gV=['bgThreadSync','fastReconnect','threadRadar','radarAlerts','radarSound',
'longPressContextMenu','imagePreload','imageLightbox','quickPhrasesEnabled','quickPhrasesCollapsed','scrollToBottomBtn',
'codeBlockFold','keyboardShortcuts','litongTheme','quotaGroupByDevice','connectionOverlay','imeEchoGuard'
];for(var i=0;i<_gV.length;i++){var k=_gV[i];if(typeof $f[k]==='boolean')target[k]=$f[k];}
if($f.wakeLockMode==='auto'||$f.wakeLockMode==='always'||$f.wakeLockMode==='off'){target.wakeLockMode=$f.wakeLockMode;}
if(Array.isArray($f.quickPhrases)){target.quickPhrases=_fi($f.quickPhrases);}
if($f.fabDockEdge==='left'||$f.fabDockEdge==='right'||$f.fabDockEdge==='top'||$f.fabDockEdge==='bottom'){target.fabDockEdge=$f.fabDockEdge;}
if(typeof $f.fabDockFraction==='number'&&Number.isFinite($f.fabDockFraction)){target.fabDockFraction=Math.min(1,Math.max(0,$f.fabDockFraction));}
if(typeof $f.fabBottomPx==='number'&&Number.isFinite($f.fabBottomPx)){target.fabBottomPx=$f.fabBottomPx;}
}
function _ig(){var $W=Object.assign({},_f1,{quickPhrases:_aK.slice()});try{var _ih=(typeof GM_getValue==='function')?GM_getValue(_cB,null):null;
var raw=(typeof _ih==='string'&&_ih)?_ih:((typeof localStorage!=='undefined')?localStorage.getItem(_cB):null
);if(raw)_cM($W,JSON.parse(raw));}catch(_){}
return $W;}
function _m(cfg){var _hP=JSON.stringify(cfg);try{if(typeof localStorage!=='undefined')localStorage.setItem(_cB,_hP);}catch(_){}
try{if(typeof GM_setValue==='function')GM_setValue(_cB,_hP);}catch(_){}
}
var st={config:_ig(),sharedRegistry:null,discoveredChunkUrls:null,bgSync:{mounted:false,syncedCount:0,state:'idle',unsub:null,timer:null,attempts:0,attaching:false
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
reconnectCount:0,zombieCuts:0,zombieTimer:null,handlesPromise:null,catalog:null,retryAtom:null,runAtomCommand:null,hadAnySocket:false,lastWsErrorAt:0,lastWsClose:null,
catalogSubUnsub:null,envUnsubs:Object.create(null),shellUnsubs:Object.create(null),lastRetryByEnv:Object.create(null),domObserver:null,domDebounceTimer:null,watchdogTimer:null,
routeHooksInstalled:false,attachRetryTimer:null,attachRetryCount:0,lastEnvSnapSig:'',summary:{phase:'ready_idle',envLabel:'',stage:'',attempt:0,retryAt:0,errorKind:'',detail:'',
reasons:[],openWsCount:0,connectingWsCount:0
},overlayEl:null,overlayVisible:false,overlayShowTimer:null,overlayHideTimer:null,overlayStuckTimer:null,overlayTimedOut:false,overlayLastSig:'',registryOverride:null
},imeGuard:{installed:false,lastNonEmptyText:'',lastNonEmptyAt:0,pendingSendText:'',pendingSendAt:0,activeEcho:null,observedEditor:null,editorObserver:null,postTimers:[],
totalWipes:0
},quota:{attached:false,attaching:false,refreshing:false,catalog:null,catalogValueAtom:null,configAtomFactory:null,serverConfigsAtom:null,presentationsWithProvidersAtom:null,
primaryEnvIdAtom:null,primaryConfigAtom:null,primaryStateAtom:null,refreshProvidersCmd:null,runAtomCommand:null,catalogUnsub:null,configsMapUnsub:null,presWithProvidersUnsub:null,
primaryUnsub:null,stateUnsubs:Object.create(null),configUnsubs:Object.create(null),emitTimer:null,followUpTimer1:null,followUpTimer2:null,refreshFlagTimer:null,retryTimer:null,
attempts:0,lastRemoteRefreshAt:0,snapshot:{updatedAtMs:0,debugInfo:'',devices:[]}
},ui:{fabWrap:null,capsuleBtn:null,attnEl:null,runEl:null,compEl:null,attnNumEl:null,runNumEl:null,compNumEl:null,backdropEl:null,drawerEl:null,listEl:null,drawerOpen:false,
activeTab:'radar',radarFilter:'active',phraseEditorOpen:false,backupOpen:false,statusNotice:'',lastRenderKey:'',lastRenderedTab:'',lastRenderedFilter:'',drawerInteracting:false,
drawerScrollLockUntil:0,drawerUnlockTimer:null,pendingDrawerRender:false
}
};var _ii=12000;function _D(v){return Boolean(v&&typeof v==='object'&&('read'in v||'init'in v||'_tag'in v||Array.isArray(v.label)));}
function $l(obj){return Boolean(obj&&typeof obj==='object'&&typeof obj.mount==='function'&&typeof obj.subscribe==='function'&&typeof obj.get==='function'&&obj.nodes instanceof Map
);}
function $w(obj){return $l(obj)&&obj.nodes.size>0;}
function $k(a,b){if(!$l(a))return $l(b)?b:null;if(!$l(b))return a;return b.nodes.size>a.nodes.size?b:a;}
function _el(el){if(!el)return null;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];
if(k.indexOf('__reactContainer$')===0||k.indexOf('__reactFiber$')===0){return el[k];}
}
}catch(_){}
return null;}
function _7(){var $6=$w(st.sharedRegistry)?st.sharedRegistry:null;if($6&&$6.nodes.size>=15)return $6;try{if($d&&$w($d.__t3AtomRegistry)){$6=$k($6,$d.__t3AtomRegistry);
if($6&&$6.nodes.size>=15){st.sharedRegistry=$6;return $6;}
}
}catch(_){}
var _iD=doc.getElementById('root')||doc.body;var _gn=_el(_iD)||(doc.body&&doc.body!==_iD?_el(doc.body):null);if(!_gn)return $6;var _gQ=[_gn];var _hQ=0;while(_gQ.length>0&&_hQ<_ii){
var _bZ=_gQ.pop();_hQ+=1;if(!_bZ)continue;if(_bZ.memoizedProps&&$l(_bZ.memoizedProps.value)){$6=$k($6,_bZ.memoizedProps.value);if($6&&$6.nodes.size>=15)break;}
var dep=_bZ.dependencies&&_bZ.dependencies.firstContext;while(dep){var ctx=dep.context;if(ctx){if($l(ctx._currentValue)){$6=$k($6,ctx._currentValue);if($6&&$6.nodes.size>=15)break;
}
if($l(ctx._currentValue2)){$6=$k($6,ctx._currentValue2);if($6&&$6.nodes.size>=15)break;}
}
dep=dep.next;}
if($6&&$6.nodes.size>=15)break;if(_bZ.sibling)_gQ.push(_bZ.sibling);if(_bZ.child)_gQ.push(_bZ.child);}
if($6){st.sharedRegistry=$k(st.sharedRegistry,$6);if($w(st.sharedRegistry)&&$d){try{$d.__t3AtomRegistry=st.sharedRegistry;}catch(_){}
}
return st.sharedRegistry;}
return $6;}
function $G(){var _8=Object.create(null);var out=[];var origin=(typeof location!=='undefined'&&location.origin)||'';var _ew=origin?(origin+'/assets/'):'';function _iE(raw){
if(!raw||typeof raw!=='string')return;try{var _cN=new URL(raw,origin||'https://app.t3.codes').href;if(_ew&&_cN.indexOf(_ew)!==0)return;var _cC=_cN.split('#')[0].split('?')[0];
if(!_cC.endsWith('.js'))return;if(!_8[_cN]){_8[_cN]=true;out.push(_cN);}
}catch(_){}
}
try{if(typeof performance!=='undefined'&&typeof performance.getEntriesByType==='function'){var entries=performance.getEntriesByType('resource')||[];
for(var i=0;i<entries.length;i++){_iE(entries[i]&&entries[i].name);}
}
}catch(_){}
try{var nodes=doc.querySelectorAll('link[rel="modulepreload"][href], script[src]');for(var j=0;j<nodes.length;j++){_iE(nodes[j].getAttribute('href')||nodes[j].getAttribute('src'));
}
}catch(_){}
return out;}
async function $X(_hw){var $W=(_hw||[]).slice();var _8=Object.create(null);var _go=false;var _bv=false;var _fF=false;for(var i=0;i<$W.length;i++){_8[$W[i]]=true;
if(/\/assets\/button-[^/?#]+\.js/i.test($W[i]))_go=true;if(/\/assets\/catalog-[^/?#]+\.js/i.test($W[i]))_bv=true;if(/\/assets\/themePalette-[^/?#]+\.js/i.test($W[i]))_fF=true;}
if(_go&&_bv&&_fF)return $W;if(Array.isArray(st.discoveredChunkUrls)&&st.discoveredChunkUrls.length>0){for(var d=0;d<st.discoveredChunkUrls.length;d++){
if(!_8[st.discoveredChunkUrls[d]]){_8[st.discoveredChunkUrls[d]]=true;$W.push(st.discoveredChunkUrls[d]);}
}
return $W;}
if(typeof fetch!=='function')return $W;var _bw=(typeof location!=='undefined'&&location.origin)||'https://app.t3.codes';var _aL=[];for(var e=0;e<$W.length;e++){
if(/\/assets\/(?:index|main)-[^/?#]+\.js/i.test($W[e])){_aL.push($W[e]);}
}
var _d2=[];var _bR=Object.create(null);async function _e8(url){if(!url||_bR[url])return;_bR[url]=true;try{var res=await fetch(url,{credentials:'same-origin'});
if(!res||!res.ok)return;var text=await res.text();var re=/(?:\/assets\/|\.\/|\bassets\/)([A-Za-z0-9._-]+\.js)\b/g;var m;while((m=re.exec(text))!==null){
var _fj=new URL('/assets/'+m[1],_bw).href;if(!_8[_fj]){_8[_fj]=true;$W.push(_fj);_d2.push(_fj);}
if(/\/assets\/main-[^/?#]+\.js/i.test(_fj)&&!_bR[_fj]){_aL.push(_fj);}
}
}catch(_){}
}
for(var idx=0;idx<_aL.length&&idx<4;idx++){await _e8(_aL[idx]);}
if(_d2.length>0)st.discoveredChunkUrls=_d2;return $W;}
async function _b2(url,_dm){try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++){var hit=_dm(mod[keys[k]]);if(hit)return hit;}
}catch(_){}
return null;}
async function _T(_u,_jb,_ix,_dm){var _bn=Object.create(null);for(var i=0;i<_u.length;i++){var u1=_u[i];if(!_jb.test(u1))continue;_bn[u1]=true;var h1=await _b2(u1,_dm);
if(h1)return h1;}
var _hR=0;for(var j=0;j<_u.length&&_hR<12;j++){var u2=_u[j];if(_bn[u2]||!_ix.test(u2))continue;_bn[u2]=true;_hR+=1;var h2=await _b2(u2,_dm);if(h2)return h2;}
return null;}
async function _9(_z){var reg=_7();if($w(reg))return reg;var _u=await $X(_z||$G());var _K=reg;var _kM=/\/assets\/(?:button|utils|runtime)-[^/?#]*\.js(?:[?#]|$)/i;
for(var i=0;i<_u.length;i++){if(!_kM.test(_u[i]))continue;try{var mod=await import(_u[i]);var ks=Object.keys(mod);for(var k=0;k<ks.length;k++){var v=mod[ks[k]];if($l(v)){
_K=$k(_K,v);}else if(v&&typeof v==='object'&&('_currentValue'in v||'_currentValue2'in v)){if($l(v._currentValue))_K=$k(_K,v._currentValue);
if($l(v._currentValue2))_K=$k(_K,v._currentValue2);}
}
if($w(_K)&&_K.nodes.size>=15)break;}catch(_){}
}
if(_K){st.sharedRegistry=$k(st.sharedRegistry,_K);if($w(st.sharedRegistry)&&$d){try{$d.__t3AtomRegistry=st.sharedRegistry;}catch(_){}
}
return st.sharedRegistry;}
return _K;}
var _e9=35;function _cO(registry){if(!registry||!(registry.nodes instanceof Map))return null;var _aP=registry.nodes.keys();var _i;while(!(_i=_aP.next()).done){var atom=_i.value;
if(atom&&typeof atom==='object'&&Array.isArray(atom.label)&&atom.label[0]==='web-running-thread-keep-alive'){return atom;}
}
return null;}
function _ex(_hx){if(!_hx||typeof _hx.forEach!=='function')return 0;var _fG=0;try{_hx.forEach(function(_hy){if(_hy&&typeof _hy.size==='number')_fG+=_hy.size;});}catch(_){}
return _fG;}
async function _bx(){var bg=st.bgSync;if(!st.config.bgThreadSync||bg.mounted||bg.attaching)return;bg.attaching=true;try{var _z=$G();var registry=await _9(_z);
var atom=_cO(registry);if(!atom){atom=await _T(_z,/\/assets\/entities-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:main|runtime|session|thread|store|app|index)[^/?#]*\.js(?:[?#]|$)/i,
function(v){return(v&&typeof v==='object'&&Array.isArray(v.label)&&v.label[0]==='web-running-thread-keep-alive')?v:null;}
);}
if(!st.config.bgThreadSync||bg.mounted)return;if(registry&&atom){bg.unsub=registry.subscribe(atom,function(val){bg.syncedCount=_ex(val);bg.state='active';$o();$a();},
{immediate:true}
);bg.mounted=true;bg.state='active';bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
$o();$a();return;}
bg.state='waiting';$a();bg.attempts+=1;if(st.config.bgThreadSync&&!bg.mounted&&bg.attempts<_e9){if(bg.timer)clearTimeout(bg.timer);
bg.timer=setTimeout(_bx,bg.attempts<10?1200:3000);}
}catch(_){bg.state='waiting';$a();}finally{bg.attaching=false;}
}
function _aQ(){var bg=st.bgSync;if(st.config.bgThreadSync){if(!bg.mounted){bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
_bx();}else{$a();}
}else{if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
if(typeof bg.unsub==='function'){try{bg.unsub();}catch(_){}
}
bg.unsub=null;bg.mounted=false;bg.syncedCount=0;bg.state='disabled';$o();$a();}
}
var _d3=30000;function _aR(){if(st.wakeLock.idleTimer){clearTimeout(st.wakeLock.idleTimer);st.wakeLock.idleTimer=null;}
}
async function _b3(){_aR();var _jh=st.wakeLock.sentinel;st.wakeLock.sentinel=null;st.wakeLock.active=false;if(_jh&&typeof _jh.release==='function'){
try{await _jh.release();}catch(_){}
}
$a();}
async function _b4(){if(!st.wakeLock.supported||st.wakeLock.sentinel||st.wakeLock.requesting)return;if(typeof document!=='undefined'&&doc.visibilityState==='hidden')return;
st.wakeLock.requesting=true;try{var sentinel=await navigator.wakeLock.request('screen');
if(st.config.wakeLockMode==='off'||(typeof document!=='undefined'&&doc.visibilityState==='hidden')){
if(sentinel&&typeof sentinel.release==='function'){try{await sentinel.release();}catch(_){}}
return;}
st.wakeLock.sentinel=sentinel;st.wakeLock.active=true;st.wakeLock.lastError='';if(sentinel&&typeof sentinel.addEventListener==='function'){
sentinel.addEventListener('release',function(){if(st.wakeLock.sentinel===sentinel){st.wakeLock.sentinel=null;st.wakeLock.active=false;$a();}
});}
$a();}catch(err){st.wakeLock.active=false;st.wakeLock.lastError=(err&&err.name)?err.name:'Blocked';$a();}finally{st.wakeLock.requesting=false;}
}
function $o(){var mode=st.config.wakeLockMode;var visible=(typeof document==='undefined')?true:(doc.visibilityState!=='hidden');if(!st.wakeLock.supported||mode==='off'||!visible){
_b3();return;}
if(mode==='always'){_aR();_b4();return;}
var _hM=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(_hM>0){_aR();_b4();}else if(st.wakeLock.sentinel){if(!st.wakeLock.idleTimer){
st.wakeLock.idleTimer=setTimeout(function(){st.wakeLock.idleTimer=null;if(st.config.wakeLockMode==='auto'&&Math.max(st.bgSync.syncedCount,st.radar.runningCount)===0){_b3();}
},_d3);}
}
}
function $H(){st.wakeLock.lastRecoveredAt=Date.now();if(st.config.fastReconnect){$R('foreground');}else if(!st.conn.catalog){$Y().then(function(){$b(false);});}
if(st.config.bgThreadSync){if(!st.bgSync.mounted){st.bgSync.attempts=0;_bx();}else{$o();}
}
if(st.config.threadRadar){if(!st.radar.attached||st.radar.source!=='entities-visible'){st.radar.attempts=0;_bU();}else{$I();}
}
if(st.config.imagePreload){_cl();_aS();}
if(st.config.litongTheme)_aN();if(st.config.longPressContextMenu)_b9();if(st.config.quickPhrasesEnabled)_S();if(st.config.codeBlockFold){_cw();_a6();}
$a();}
var _c7=3;var _en=3;var _c8=2;var _dD=240;var _L=180;var $m=40;var _do=12;var _eo=10;var _gI=40;var _f2=40;var _d4=3500;var _ey=15000;var _ez=12000;var _fk=20000;
var _bS=Object.create(null);function _d5(_d0,_hz){while(_d0.size>_hz){var _iF=_d0.values().next().value;if(_iF===undefined)break;_d0.delete(_iF);}
}
function _bh(_d0,url,_hz){_d0.add(url);_d5(_d0,_hz);}
function _e_(){var ip=st.imgPreload;return ip.urlQueue.length+ip.inflightUrls+ip.resolveQueue.length+ip.inflightResolves+ip.hydrateQueue.length+ip.inflightHydrates;}
function _bk(url){return typeof url==='string'&&(/^https?:\/\//i.test(url)||/^blob:/i.test(url));}
function _bT($P){var ip=st.imgPreload;if(!st.config.imagePreload||typeof $P!=='string'||!/^https?:\/\//i.test($P))return;if(ip.blobUrls.has($P)||_bS[$P])return;
if(typeof fetch!=='function'||typeof URL==='undefined'||typeof URL.createObjectURL!=='function')return;_bS[$P]=true;fetch($P,{credentials:'include'})
.then(function(res){if(!res||!res.ok)return null;return res.blob();})
.then(function(blob){if(!blob||!blob.size||blob.size>25*1024*1024)return;if(blob.type&&blob.type.indexOf('image/')!==0)return;
if(!st.config.imagePreload||ip.blobUrls.has($P))return;var _eA=URL.createObjectURL(blob);if(!_eA)return;ip.blobUrls.set($P,_eA);ip.blobOrder.push($P);
while(ip.blobOrder.length>_f2){var _gW=ip.blobOrder.shift();var _gp=ip.blobUrls.get(_gW);ip.blobUrls.delete(_gW);if(_gp&&typeof URL.revokeObjectURL==='function'){
try{URL.revokeObjectURL(_gp);}catch(_){}
}
}
$a();})
.catch(function(){})
.finally(function(){delete _bS[$P];});}
function _f3(){var ip=st.imgPreload;ip.blobOrder.length=0;ip.blobUrls.forEach(function(_eA){if(_eA&&typeof URL!=='undefined'&&typeof URL.revokeObjectURL==='function'){
try{URL.revokeObjectURL(_eA);}catch(_){}
}
});ip.blobUrls.clear();}
function _cu(img){var ip=st.imgPreload;var src=img.currentSrc||img.src||'';if(_bk(src)){_bh(ip.loadedUrls,src,_L);ip.seenUrls.add(src);_d5(ip.seenUrls,_L);
if(/^https?:\/\//i.test(src))_bT(src);}
if(!img.dataset.t3Decoded){img.dataset.t3Decoded='1';if(typeof img.decode==='function')img.decode().catch(function(){});}
$a();}
function _cl(){var ip=st.imgPreload;ip.domFlushTimer=null;if(!st.config.imagePreload)return;try{
var _cP=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img, [role="dialog"] img');
if(!_cP||_cP.length===0)_cP=doc.querySelectorAll('img');for(var i=0;i<_cP.length;i++){var img=_cP[i];
if(!img||(img.closest&&(img.closest('[data-slot="sidebar"]')||img.closest('[data-t3-focus-ui]'))))continue;if(img.getAttribute('loading')==='lazy'||img.loading==='lazy'){try{
img.loading='eager';img.setAttribute('loading','eager');}catch(_){}
}
if(img.complete&&img.naturalWidth>0){_cu(img);}else if(img.src&&!img.dataset.t3Tracked){img.dataset.t3Tracked='1';(function(target){target.addEventListener('load',function(){
if(st.config.imagePreload)_cu(target);},{once:true});})(img);}
}
}catch(_){}
}
function _eB(){var ip=st.imgPreload;if(!st.config.imagePreload||ip.domFlushTimer)return;ip.domFlushTimer=setTimeout(_cl,120);}
function _ep(){var ip=st.imgPreload;if(ip.observer||typeof MutationObserver==='undefined'||!doc.body)return;ip.observer=new MutationObserver(_eB);ip.observer.observe(doc.body,{
childList:true,subtree:true,attributes:true,attributeFilter:['src','loading']
});}
function _eC(){var ip=st.imgPreload;if(ip.observer){try{ip.observer.disconnect();}catch(_){}
ip.observer=null;}
if(ip.domFlushTimer){clearTimeout(ip.domFlushTimer);ip.domFlushTimer=null;}
}
async function _b5(){var ip=st.imgPreload;if(st.sharedRegistry&&ip.assetsApi&&ip.sessionStore&&ip.threadStore)return true;if(ip.initPromise)return ip.initPromise;
ip.initPromise=(async function(){try{var _z=await $X($G());var reg=await _9(_z);if(!ip.assetsApi){ip.assetsApi=await _T(_z,/\/assets\/themePalette-[^/?#]+\.js(?:[?#]|$)/i,
/\/assets\/(?:main|ChatMarkdown|ThreadRouteView|ReadOnlyThreadTimeline|utils)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.createUrl==='function'&&typeof v.createUrls==='function')?v:null;}
);}
if(!ip.sessionStore){ip.sessionStore=await _T(_z,/\/assets\/session-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:runtime|themePalette|main|entities)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.preparedConnectionValueAtom==='function'&&typeof v.sessionStateAtom==='function')?v:null;}
);}
if(!ip.threadStore){ip.threadStore=await _T(_z,/\/assets\/(?:entities|runtime|themePalette)[^/?#]*\.js(?:[?#]|$)/i,
/\/assets\/(?:main|ThreadRouteView|ReadOnlyThreadTimeline)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.stateAtom==='function'&&typeof v.threadAtom==='function')?v:null;}
);}
if(!ip.threadsAtom&&st.radar.threadsAtom){ip.threadsAtom=st.radar.threadsAtom;}
if(!ip.threadsAtom&&reg&&reg.nodes instanceof Map){var _aP=reg.nodes.values();var _i;while(!(_i=_aP.next()).done){var node=_i.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(lbl==='visibleThreadShells'||lbl==='threads'){ip.threadsAtom=node.atom;
if(lbl==='visibleThreadShells')break;}
}
}
return Boolean(reg&&(ip.assetsApi||ip.threadStore));}catch(_){return false;}finally{ip.initPromise=null;}
})();return ip.initPromise;}
function _aM(url){var ip=st.imgPreload;if(!st.config.imagePreload||!_bk(url))return;if(ip.seenUrls.has(url)||ip.loadedUrls.has(url)||ip.failedUrls.has(url)){
if(ip.loadedUrls.has(url)&&!ip.blobUrls.has(url))_bT(url);return;}
_bh(ip.seenUrls,url,_L);ip.urlQueue.push(url);_eD();}
function _eD(){var ip=st.imgPreload;while(st.config.imagePreload&&ip.inflightUrls<_en&&ip.urlQueue.length>0){var url=ip.urlQueue.shift();
if(!url||ip.loadedUrls.has(url)||ip.failedUrls.has(url))continue;ip.inflightUrls+=1;(function($P){var settled=false;var img=new Image();img.decoding='async';
var _eE=setTimeout(function(){_b6(false);},_fk);function _b6(ok){if(settled)return;settled=true;clearTimeout(_eE);ip.inflightUrls=Math.max(0,ip.inflightUrls-1);if(ok){
_bh(ip.loadedUrls,$P,_L);if(typeof img.decode==='function')img.decode().catch(function(){});ip.warmRing.push(img);while(ip.warmRing.length>_gI)ip.warmRing.shift();_bT($P);}else{
_bh(ip.failedUrls,$P,_L);try{img.src='';}catch(_){}
}
$a();_eD();}
img.addEventListener('load',function(){_b6(true);},{once:true});img.addEventListener('error',function(){_b6(false);},{once:true});img.src=$P;})(url);}
}
function _f4(environmentId){var reg=st.sharedRegistry;var ip=st.imgPreload;if(reg&&ip.sessionStore&&typeof ip.sessionStore.preparedConnectionValueAtom==='function'){try{
var conn=reg.get(ip.sessionStore.preparedConnectionValueAtom(environmentId));if(conn&&conn._tag==='Some'&&conn.value&&typeof conn.value.httpBaseUrl==='string'){
return conn.value.httpBaseUrl;}
}catch(_){}
}
if(reg&&reg.nodes instanceof Map){var _aP=reg.nodes.values();var _i;while(!(_i=_aP.next()).done){var node=_i.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(typeof lbl==='string'&&lbl.indexOf('preparedConnection')!==-1&&lbl.indexOf(environmentId)!==-1){
var v=node._value;var _c=v&&v._tag==='Success'?v.value:v;if(_c&&_c._tag==='Some'&&_c.value&&typeof _c.value.httpBaseUrl==='string'){return _c.value.httpBaseUrl;}
}
}
}
return null;}
function _fl(envId,res){if(!res)return'';if(res._tag==='attachment')return envId+'|att|'+res.attachmentId;
if(res._tag==='media-file')return envId+'|mf|'+(res.threadId||'')+'|'+(res.path||'');
if(res._tag==='tool-output-image')return envId+'|toi|'+(res.threadId||'')+'|'+(res.itemId||'')+'|'+String(res.index||0);return envId+'|'+JSON.stringify(res);}
function _Z(envId,resource){var ip=st.imgPreload;if(!st.config.imagePreload||!envId||!resource)return;var key=_fl(envId,resource);if(!key||ip.seenResources.has(key))return;
ip.seenResources.add(key);_d5(ip.seenResources,_dD);ip.resolveQueue.push({envId:envId,resource:resource});_cQ();}
function _cQ(){var ip=st.imgPreload;var reg=st.sharedRegistry;while(st.config.imagePreload&&ip.inflightResolves<_c7&&ip.resolveQueue.length>0){var job=ip.resolveQueue.shift();
if(!job||!reg||!ip.assetsApi)continue;ip.inflightResolves+=1;(function(_c6){var done=false;var unsub=null;var _jX=setTimeout(_eZ,_ey);function _eZ(){if(done)return;done=true;
clearTimeout(_jX);if(typeof unsub==='function'){try{unsub();}catch(_){}
}
ip.inflightResolves=Math.max(0,ip.inflightResolves-1);_cQ();}
try{var _jY=ip.assetsApi.createUrl({environmentId:_c6.envId,input:{resource:_c6.resource}
});unsub=reg.subscribe(_jY,function(res){if(!res)return;if(res._tag==='Success'&&res.value&&typeof res.value.relativeUrl==='string'){var rel=res.value.relativeUrl;var _b0=null;
if(/^https?:\/\//i.test(rel)){_b0=rel;}else{var _hS=_f4(_c6.envId)||(typeof location==='object'?location.origin:null);if(_hS){try{_b0=new URL(rel,_hS).toString();}catch(_){}
}
}
_eZ();if(_b0)_aM(_b0);}else if(res._tag==='Failure'){_eZ();}
},{immediate:true});}catch(_){_eZ();}
})(job);}
}
function _R(rawTarget){if(!rawTarget||typeof rawTarget!=='string')return null;var _cC=rawTarget.trim().replace(/^<|>$/g,'');if(!_cC||/^(?:data:|blob:|#)/i.test(_cC))return null;
try{_cC=decodeURI(_cC);}catch(_){}
if(/^https?:\/\//i.test(_cC))return{kind:'url',value:_cC,hostOnly:false};var _hT=_cC.split('#')[0].split('?')[0];
if(!/\.(?:png|jpe?g|webp|gif|bmp|avif|svg)$/i.test(_hT))return null;var _I=_hT;if(/^file:\/\/\/[a-zA-Z]:[\\/]/.test(_I)){_I=_I.slice('file:///'.length);
}else if(/^file:\/\//i.test(_I)){_I=_I.slice('file://'.length);}
if(!_I)return null;var _kN=_I.charAt(0)==='/'||/^[a-zA-Z]:[\\/]/.test(_I);return{kind:'path',value:_I,hostOnly:!_kN};}
function _aF($f,envId,threadId,$r){if(!$f||$r.count>=$m)return;$r.count+=1;if($f.kind==='url'){_aM($f.value);}else{var res={_tag:'media-file',threadId:threadId,path:$f.value};
if($f.hostOnly)res.hostOnly=true;_Z(envId,res);}
}
function _E(markdown,envId,threadId,$r){if(typeof markdown!=='string')return;var _e0=[];if(markdown.indexOf('![')!==-1){
var _jZ=/!\[[^\]]*\]\((?:<([^>]+)>|([^)\s]+))(?:\s+(?:"[^"]*"|'[^']*'))?\)/g;var m;while((m=_jZ.exec(markdown))!==null)_e0.push(m[1]||m[2]);}
if(markdown.indexOf('<img')!==-1){var _iG=/<img\b[^>]*\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)')/gi;var hm;while((hm=_iG.exec(markdown))!==null)_e0.push(hm[1]||hm[2]);}
for(var i=_e0.length-1;i>=0&&$r.count<$m;i--){_aF(_R(_e0[i]),envId,threadId,$r);}
}
function _e$(att){if(!att||typeof att!=='object'||!att.id)return false;if(att.type==='image')return true;var _ij=String(att.mimeType||'').toLowerCase();
return _ij.indexOf('image/')===0;}
function _c9(attachments,envId,$r){if(!Array.isArray(attachments)||attachments.length===0)return;for(var i=attachments.length-1;i>=0&&$r.count<$m;i--){var att=attachments[i];
if(!_e$(att))continue;$r.count+=1;if(_bk(att.previewUrl))_aM(att.previewUrl);_Z(envId,{_tag:'attachment',attachmentId:att.id});}
}
function _fm(entry){if(!entry||typeof entry!=='object'||entry.type!=='image')return false;var src=entry.source&&typeof entry.source==='object'?entry.source:null;
if(src&&src.type!=='base64')return false;var _ij=String(src?(src.media_type||''):(entry.mimeType||'')).toLowerCase();
return /^image\/(?:png|jpe?g|webp|gif|bmp|avif|svg\+xml)$/i.test(_ij)||_ij.indexOf('image/')===0;}
function _c_(output){if(!output)return[];if(Array.isArray(output))return output;if(typeof output==='object'){if(Array.isArray(output.content))return output.content;
if(output.result&&typeof output.result==='object'){if(Array.isArray(output.result.content))return output.result.content;if(Array.isArray(output.result))return output.result;}
}
return[output];}
function _b7(item){if(!item||typeof item!=='object')return 0;if(item.type!=='dynamic_tool'||item.outputOmitted===true||item.viewedImagePath)return 0;var _iH=_c_(item.output);
var count=0;for(var i=0;i<_iH.length&&count<_do;i++){if(_fm(_iH[i]))count+=1;}
return count;}
function __(item,envId,threadId,$r){if(!item||typeof item!=='object'||$r.count>=$m)return;_c9(item.attachments,envId,$r);var _aC=item.threadId||threadId;
if(typeof item.viewedImagePath==='string'&&item.viewedImagePath.trim()){_aF(_R(item.viewedImagePath),envId,_aC,$r);}
if(Array.isArray(item.images)){for(var ii=item.images.length-1;ii>=0&&$r.count<$m;ii--){var vi=item.images[ii];var vp=typeof vi==='string'?vi:(vi&&(vi.path||vi.url||vi.src));
if(vp)_aF(_R(vp),envId,_aC,$r);}
}
if(typeof item.text==='string')_E(item.text,envId,_aC,$r);if(typeof item.markdown==='string')_E(item.markdown,envId,_aC,$r);
if(typeof item.proposedPlan==='string')_E(item.proposedPlan,envId,_aC,$r);var _gX=_b7(item);for(var ti=0;ti<_gX&&$r.count<$m;ti++){if(!item.id)break;$r.count+=1;
_Z(envId,{_tag:'tool-output-image',threadId:_aC,itemId:item.id,index:ti});}
}
function _v(_ae,envId,threadId){if(!_ae||typeof _ae!=='object')return 0;var $r={count:0};if(Array.isArray(_ae.visibleTurnItems)){
for(var vi=_ae.visibleTurnItems.length-1;vi>=0&&$r.count<$m;vi--){var _fH=_ae.visibleTurnItems[vi];__(_fH&&_fH.item?_fH.item:_fH,envId,threadId,$r);}
}
if(Array.isArray(_ae.turnItems)){for(var ti=_ae.turnItems.length-1;ti>=0&&$r.count<$m;ti--){var _fI=_ae.turnItems[ti];__(_fI&&_fI.item?_fI.item:_fI,envId,threadId,$r);}
}
if(Array.isArray(_ae.messages)){for(var mi=_ae.messages.length-1;mi>=0&&$r.count<$m;mi--){__(_ae.messages[mi],envId,threadId,$r);}
}
return $r.count;}
function _dE(envId,threadId){var reg=st.sharedRegistry;if(!reg||!(reg.nodes instanceof Map))return null;var key='environment-thread-state:'+envId+'\u0000'+threadId;
var _aP=reg.nodes.values();var _i;while(!(_i=_aP.next()).done){var node=_i.value;var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(lbl===key){
var val=node._value;if(val&&val._tag==='Success')val=val.value;if(val&&val.data&&val.data._tag==='Some'&&val.data.value){return val.data.value;}
}
}
return null;}
function _bd(envId,threadId,versionKey,_dT){var ip=st.imgPreload;if(!st.config.imagePreload||!envId||!threadId)return;var tKey=envId+'\u0000'+threadId;
var _ji=String(versionKey||'1');if(ip.hydratedVersions.get(tKey)===_ji||ip.activeHydrates[tKey])return;for(var i=0;i<ip.hydrateQueue.length;i++){if(ip.hydrateQueue[i].tKey===tKey){
ip.hydrateQueue[i].versionKey=_ji;if(_dT){var moved=ip.hydrateQueue.splice(i,1)[0];ip.hydrateQueue.unshift(moved);}
return;}
}
var job={tKey:tKey,envId:envId,threadId:threadId,versionKey:_ji};if(_dT)ip.hydrateQueue.unshift(job);else ip.hydrateQueue.push(job);$a();_ao();}
function _ao(){var ip=st.imgPreload;var reg=st.sharedRegistry;while(st.config.imagePreload&&ip.inflightHydrates<_c8&&ip.hydrateQueue.length>0){var job=ip.hydrateQueue.shift();
if(!job)continue;if(ip.hydratedVersions.get(job.tKey)===job.versionKey||ip.activeHydrates[job.tKey])continue;var _fa=_dE(job.envId,job.threadId);if(_fa){
ip.hydratedVersions.set(job.tKey,job.versionKey);_v(_fa,job.envId,job.threadId);continue;}
if(!reg||!ip.threadStore||typeof ip.threadStore.stateAtom!=='function'){continue;}
ip.activeHydrates[job.tKey]=true;ip.inflightHydrates+=1;(function(_c6){var settled=false;var _cD=null;var unsub=null;function _b6(_hA){if(settled)return;settled=true;
clearTimeout(_eE);if(_cD)clearTimeout(_cD);if(typeof unsub==='function'){try{unsub();}catch(_){}
}
delete ip.activeHydrates[_c6.tKey];ip.inflightHydrates=Math.max(0,ip.inflightHydrates-1);if(_hA)ip.hydratedVersions.set(_c6.tKey,_c6.versionKey);$a();_ao();}
var _eE=setTimeout(function(){_b6(false);},_ez);try{var stateAtom=ip.threadStore.stateAtom({environmentId:_c6.envId,threadId:_c6.threadId});
unsub=reg.subscribe(stateAtom,function(val){if(!val)return;var raw=val&&val._tag==='Success'?val.value:val;if(raw&&raw.data&&raw.data._tag==='Some'&&raw.data.value){
_v(raw.data.value,_c6.envId,_c6.threadId);if(!_cD){_cD=setTimeout(function(){_b6(true);},350);}
}else if(raw&&raw.error){_b6(false);}
},{immediate:true});}catch(_){_b6(false);}
})(job);}
}
function _b8(){var ip=st.imgPreload;if(!st.config.imagePreload||!st.sharedRegistry)return;var _U=[];var _jj=Object.create(null);
var list=Array.isArray(st.radar.threads)?st.radar.threads:[];var _hU={completed:0,attention:0,running:1,idle:2};for(var i=0;i<list.length;i++){var item=list[i];
if(!item||!item.id||!item.environmentId)continue;var k=item.environmentId+'\u0000'+item.id;_jj[k]=true;_U.push({envId:item.environmentId,threadId:item.id,
priority:_hU[item.bucket]!==undefined?_hU[item.bucket]:2,updatedAt:item.updatedAt||0,versionKey:String(item.completedAtMs||item.runId||item.updatedAt||'1')
});}
if(_U.length===0&&ip.threadsAtom){try{var raw=st.sharedRegistry.get(ip.threadsAtom);var _c=raw&&raw._tag==='Success'?raw.value:raw;var arr=Array.isArray(_c)?_c:[];
for(var j=0;j<arr.length;j++){var t=arr[j];if(!t||!t.id||!t.environmentId)continue;if(t.archived===true||t.deleted===true)continue;
if(t.archivedAt!==null&&t.archivedAt!==undefined&&t.archivedAt!=='')continue;var ver=String((t.latestRun&&(t.latestRun.completedAt||t.latestRun.id))||t.updatedAt||'1');_U.push({
envId:String(t.environmentId),threadId:String(t.id),priority:1,updatedAt:Number(t.updatedAt||0)||0,versionKey:ver
});}
}catch(_){}
}
_U.sort(function(a,b){if(a.priority!==b.priority)return a.priority-b.priority;return(b.updatedAt||0)-(a.updatedAt||0);});var top=_U.slice(0,_eo);for(var n=0;n<top.length;n++){
_bd(top[n].envId,top[n].threadId,top[n].versionKey,false);}
_ao();}
function preloadThreadImages(envId,threadId,versionKey,_dT){if(!st.config.imagePreload||!envId||!threadId)return false;_b5().then(function(_ik){
if(!st.config.imagePreload||!_ik)return;_bd(String(envId),String(threadId),String(versionKey||Date.now()),_dT!==false);_ao();});return true;}
async function _aS(){if(!st.config.imagePreload)return;var _ik=await _b5();var reg=st.sharedRegistry;if(!st.config.imagePreload||!_ik||!reg||!(reg.nodes instanceof Map))return;
var _iI='environment-thread-state:';var _aP=reg.nodes.values();var _i;while(!(_i=_aP.next()).done){var node=_i.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(typeof lbl!=='string'||lbl.indexOf(_iI)!==0)continue;var _jk=lbl.slice(_iI.length);
var sep=_jk.indexOf('\u0000');if(sep<=0)continue;var envId=_jk.slice(0,sep);var threadId=_jk.slice(sep+1);if(!envId||!threadId)continue;var val=node._value;
if(val&&val._tag==='Success')val=val.value;if(!val||!val.data||val.data._tag!=='Some'||!val.data.value)continue;_v(val.data.value,envId,threadId);}
_b8();}
function _M(){var ip=st.imgPreload;if(st.config.imagePreload){_ep();_cl();if(!ip.initialScanTimer){ip.initialScanTimer=setTimeout(function(){ip.initialScanTimer=null;_aS();},700);}
if(!ip.scanTimer){ip.scanTimer=setInterval(_aS,_d4);}
}else{_eC();if(ip.initialScanTimer){clearTimeout(ip.initialScanTimer);ip.initialScanTimer=null;}
if(ip.scanTimer){clearInterval(ip.scanTimer);ip.scanTimer=null;}
ip.urlQueue.length=0;ip.resolveQueue.length=0;ip.hydrateQueue.length=0;ip.warmRing.length=0;_f3();}
$a();}
var _kg=['[data-t3-focus-ui="true"]{','--a:rgba(255,255,255,0.94);--b:rgba(15,23,42,0.08);--c:0 22px 54px rgba(15,23,42,0.16),0 2px 10px rgba(15,23,42,0.06);',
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
'.t3f-c2 .t3f-row{padding:7px 10px;}.t3f-c2 .t3f-row.odd{border-left:1px solid var(--g);}.t3f-c2 .t3f-row.full{grid-column:1/-1;border-left:none;}',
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
'[data-t3-dark="1"] .t3f-qwarn{color:#FCD34D;}','.t3f-qmuted{padding:8px 12px;font-size:11px;color:var(--i);border-top:1px solid var(--g);}',
'@keyframes t3f-spin{to{transform:rotate(360deg);}}','.t3f-cov{position:fixed;inset:0;z-index:2147483639;display:flex;align-items:center;justify-content:center;padding:18px;',
'background:rgba(244,246,250,0.84);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);','transition:opacity 180ms ease;opacity:0;}',
'[data-t3-focus-ui="true"][data-t3-dark="1"].t3f-cov{background:rgba(11,15,25,0.86);}','.t3f-cov.show{opacity:1;}',
'.t3f-cov-card{width:min(400px,100%);border-radius:16px;padding:18px 18px 15px;background:var(--a);border:1px solid var(--b);box-shadow:var(--c);color:var(--h);}',
'.t3f-cov-top{display:flex;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;}',
'.t3f-cov-spin{width:14px;height:14px;border-radius:999px;border:2px solid rgba(59,130,246,0.22);border-top-color:#2563EB;animation:t3f-spin 0.85s linear infinite;flex-shrink:0;}',
'.t3f-cov-dot{width:9px;height:9px;border-radius:999px;flex-shrink:0;display:block;}',
'.t3f-cov-badge{font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;line-height:1.4;}','.t3f-cov-badge.blue{background:rgba(59,130,246,0.14);color:var(--r);}',
'.t3f-cov-badge.amber{background:rgba(245,158,11,0.16);color:#B45309;}','.t3f-cov-badge.red{background:rgba(239,68,68,0.15);color:#DC2626;}',
'[data-t3-dark="1"] .t3f-cov-badge.amber{color:#FCD34D;}[data-t3-dark="1"] .t3f-cov-badge.red{color:#FCA5A5;}',
'.t3f-cov-env{font-size:12px;font-weight:600;color:var(--i);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
'.t3f-cov-title{font-size:16px;font-weight:700;line-height:1.35;color:var(--h);margin-bottom:4px;}',
'.t3f-cov-sub{font-size:12.5px;line-height:1.45;color:var(--i);margin-bottom:10px;}',
'.t3f-cov-reasons{background:var(--e);border:1px solid var(--f);border-radius:11px;padding:8px 10px;margin-bottom:12px;display:flex;flex-direction:column;gap:5px;}',
'.t3f-cov-ritem{font-size:11.5px;line-height:1.4;color:var(--p);word-break:break-word;}','.t3f-cov-acts{display:flex;gap:8px;}.t3f-cov-acts .t3f-fbtn{cursor:pointer;}'
].join('');function $7(){_if(_hK,_kg,true);}
function _n(el,_dv){if(el)el.setAttribute('data-t3-dark',_dv?'1':'0');return el;}
function mk(tag,cls,txt,_V){var el=doc.createElement(tag);if(cls)el.setAttribute('class',cls);if(txt!==undefined&&txt!==null)el.textContent=txt;if(_V)_V.appendChild(el);return el;}
function _aN(){var _V=doc.head||doc.documentElement;if(!_V)return;var _A=doc.getElementById(_aJ);if(!st.config.litongTheme){if(_A&&_A.parentNode)_A.parentNode.removeChild(_A);
if(st.cssObserver){try{st.cssObserver.disconnect();}catch(_){}
st.cssObserver=null;}
return;}
if(!_A){_A=doc.createElement('style');_A.id=_aJ;}
if(_A.textContent!==_fE)_A.textContent=_fE;if(_A.parentNode!==_V||_V.lastElementChild!==_A){_V.appendChild(_A);}
if(!st.cssObserver&&typeof MutationObserver!=='undefined'){st.cssObserver=new MutationObserver(function(){if(!st.config.litongTheme)return;var cur=doc.getElementById(_aJ);
var p=doc.head||doc.documentElement;if(!cur||!p||p.lastElementChild===cur)return;var now=Date.now();if(now-st.cssMoveWindowStart>1000){st.cssMoveWindowStart=now;st.cssMoveCount=0;}
if(st.cssMoveCount>=8)return;st.cssMoveCount+=1;p.appendChild(cur);});st.cssObserver.observe(_V,{childList:true});}
}
var _f5=['[data-slot="sidebar"] [data-sidebar-row],','[data-slot="sidebar"] [data-sidebar-row] *:not(input):not(textarea):not([contenteditable="true"]),',
'[data-slot="sidebar"] [role="option"],','[data-slot="sidebar"] [role="option"] *:not(input):not(textarea):not([contenteditable="true"]) {',
'  -webkit-touch-callout: none !important;','  -webkit-user-select: none !important;','  user-select: none !important;','}','[data-slot="sidebar"] input,',
'[data-slot="sidebar"] textarea,','[data-slot="sidebar"] [contenteditable="true"] {','  -webkit-touch-callout: default !important;','  -webkit-user-select: text !important;',
'  user-select: text !important;','}'
].join('\n');function _b9(){_if(_bN,_f5,st.config.longPressContextMenu);}
function _bi(e){return(e&&typeof e.pointerId==='number')?e.pointerId:0;}
function _dF(el){if(!el||el.nodeType!==1)return false;var tag=el.tagName?el.tagName.toUpperCase():'';if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return true;
if(el.isContentEditable)return true;if(typeof el.getAttribute==='function'){var ce=el.getAttribute('contenteditable');if(ce===''||ce==='true'||ce==='plaintext-only')return true;}
return false;}
function _dc(el){if(!el||el.nodeType!==1)return false;if(typeof el.getAttribute==='function'){if(el.getAttribute('data-t3-focus-ui')==='true')return true;
if(el.getAttribute('role')==='menu')return true;}
if(el.classList&&typeof el.classList.contains==='function'&&el.classList.contains('dropdown-glass')){return true;}
return false;}
function _gY(el){var cur=(el&&el.nodeType===3)?el.parentNode:el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('.dropdown-glass, [role="menu"]'))return true;
}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(_dc(cur)&&(!cur.getAttribute||cur.getAttribute('data-t3-focus-ui')!=='true'))return true;cur=cur.parentNode;}
return false;}
function _cm(el){if(!el)return false;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];if(k.indexOf('__reactProps$')===0){var _jH=el[k];
if(_jH&&typeof _jH.onContextMenu==='function')return true;}
}
}catch(_){}
return false;}
function _fJ(el){var cur=el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('[data-slot="sidebar"]'))return true;}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(typeof cur.getAttribute==='function'&&cur.getAttribute('data-slot')==='sidebar')return true;cur=cur.parentNode;}
return false;}
function _dG(_jc){var el=_jc;if(el&&el.nodeType===3)el=el.parentNode;if(!el||el.nodeType!==1)return null;var _d6=el;while(_d6&&_d6!==document&&_d6!==doc.documentElement){
if(_dF(_d6)||_dc(_d6))return null;_d6=_d6.parentNode;}
var cur=el;while(cur&&cur!==document&&cur!==doc.body&&cur!==doc.documentElement&&cur.id!=='root'){if(typeof cur.oncontextmenu==='function')return cur;if(_cm(cur))return cur;
if(typeof cur.getAttribute==='function'){if(cur.getAttribute('data-sidebar-row')!==null)return cur;if(cur.getAttribute('role')==='option'&&_fJ(cur))return cur;
if(cur.getAttribute('data-thread-item')!==null||cur.getAttribute('data-testid')==='sidebar-project-folder'){if(typeof cur.querySelector==='function'){
var row=cur.querySelector('[data-sidebar-row]');if(row)return row;}
}
}
cur=cur.parentNode;}
return null;}
function _bO(x,y){if(!document||!doc.body||typeof doc.createElement!=='function')return;try{$7();var _b_=mk('div','t3f-ripple');_b_.setAttribute('data-t3-focus-ui','true');
_b_.style.cssText='left:'+Math.round(x-20)+'px;top:'+Math.round(y-20)+'px;';doc.body.appendChild(_b_);var _dH=function(){_b_.style.transform='scale(1.15)';_b_.style.opacity='0';};
if(typeof requestAnimationFrame==='function')requestAnimationFrame(_dH);else setTimeout(_dH,16);setTimeout(function(){if(_b_.parentNode)_b_.parentNode.removeChild(_b_);},260);
}catch(_){}
}
function $h(){var lp=st.longPress;if(lp.timer){clearTimeout(lp.timer);lp.timer=null;}
lp.pointerId=null;lp.rawTarget=null;lp.target=null;}
function _b$(){var lp=st.longPress;lp.timer=null;if(!st.config.longPressContextMenu||!lp.target||lp.target.isConnected===false){$h();return;}
var target=lp.target;var rawTarget=(lp.rawTarget&&lp.rawTarget.isConnected!==false)?lp.rawTarget:target;var _kO=(lp.pointerId!==null)?lp.pointerId:0;
var _j0=lp.pointerType||'touch';var clientX=lp.lastX;var clientY=lp.lastY;var screenX=lp.screenX;var screenY=lp.screenY;lp.triggered=true;lp.suppressNativeCtxUntil=Date.now()+900;
if(typeof PointerEvent==='function'&&rawTarget&&typeof rawTarget.dispatchEvent==='function'){lp.ignoringSyntheticCancel=true;try{
rawTarget.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,cancelable:true,composed:true,pointerId:_kO,pointerType:_j0,isPrimary:true
}));}catch(_){}finally{lp.ignoringSyntheticCancel=false;}
}
try{var sel=(typeof window.getSelection==='function')?window.getSelection():null;if(sel&&sel.rangeCount>0&&typeof sel.removeAllRanges==='function')sel.removeAllRanges();}catch(_){}
var _fK=false;lp.dispatchingSynthetic=true;try{var _fL=null;if(typeof MouseEvent==='function'){_fL=new MouseEvent('contextmenu',{bubbles:true,cancelable:true,composed:true,view:$d,
button:2,buttons:2,clientX:clientX,clientY:clientY,screenX:screenX,screenY:screenY
});}else if(document&&typeof doc.createEvent==='function'){_fL=doc.createEvent('MouseEvents');_fL.initMouseEvent('contextmenu',true,true,$d,0,screenX,screenY,clientX,clientY,
false,false,false,false,2,null
);}
if(_fL&&typeof target.dispatchEvent==='function'){target.dispatchEvent(_fL);_fK=true;}
}catch(_){}finally{lp.dispatchingSynthetic=false;}
if(_fK){lp.triggerCount+=1;_bO(clientX,clientY);try{if(typeof navigator!=='undefined'&&typeof navigator.vibrate==='function')navigator.vibrate(15);}catch(_){}
$a();}
}
function _cE(){var lp=st.longPress;if(lp.installed||typeof window==='undefined'||typeof window.addEventListener!=='function')return;lp.installed=true;
window.addEventListener('pointerdown',function(e){if(!st.config.longPressContextMenu)return;if(e.isPrimary===false){$h();return;}
lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;$h();if(e.pointerType==='mouse')return;
if(typeof e.button==='number'&&e.button!==0)return;var target=_dG(e.target);if(!target)return;lp.pointerId=_bi(e);lp.pointerType=e.pointerType||'touch';
lp.rawTarget=(e.target&&e.target.nodeType===3)?e.target.parentNode:e.target;lp.target=target;lp.startX=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:0;
lp.startY=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:0;lp.lastX=lp.startX;lp.lastY=lp.startY;
lp.screenX=(typeof e.screenX==='number'&&Number.isFinite(e.screenX))?e.screenX:lp.startX;lp.screenY=(typeof e.screenY==='number'&&Number.isFinite(e.screenY))?e.screenY:lp.startY;
lp.timer=setTimeout(_b$,_gH);},true);window.addEventListener('pointermove',function(e){if(!lp.timer||_bi(e)!==lp.pointerId)return;
var cx=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:lp.lastX;var cy=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:lp.lastY;lp.lastX=cx;
lp.lastY=cy;if(typeof e.screenX==='number'&&Number.isFinite(e.screenX))lp.screenX=e.screenX;if(typeof e.screenY==='number'&&Number.isFinite(e.screenY))lp.screenY=e.screenY;
if(Math.hypot(cx-lp.startX,cy-lp.startY)>_ev)$h();},true);window.addEventListener('pointerup',function(e){if(lp.pointerId===null||_bi(e)!==lp.pointerId)return;if(lp.triggered){
if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$h();},true);window.addEventListener('pointercancel',function(e){if(lp.ignoringSyntheticCancel)return;if(lp.pointerId===null||_bi(e)!==lp.pointerId)return;if(lp.triggered){
lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$h();},true);window.addEventListener('touchstart',function(e){if(!st.config.longPressContextMenu)return;if(e.touches&&e.touches.length>1)$h();else if(!lp.triggered){
lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
},{capture:true,passive:true});window.addEventListener('touchend',function(e){if(!st.config.longPressContextMenu)return;if(lp.triggered||Date.now()<lp.suppressTouchEndUntil){
if(e.cancelable!==false&&typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=0;}
},{capture:true,passive:false});window.addEventListener('scroll',function(){if(lp.timer)$h();},{capture:true,passive:true});window.addEventListener('contextmenu',function(e){
if(!lp.dispatchingSynthetic&&(lp.triggered||Date.now()<lp.suppressNativeCtxUntil)){if(typeof e.preventDefault==='function')e.preventDefault();
if(typeof e.stopPropagation==='function')e.stopPropagation();if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();}
},true);['click','mousedown','mouseup'].forEach(function(_jd){window.addEventListener(_jd,function(e){if(Date.now()<lp.suppressClickUntil&&!_gY(e.target)){
if(typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();
if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();if(_jd==='click')lp.suppressClickUntil=0;}
},true);});}
function _$(){var lp=st.longPress;_b9();if(!st.config.longPressContextMenu){$h();lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
$a();}
var _gJ=2500;var _cR=2000;var _eF=35;function $8(v){if(typeof v==='number')return Number.isFinite(v)?v:0;if(typeof v==='string'){var _aa=v.trim();if(!_aa)return 0;
if(/^\d+$/.test(_aa)){var num=Number(_aa);return Number.isFinite(num)?num:0;}
var $f=Date.parse(_aa);return Number.isFinite($f)?$f:0;}
return 0;}
function _eG(raw){if(!raw||typeof raw!=='object')return'';if(raw.latestRun&&typeof raw.latestRun==='object'){return String(raw.latestRun.runId||raw.latestRun.id||'');}
return String(raw.latestRunId||raw.runId||'');}
function _f6(raw,pendingCount){var completedAtMs=0,runStatus='';
function res(b,r,k,ls){return{bucket:b,reason:r||'',attentionKey:k||'',completedAtMs:completedAtMs,latestRunStatus:ls!==undefined?ls:runStatus};}
if(!raw||typeof raw!=='object')return res('idle');var rt=(raw.runtime&&typeof raw.runtime==='object')?raw.runtime:null;var rts=String((rt&&rt.status)||'').toLowerCase();
var _kX=String((rt&&rt.lastErrorClass)||'').toLowerCase();var lt=(raw.latestRun&&typeof raw.latestRun==='object')?raw.latestRun:null;
runStatus=String((lt&&(lt.status||lt.state||lt.phase))||raw.runStatus||raw.status||raw.phase||'').toLowerCase();var runId=_eG(raw);
completedAtMs=Math.max($8(lt&&lt.completedAt),$8(raw.completedAt));var _dI=$8(raw.lastVisitedAt);
var _kY=Boolean(completedAtMs>0&&runStatus!=='interrupted'&&runStatus!=='cancelled'&&_dI>0&&completedAtMs>_dI);
var _jl=runStatus==='failed'&&(_dI<=0||completedAtMs<=0||completedAtMs>_dI);var _kZ=String(raw.attentionReason||raw.blockedReason||raw.error||'').toLowerCase();
var _dJ=Number(pendingCount||raw.pendingRequestCount||raw.pendingApprovalCount||0);if(Array.isArray(raw.pendingRequests))_dJ=Math.max(_dJ,raw.pendingRequests.length);
if(Array.isArray(raw.pendingApprovals))_dJ=Math.max(_dJ,raw.pendingApprovals.length);var sub=String(raw.pendingSubagentRequest||'').toLowerCase();
if(raw.hasPendingApprovals===true||sub==='approval'||raw.needsApproval===true||runStatus==='approval'||runStatus==='needs_approval'||_dJ>0)return res('attention','approval','approval:'+(runId||_dJ||'1'));
if(raw.hasPendingUserInput===true||sub==='user_input'||raw.needsInput===true||runStatus==='input'||runStatus==='needs_input'||(!rt&&!lt&&String(raw.status||'').toLowerCase()==='waiting'))return res('attention','input','input:'+(runId||'1'));
if(Number(raw.pendingGuestMessageCount||0)>0||runStatus==='request')return res('attention','request','request:'+Number(raw.pendingGuestMessageCount||1));
if((rts==='failed'&&_kX==='usage_limit')||runStatus==='limited')return res('attention','limited','limited:'+(runId||'1'));
if(rts==='failed'||raw.hasError===true||_kZ==='failed'||(/^(?:failed|error|errored)$/.test(runStatus)&&(_jl||!rt)))return res('attention','failed','failed:'+(runId||completedAtMs||'1'));
if(/^(?:preparing|queued|starting|running|waiting)$/.test(rts)||/^(?:preparing|queued|starting|running|working|waiting_for_children)$/.test(runStatus)||raw.isRunning===true||raw.running===true||raw.remoteWorking===true)
return res('running',(rts==='running'&&raw.blockedOnThreadWait===true)?'waiting':(rts||runStatus||'running'));
if(!raw.hasPendingUserInput&&raw.interactionMode==='plan'&&raw.hasActionableProposedPlan===true)return res('attention','plan','plan:'+(runId||'1'));
if((runStatus==='completed'&&_kY)||(!rt&&!lt&&completedAtMs===0&&_dI===0&&/^(?:completed|done|succeeded)$/.test(runStatus))||raw.unread===true||raw.hasUnread===true||Number(raw.unreadCount||0)>0)return res('completed','completed','',runStatus||'completed');
return res('idle');}
function _dK(envId,threadId){if(envId&&threadId)return'/'+encodeURIComponent(envId)+'/'+encodeURIComponent(threadId);if(threadId)return'/'+encodeURIComponent(threadId);return'';}
function _aG(val){if(!val)return[];if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;if(!val)return[];if(Array.isArray(val))return val;
if(typeof Symbol!=='undefined'&&Symbol.iterator&&typeof val[Symbol.iterator]==='function'){var _f7=[];try{for(var entry of val){
if(Array.isArray(entry)&&entry.length===2&&entry[1]&&typeof entry[1]==='object')_f7.push(entry[1]);else _f7.push(entry);}
return _f7;}catch(_){}
}
if(val instanceof Map||(typeof val.forEach==='function'&&typeof val.size==='number')){var arr=[];val.forEach(function(item){arr.push(item);});return arr;}
if(typeof val==='object')return Object.keys(val).map(function(k){return val[k];});return[];}
function _dL(val){var set=Object.create(null);if(!val)return set;if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;try{
if(val&&typeof val.forEach==='function')val.forEach(function(k){set[String(k)]=true;});else if(Array.isArray(val)){for(var i=0;i<val.length;i++)set[String(val[i])]=true;}
}catch(_){}
return set;}
function _ab(item){if(!item||typeof item!=='object'||typeof item.id!=='string')return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item||'cwd'in item)return true;if((typeof item.title==='string'||typeof item.name==='string')&&
!('projectId'in item)&&!('latestRun'in item)&&!('runtime'in item)&&!('archivedAt'in item)&&!('threadId'in item)&&!('status'in item)&&!('isRunning'in item)
)return true;return false;}
function _d7(item){if(!item||typeof item!=='object')return false;if(_ab(item))return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item)return false;var _kP=typeof item.id==='string'||typeof item.threadId==='string';
if(!_kP)return false;return('projectId'in item||'latestRun'in item||'runtime'in item||'hasPendingApprovals'in item||'hasPendingUserInput'in item||'archivedAt'in item||
'lastVisitedAt'in item||'pendingGuestMessageCount'in item||'status'in item||'phase'in item||'isRunning'in item||'unread'in item||'hasUnread'in item||'unreadCount'in item
);}
function _ap(registry,atom,result){try{var val=registry.get(atom);var entries=_aG(val);if(entries.length===0)return;var _il=entries[0];if(!result.projectsAtom&&_ab(_il)){
result.projectsAtom=atom;return;}
if(!result.threadsAtom&&_d7(_il)){result.threadsAtom=atom;if(!result.source)result.source='duck-node';return;}
if(!result.pendingAtom&&val instanceof Map&&entries.length>0&&Array.isArray(_il)){result.pendingAtom=atom;}
}catch(_){}
}
function _d8($Q,result){if(!$Q||typeof $Q!=='object')return;if('visibleThreadShellsAtom'in $Q&&_D($Q.visibleThreadShellsAtom)){result.threadsAtom=$Q.visibleThreadShellsAtom;
result.source='entities-visible';}else if('threadShellsAtom'in $Q&&_D($Q.threadShellsAtom)&&result.source!=='entities-visible'){result.threadsAtom=$Q.threadShellsAtom;
result.source='entities-all';}
if('projectsAtom'in $Q&&_D($Q.projectsAtom))result.projectsAtom=$Q.projectsAtom;
if('hiddenThreadKeysAtom'in $Q&&_D($Q.hiddenThreadKeysAtom))result.hiddenKeysAtom=$Q.hiddenThreadKeysAtom;
if('delegatedUnderParentAtom'in $Q&&_D($Q.delegatedUnderParentAtom))result.delegatedAtom=$Q.delegatedUnderParentAtom;}
async function _eH(registry,_u){var $M={threadsAtom:null,projectsAtom:null,hiddenKeysAtom:null,delegatedAtom:null,pendingAtom:null,source:''};
if(registry&&registry.nodes instanceof Map){registry.nodes.forEach(function(_,_am){if(!_D(_am))return;var lbl=Array.isArray(_am.label)?String(_am.label[0]||''):'';
if(lbl==='environment-visible-thread-shell-list'||lbl==='visibleThreadShells'){$M.threadsAtom=_am;$M.source='entities-visible';
}else if((lbl==='environment-thread-shell-list'||lbl==='threadShells')&&$M.source!=='entities-visible'){$M.threadsAtom=_am;$M.source='entities-all';
}else if(lbl==='environment-hidden-thread-keys'){$M.hiddenKeysAtom=_am;}else if(lbl==='environment-delegated-under-parent'){$M.delegatedAtom=_am;
}else if(lbl==='projects'&&!$M.projectsAtom){$M.projectsAtom=_am;}
});}
if($M.threadsAtom&&$M.projectsAtom&&$M.source==='entities-visible')return $M;var _im=/\/assets\/(?:entities|runtime)-[^/?#]+\.js(?:[?#]|$)/i;for(var i=0;i<_u.length;i++){
var url=_u[i];if(!_im.test(url))continue;try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++)_d8(mod[keys[k]],$M);
if(!$M.threadsAtom||!$M.projectsAtom){for(var j=0;j<keys.length;j++){var _fn=mod[keys[j]];if(_D(_fn))_ap(registry,_fn,$M);else if(_fn&&typeof _fn==='object'){
var _ac=Object.keys(_fn);for(var s=0;s<_ac.length;s++){if(_D(_fn[_ac[s]]))_ap(registry,_fn[_ac[s]],$M);}
}
}
}
}catch(_){}
}
if($M.threadsAtom&&$M.projectsAtom)return $M;if(registry&&registry.nodes instanceof Map){registry.nodes.forEach(function(_,_am){if(_D(_am))_ap(registry,_am,$M);});}
return $M;}
function _dp(){var items=[];try{var _e1=doc.querySelectorAll('a[href]');var _8=Object.create(null);for(var i=0;i<_e1.length;i++){var a=_e1[i];var href=a.getAttribute('href')||'';
var m=href.match(/^\/([^/?#]+)\/([^/?#]+)(?:[?#]|$)/);if(!m)continue;var envId=decodeURIComponent(m[1]);var threadId=decodeURIComponent(m[2]);
if(envId==='assets'||envId==='settings'||envId==='api')continue;var key=envId+':'+threadId;if(_8[key])continue;_8[key]=true;
var title=(a.textContent||'').replace(/\s+/g,' ').trim();if(!title)continue;var cls=(a.className||'')+' '+(a.innerHTML||'');var bucket='idle';var reason='';
if(/animate-spin|spinner|running|text-sky-|bg-sky-/i.test(cls)){bucket='running';reason='running';}
else if(/failed|destructive|error|red-|amber-|approval|waiting/i.test(cls)){bucket='attention';reason=/failed|error|red-/i.test(cls)?'failed':'input';}
items.push({id:threadId,environmentId:envId,title:title.slice(0,80),projectName:'',bucket:bucket,reason:reason,attentionKey:bucket==='attention'?(reason+':dom'):'',
completedAtMs:0,latestRunStatus:'',routePath:'/'+m[1]+'/'+m[2],updatedAt:Date.now()-i*1000,runId:''
});}
}catch(_){}
return items;}
function _ad(_aA,_a5,_o,_gP,_fD){var _by=Object.create(null);for(var p=0;p<_a5.length;p++){var _ae=_a5[p];if(_ae&&typeof _ae.id==='string'){
var _eI=String(_ae.title||_ae.name||'').trim();if(_eI){_by[_ae.id]=_eI;if(_ae.environmentId)_by[String(_ae.environmentId)+':'+_ae.id]=_eI;}
}
}
var _eJ=_dL(_gP);var _cS=_dL(_fD);var _cn=Object.create(null);if(_o instanceof Map){_o.forEach(function(val,key){var count=Array.isArray(val)?val.length:Number(val||0);
if(key&&count>0)_cn[String(key)]=count;});}else if(_o&&typeof _o==='object'){Object.keys(_o).forEach(function(key){
var count=Array.isArray(_o[key])?_o[key].length:Number(_o[key]||0);if(count>0)_cn[String(key)]=count;});}
var _fM=Date.now();var _W=[];for(var i=0;i<_aA.length;i++){var t=_aA[i];if(!t||typeof t!=='object'||_ab(t))continue;if(t.archived===true||t.deleted===true)continue;
if(t.archivedAt!==null&&t.archivedAt!==undefined&&t.archivedAt!=='')continue;if(t.deletedAt!==null&&t.deletedAt!==undefined&&t.deletedAt!=='')continue;
if(t.settledOverride==='settled'||t.settled===true)continue;if(t.snoozedUntil&&$8(t.snoozedUntil)>_fM)continue;var id=String(t.id||t.threadId||'');if(!id)continue;
var envId=String(t.environmentId||t.envId||'');if(_eJ[envId+'\u0000'+id]||_eJ[envId+':'+id]||_eJ[id])continue;if(_cS[envId+'\u0000'+id]||_cS[envId+':'+id]||_cS[id])continue;
var _fN=String(t.projectId||'');var title=String(t.title||t.name||'未命名会话').trim();var cls=_f6(t,_cn[id]||0);var updatedAt=Math.max(
$8(t.updatedAt),$8(t.lastActivityAt),$8(t.latestUserMessageAt),$8(t.latestRun&&(t.latestRun.completedAt||t.latestRun.startedAt||t.latestRun.requestedAt)),
$8(t.runtime&&t.runtime.updatedAt),$8(t.createdAt),0
);var _jm=String(t.projectName||(_fN&&envId&&_by[envId+':'+_fN])||(_fN&&_by[_fN])||''
);_W.push({id:id,environmentId:envId,title:title.slice(0,96),projectName:_jm.slice(0,48),bucket:cls.bucket,reason:cls.reason,attentionKey:cls.attentionKey,
completedAtMs:cls.completedAtMs,latestRunStatus:cls.latestRunStatus,routePath:_dK(envId,id),updatedAt:updatedAt,runId:_eG(t)
});}
var _fO={attention:0,running:1,completed:2,idle:3};_W.sort(function(a,b){var wa=_fO[a.bucket]!==undefined?_fO[a.bucket]:4;var wb=_fO[b.bucket]!==undefined?_fO[b.bucket]:4;
if(wa!==wb)return wa-wb;return(b.updatedAt||0)-(a.updatedAt||0);});var attentionCount=0;var runningCount=0;var completedCount=0;for(var n=0;n<_W.length;n++){
if(_W[n].bucket==='attention')attentionCount+=1;else if(_W[n].bucket==='running')runningCount+=1;else if(_W[n].bucket==='completed')completedCount+=1;}
return{attentionCount:attentionCount,runningCount:runningCount,completedCount:completedCount,totalCount:_W.length,threads:_W.slice(0,40)
};}
function _f8(kind){if(!st.config.radarSound)return;try{var Ctx=$d.AudioContext||$d.webkitAudioContext||(typeof AudioContext!=='undefined'?AudioContext:null);if(!Ctx)return;
var ctx=new Ctx();var now=ctx.currentTime;var _jI=(kind==='failed')?[520,420]:(kind==='attention'?[660,880]:[587,784]);for(var i=0;i<_jI.length;i++){var osc=ctx.createOscillator();
var gain=ctx.createGain();osc.type='sine';osc.frequency.value=_jI[i];var t0=now+i*0.11;gain.gain.setValueAtTime(0.0001,t0);gain.gain.exponentialRampToValueAtTime(0.08,t0+0.02);
gain.gain.exponentialRampToValueAtTime(0.0001,t0+0.14);osc.connect(gain);gain.connect(ctx.destination);osc.start(t0);osc.stop(t0+0.16);}
setTimeout(function(){try{ctx.close();}catch(_){}},600);}catch(_){}
}
function _cT(){if(st.toast.timer){clearTimeout(st.toast.timer);st.toast.timer=null;}
if(st.toast.el&&st.toast.el.parentNode){st.toast.el.parentNode.removeChild(st.toast.el);}
st.toast.el=null;}
function _dM(_dC){if(!document||!doc.body||typeof doc.createElement!=='function')return;$7();_cT();var box=mk('div','t3f-toast');box.setAttribute('data-t3-focus-ui','true');
_n(box,$4());if(_dC.onClick)box.style.cursor='pointer';var dot=mk('span','t3f-dot','',box);dot.style.background=_dC.dotColor||'#3B82F6';var _hV=mk('div','t3f-col','',box);
mk('div','t3f-tt',_dC.title||'',_hV);if(_dC.sub)mk('div','t3f-st',_dC.sub,_hV);if(_dC.actionLabel)mk('span','t3f-tact',_dC.actionLabel,box);if(_dC.onClick){
box.addEventListener('click',function(){var fn=_dC.onClick;_cT();fn();});}
doc.body.appendChild(box);st.toast.el=box;st.toast.timer=setTimeout(_cT,_dC.durationMs||4800);}
function _co(text,tone){var dot=tone==='error'?'#EF4444':(tone==='amber'?'#F59E0B':(tone==='green'?'#22C55E':'#3B82F6'));_dM({title:text,dotColor:dot,durationMs:2400});}
function _dd(kind,reason){if(reason==='approval')return'待审批';if(reason==='input')return'待输入';if(reason==='plan')return'方案待确认';if(reason==='request')return'有新消息';
if(reason==='limited')return'额度受限';if(kind==='failed'||reason==='failed')return'执行出错';if(kind==='completed')return'已完成';if(reason==='waiting')return'等待中';return'运行中';}
function _cv(name){var s=String(name||'').trim();if(!s)return false;if(/^(no\s*project|无项目)$/i.test(s))return false;return true;}
function _a3(item,kind){st.radar.alertCount+=1;var _gq=_dd(kind,item&&item.reason);var dotColor=(kind==='failed')?'#EF4444':(kind==='completed'?'#22C55E':'#F59E0B');
var _dN=item&&_cv(item.projectName);var _in=_dN
?('['+_gq+'] '+String(item.projectName).trim())
:('['+_gq+'] '+((item&&item.title)||'会话状态更新'));var _jn=_dN
?(((item&&item.title)?(item.title+' · '):'')+'点击立即切换')
:'点击立即切换至此会话';_f8(kind);_dM({dotColor:dotColor,title:_in,sub:_jn,actionLabel:'切换',durationMs:4800,onClick:function(){if(item&&item.id)_a4(item.environmentId||'',item.id);}
});}
function _a4(environmentId,threadId){var env=String(environmentId||'').trim();var tid=String(threadId||'').trim();if(!tid)return false;try{
var _jo=doc.querySelectorAll('[data-sidebar-row]');for(var r=0;r<_jo.length;r++){var _iJ=_jo[r].getAttribute('data-sidebar-row')||'';if(_iJ===tid||_iJ.indexOf(tid)!==-1){
_jo[r].click();return true;}
}
var _e1=doc.querySelectorAll('a[href]');for(var i=0;i<_e1.length;i++){var href=_e1[i].getAttribute('href')||'';
if(href.indexOf('/'+tid)!==-1&&(!env||href.indexOf('/'+env+'/')!==-1)){_e1[i].click();return true;}
}
}catch(_){}
var path=_dK(env,tid);try{if(typeof history!=='undefined'&&typeof history.pushState==='function'){history.pushState({},'',path);
if(typeof PopStateEvent==='function')window.dispatchEvent(new PopStateEvent('popstate',{state:{}}));else window.dispatchEvent(new Event('popstate'));setTimeout(function(){
if(location.pathname.indexOf(tid)===-1)location.assign(location.origin+path);},250);return true;}
}catch(_){}
try{location.assign(location.origin+path);}catch(_){}
return true;}
function _dq(threads){if(!threads||threads.length===0)return;var r=st.radar;var now=Date.now();var _fP=Object.create(null);var _de=!r.seeded;if(_de){r.seeded=true;r.seededAt=now;}
var _hN=_de||(now-r.seededAt)<_cR;var _k0=(typeof document==='undefined')?true:(doc.visibilityState!=='hidden');for(var i=0;i<threads.length;i++){var item=threads[i];
var key=(item.environmentId||'')+'::'+item.id;_fP[key]={bucket:item.bucket,reason:item.reason,runId:item.runId||'',
completedAtMs:item.completedAtMs||0,attentionKey:item.attentionKey||''
};if(_hN)continue;var _gZ=r.prevStates[key];var _df=Boolean(_gZ&&(
(_gZ.bucket==='running'&&(item.bucket==='completed'||(item.bucket==='idle'&&item.latestRunStatus==='completed')))||
(item.completedAtMs>0&&item.completedAtMs>(_gZ.completedAtMs||0)&&item.latestRunStatus==='completed')
));if(_df&&st.config.imagePreload){preloadThreadImages(item.environmentId||'',item.id,String(item.completedAtMs||item.runId||now),true);}
if(!st.config.radarAlerts)continue;var _j1=Boolean(_k0&&typeof location==='object'&&location.pathname&&location.pathname.indexOf('/'+item.id)!==-1);if(_j1)continue;if(!_gZ){
if(item.attentionKey)_a3(item,item.reason==='failed'?'failed':'attention');continue;}
if(_df){_a3(item,'completed');}else if(item.attentionKey&&_gZ.attentionKey!==item.attentionKey){_a3(item,item.reason==='failed'?'failed':'attention');}
}
r.prevStates=_fP;}
function $I(){var r=st.radar;if(!st.config.threadRadar)return;var $1=null;if(st.sharedRegistry&&r.threadsAtom){try{var _aA=_aG(st.sharedRegistry.get(r.threadsAtom));
var _a5=r.projectsAtom?_aG(st.sharedRegistry.get(r.projectsAtom)):[];var _iK=r.hiddenKeysAtom?st.sharedRegistry.get(r.hiddenKeysAtom):null;
var _g0=r.delegatedAtom?st.sharedRegistry.get(r.delegatedAtom):null;var _o=r.pendingAtom?st.sharedRegistry.get(r.pendingAtom):null;
if(_aA.length>0||r.source==='entities-visible'||r.source==='entities-all'){$1=_ad(_aA,_a5,_o,_iK,_g0);}
}catch(_){}
}
if(!$1){$1=_ad(_dp(),[],null,null);}
r.attentionCount=$1.attentionCount;r.runningCount=$1.runningCount;r.completedCount=$1.completedCount;r.totalCount=$1.totalCount;r.threads=$1.threads;_dq($1.threads);$o();var _hW=[
$1.attentionCount,$1.runningCount,$1.completedCount,$1.totalCount,$1.threads.slice(0,8).map(function(x){return x.id+':'+x.bucket+':'+x.reason;}).join('|')
].join('#');if(_hW!==r.lastSnapshotKey){r.lastSnapshotKey=_hW;$a();}else{_aI();}
}
function _F(){var r=st.radar;if(r.debounceTimer)return;r.debounceTimer=setTimeout(function(){r.debounceTimer=null;$I();},220);}
async function _bU(){var r=st.radar;if(!st.config.threadRadar||r.attaching)return;if(r.attached&&r.source==='entities-visible')return;r.attaching=true;try{var _z=$G();
var registry=await _9(_z);if(!st.config.threadRadar)return;if(registry){var _aq=await _eH(registry,_z);if(_aq.threadsAtom&&(!r.attached||_aq.threadsAtom!==r.threadsAtom)){
for(var u=0;u<r.unsubs.length;u++){try{r.unsubs[u]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=_aq.threadsAtom;r.projectsAtom=_aq.projectsAtom;r.hiddenKeysAtom=_aq.hiddenKeysAtom;r.delegatedAtom=_aq.delegatedAtom;r.pendingAtom=_aq.pendingAtom;
r.source=_aq.source;r.attached=true;r.attempts=0;try{r.unsubs.push(registry.subscribe(_aq.threadsAtom,_F));}catch(_){}
if(_aq.projectsAtom){try{r.unsubs.push(registry.subscribe(_aq.projectsAtom,_F));}catch(_){}
}
if(_aq.delegatedAtom){try{r.unsubs.push(registry.subscribe(_aq.delegatedAtom,_F));}catch(_){}
}
if(_aq.pendingAtom){try{r.unsubs.push(registry.subscribe(_aq.pendingAtom,_F));}catch(_){}
}
$I();return;}
}
}catch(_){}finally{r.attaching=false;}
r.attempts+=1;$I();if(st.config.threadRadar&&r.attempts<_eF&&(!r.attached||r.source!=='entities-visible')){if(r.retryTimer)clearTimeout(r.retryTimer);
r.retryTimer=setTimeout(_bU,1500);}
}
function _a9(){var r=st.radar;if(st.config.threadRadar){if(!r.pollTimer){r.pollTimer=setInterval(function(){if(st.config.threadRadar)$I();},_gJ);}
if(!r.attached||r.source!=='entities-visible'){r.attempts=0;_bU();}else{$I();}
}else{if(r.pollTimer){clearInterval(r.pollTimer);r.pollTimer=null;}
if(r.retryTimer){clearTimeout(r.retryTimer);r.retryTimer=null;}
if(r.debounceTimer){clearTimeout(r.debounceTimer);r.debounceTimer=null;}
for(var i=0;i<r.unsubs.length;i++){try{r.unsubs[i]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=null;r.projectsAtom=null;r.hiddenKeysAtom=null;r.delegatedAtom=null;r.pendingAtom=null;r.attached=false;r.attentionCount=0;r.runningCount=0;
r.completedCount=0;r.totalCount=0;r.threads=[];$o();$a();}
}
function $i(){var _gr=['[data-testid="composer-editor"]','[data-workspace-area="composer"] [contenteditable="true"]','[data-chat-composer-overlay="true"] [contenteditable="true"]',
'[data-workspace-area="composer"] textarea','[data-chat-composer-overlay="true"] textarea','main .ProseMirror[contenteditable="true"]',
'main [contenteditable="true"][role="textbox"]','main textarea','[contenteditable="true"][role="textbox"]'
];for(var i=0;i<_gr.length;i++){try{var list=doc.querySelectorAll(_gr[i]);for(var j=0;j<list.length;j++){var el=list[j];
if(!el||(el.closest&&el.closest('[data-t3-focus-ui]')))continue;var $B=typeof el.getBoundingClientRect==='function'?el.getBoundingClientRect():null;
if(!$B||$B.height===0||($B.width>0&&$B.height>0))return el;}
}catch(_){}
}
var active=doc.activeElement;if(active&&(active.tagName==='TEXTAREA'||active.isContentEditable)&&(!active.closest||!active.closest('[data-t3-focus-ui]'))){return active;}
return null;}
function _eq(el,text){try{el.focus();}catch(_){}
var value=typeof el.value==='string'?el.value:'';var start=typeof el.selectionStart==='number'?el.selectionStart:value.length;
var end=typeof el.selectionEnd==='number'?el.selectionEnd:value.length;var next=value.slice(0,start)+text+value.slice(end);try{
var _fQ=el.tagName==='INPUT'?window.HTMLInputElement.prototype:window.HTMLTextAreaElement.prototype;var _d9=_fQ?Object.getOwnPropertyDescriptor(_fQ,'value'):null;
if(_d9&&typeof _d9.set==='function')_d9.set.call(el,next);else el.value=next;}catch(_){el.value=next;}
try{el.setSelectionRange(start+text.length,start+text.length);}catch(_){}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){try{el.dispatchEvent(new Event('input',{bubbles:true}));}catch(_){}
}
try{el.dispatchEvent(new Event('change',{bubbles:true}));}catch(_){}
return true;}
function _cF(el,text){try{el.focus({preventScroll:true});}catch(_){try{el.focus();}catch(_){}}
var sel=typeof window.getSelection==='function'?window.getSelection():null;if(sel&&typeof doc.createRange==='function'){try{
var _kh=sel.rangeCount>0&&typeof el.contains==='function'&&el.contains(sel.getRangeAt(0).commonAncestorContainer);if(!_kh){var r=doc.createRange();r.selectNodeContents(el);
r.collapse(false);sel.removeAllRanges();sel.addRange(r);}
}catch(_){}
}
var _d_=false;try{if(typeof doc.execCommand==='function')_d_=Boolean(doc.execCommand('insertText',false,text));}catch(_){}
if(!_d_&&typeof DataTransfer==='function'&&typeof ClipboardEvent==='function'){try{var dt=new DataTransfer();dt.setData('text/plain',text);
el.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:dt}));_d_=true;}catch(_){}
}
if(!_d_){try{if(typeof doc.createTextNode==='function'){var _e2=sel&&sel.rangeCount>0?sel.getRangeAt(0):null;var tn=doc.createTextNode(text);if(_e2){_e2.deleteContents();
_e2.insertNode(tn);_e2.setStartAfter(tn);_e2.collapse(true);sel.removeAllRanges();sel.addRange(_e2);}else{el.appendChild(tn);}
}else{el.textContent=(el.textContent||'')+text;}
}catch(_){el.textContent=(el.textContent||'')+text;}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){}
}
return true;}
function _ca(_gk){if(typeof $T==='function')$T(true);var text=typeof _gk==='string'?_gk:String(_gk||'');if(!text)return false;var el=$i();if(!el){_co('未找到当前输入框','amber');
return false;}
if(el.tagName==='TEXTAREA'||el.tagName==='INPUT')return _eq(el,text);return _cF(el,text);}
function _fo(editor){var sel='[data-slot="composer-host"], [data-slot="composer-shell"], [data-chat-composer-stack="true"], [data-workspace-area="composer"]';
if(editor&&typeof editor.closest==='function'){try{var _ki=editor.closest(sel);if(_ki)return _ki;}catch(_){}
}
try{return doc.querySelector(sel)||editor;}catch(_){return editor;}
}
function _er(_ar){var qp=st.phrases;if(!st.config.quickPhrasesEnabled||!_ar||typeof ResizeObserver!=='function')return;if(qp.resizeObserver&&qp.observedHost===_ar)return;
if(qp.resizeObserver){try{qp.resizeObserver.disconnect();}catch(_){}
qp.resizeObserver=null;}
try{qp.resizeObserver=new ResizeObserver($y);qp.resizeObserver.observe(_ar);if(document&&doc.documentElement)qp.resizeObserver.observe(doc.documentElement);qp.observedHost=_ar;
}catch(_){qp.resizeObserver=null;qp.observedHost=null;}
}
function _S(){var bar=st.phrases.barEl;if(!bar)return;if(!st.config.quickPhrasesEnabled){bar.style.display='none';return;}
var editor=$i();if(!editor){bar.style.display='none';return;}
var _ar=_fo(editor);_er(_ar);var _cU=null;try{_cU=(_ar&&typeof _ar.querySelector==='function'?_ar.querySelector('[data-chat-composer-footer="true"]'):null)||
(typeof doc.querySelector==='function'?doc.querySelector('[data-chat-composer-footer="true"]'):null);}catch(_){}
var vw=window.innerWidth||1024;var vh=window.innerHeight||768;var _aT=st.config.quickPhrasesCollapsed;
var _bV=(_ar&&typeof _ar.getBoundingClientRect==='function')?_ar.getBoundingClientRect():null;
var _f9=Boolean(_ar&&_ar!==editor&&typeof _ar.appendChild==='function'&&_bV&&_bV.width>0&&_bV.height>0);
var _p=(_cU&&typeof _cU.getBoundingClientRect==='function')?_cU.getBoundingClientRect():null;var _g1=0;var _cb=0;var _as=null;if(_p&&_p.width>120&&_p.height>=24){var _at=null;try{
_at=typeof _cU.querySelector==='function'?_cU.querySelector('[data-chat-composer-actions="right"]'):null;}catch(_){}
_cb=_p.left+8;var _gs=_cU.children||[];for(var fi=0;fi<_gs.length;fi++){var fCh=_gs[fi];if(!fCh)continue;
if(_at&&(fCh===_at||(typeof fCh.contains==='function'&&fCh.contains(_at))))continue;var cr=typeof fCh.getBoundingClientRect==='function'?fCh.getBoundingClientRect():null;
if(!cr||cr.width<=0||cr.height<=0)continue;if(cr.right+6>_cb)_cb=cr.right+6;if(!_as)_as=cr;}
var _fR=_p.right-8;if(_at&&typeof _at.querySelectorAll==='function'){try{var _jJ=_at.querySelectorAll('button, [role="button"]');var _cG=Infinity;for(var ri=0;ri<_jJ.length;ri++){
var rb=_jJ[ri];if(!rb||typeof rb.getBoundingClientRect!=='function')continue;var rr=rb.getBoundingClientRect();if(!rr||rr.width<=0||rr.height<=0)continue;
if(rr.left<_cG)_cG=rr.left;if(!_as)_as=rr;}
if(_cG<Infinity)_fR=_cG-8;}catch(_){}
}
_g1=Math.floor(_fR-_cb);}
var _j2=_aT?68:160;if(_f9){if(bar.parentNode!==_ar)_ar.appendChild(bar);if(typeof window!=='undefined'&&typeof window.getComputedStyle==='function'){try{
if(window.getComputedStyle(_ar).position==='static')_ar.style.position='relative';}catch(_){}
}
bar.setAttribute('data-t3-qp-pos','abs');if(_p&&_p.width>120&&_p.height>=24&&_g1>=_j2){bar.setAttribute('data-t3-qp-dock','footer');bar.style.display='flex';
var _j3=_as?((_as.top+_as.bottom)/2):(_p.top+_p.height/2);var _k1=bar.offsetHeight||26;var _j4=Math.max(8,Math.round(_cb-_bV.left));
var _iL=Math.max(4,Math.round(_bV.bottom-_j3-_k1/2));bar.style.left=_j4+'px';bar.style.top='auto';bar.style.bottom=_iL+'px';bar.style.maxWidth=_g1+'px';return;}
bar.setAttribute('data-t3-qp-dock','above');bar.style.left='0px';bar.style.top='auto';bar.style.bottom='calc(100% + 6px)';bar.style.maxWidth=_aT?'none':'100%';
bar.style.display='flex';return;}
if(document&&doc.body&&bar.parentNode!==doc.body){doc.body.appendChild(bar);}
bar.setAttribute('data-t3-qp-pos','fixed');bar.setAttribute('data-t3-qp-dock','above');var $B=_bV;if($B&&$B.height>0&&$B.width>0){var _iM=Math.max(10,Math.round($B.left));
var _jp=Math.max(8,Math.round(vh-$B.top+6));var _k2=Math.max(160,Math.min(vw-_iM-16,Math.round($B.width)));bar.style.left=_iM+'px';bar.style.top='auto';bar.style.bottom=_jp+'px';
bar.style.maxWidth=_aT?'none':(_k2+'px');}else{bar.style.left='16px';bar.style.top='auto';bar.style.bottom='84px';bar.style.maxWidth=_aT?'none':'calc(100vw - 84px)';}
bar.style.display='flex';}
function $y(){if(!st.config.quickPhrasesEnabled||st.phrases.posTimer)return;st.phrases.posTimer=setTimeout(function(){st.phrases.posTimer=null;_S();},80);}
function _af(){var qp=st.phrases;if(!document||!doc.body)return;if(!st.config.quickPhrasesEnabled){if(qp.barEl&&qp.barEl.parentNode)qp.barEl.parentNode.removeChild(qp.barEl);
qp.barEl=null;return;}
$7();var bar=qp.barEl;if(!bar){bar=mk('div','t3f-qp');bar.id='t3-ipad-quick-phrases';bar.setAttribute('data-t3-focus-ui','true');
bar.addEventListener('pointerdown',function(e){if(e&&e.stopPropagation)e.stopPropagation();});
bar.addEventListener('mousedown',function(e){if(e&&e.stopPropagation)e.stopPropagation();});bar.addEventListener('click',function(e){if(e&&e.stopPropagation)e.stopPropagation();});
doc.body.appendChild(bar);qp.barEl=bar;}
_n(bar,$4());var _aT=st.config.quickPhrasesCollapsed;bar.innerHTML='';var _eK=mk('button','t3f-qptog',_aT?'短语 ›':'短语 ‹',bar);_eK.type='button';
_eK.addEventListener('pointerdown',function(e){if(e){if(e.preventDefault)e.preventDefault();if(e.stopPropagation)e.stopPropagation();}
});_eK.addEventListener('click',function(e){if(e&&e.stopPropagation)e.stopPropagation();st.config.quickPhrasesCollapsed=!st.config.quickPhrasesCollapsed;_m(st.config);_af();$a();
});if(!_aT){var list=st.config.quickPhrases||[];for(var i=0;i<list.length;i++){(function(_je){var _f_=mk('button','t3f-qpchip',_je,bar);_f_.type='button';
_f_.addEventListener('pointerdown',function(e){if(e){if(e.preventDefault)e.preventDefault();if(e.stopPropagation)e.stopPropagation();}
});_f_.addEventListener('click',function(e){if(e&&e.stopPropagation)e.stopPropagation();_ca(_je);});})(list[i]);}
}
_S();}
function $z(){var qp=st.phrases;if(st.config.quickPhrasesEnabled){if(!qp.installedListeners&&typeof window!=='undefined'&&typeof window.addEventListener==='function'){
qp.installedListeners=true;window.addEventListener('resize',$y,{passive:true});
if(typeof window.visualViewport!=='undefined'&&window.visualViewport&&typeof window.visualViewport.addEventListener==='function'){
window.visualViewport.addEventListener('resize',$y);window.visualViewport.addEventListener('scroll',$y);}
}
if(!qp.observer&&typeof MutationObserver!=='undefined'&&doc.body){qp.observer=new MutationObserver($y);qp.observer.observe(doc.body,{childList:true,subtree:true});}
_af();}else{if(qp.observer){try{qp.observer.disconnect();}catch(_){}
qp.observer=null;}
if(qp.resizeObserver){try{qp.resizeObserver.disconnect();}catch(_){}
qp.resizeObserver=null;qp.observedHost=null;}
if(qp.posTimer){clearTimeout(qp.posTimer);qp.posTimer=null;}
_af();}
}
function _bz(target){if(!target||target.nodeType!==1)return null;if(typeof target.closest==='function'){
if(target.closest('[data-t3-focus-ui]')||target.closest('[data-slot="sidebar"]')||target.closest('pre[data-t3-fold]')||target.closest('nav')||target.closest('header')){return null;
}
}
var img=(target.tagName&&target.tagName.toUpperCase()==='IMG')?target:(target.closest?target.closest('img'):null);if(!img&&target.closest){
var btn=target.closest('button, a, [role="button"]');if(btn&&typeof btn.querySelectorAll==='function'){var _gt=btn.querySelectorAll('img');if(_gt.length===1)img=_gt[0];}
}
if(!img)return null;if(img.closest&&(img.closest('[data-t3-focus-ui]')||img.closest('[data-slot="sidebar"]')||img.closest('nav')||img.closest('header'))){return null;}
var $B=typeof img.getBoundingClientRect==='function'?img.getBoundingClientRect():null;var w=$B?$B.width:0;var h=$B?$B.height:0;var nw=img.naturalWidth||0;
var nh=img.naturalHeight||0;if(w<44&&h<44&&nw<80&&nh<80)return null;return img;}
function _G(_hB){if(!_hB)return'';return st.imgPreload.blobUrls.get(_hB)||_hB;}
function _dr(){var out=[];var _8=Object.create(null);try{var _cP=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img');
if(!_cP||_cP.length===0)_cP=doc.querySelectorAll('img');for(var i=0;i<_cP.length;i++){var im=_bz(_cP[i]);if(!im)continue;var raw=im.currentSrc||im.src||'';
if(!raw||_8[raw])continue;_8[raw]=true;out.push({src:_G(raw),origSrc:raw,alt:String(im.alt||'').trim()});}
}catch(_){}
return out;}
function $D(){var lb=st.lightbox;if(!lb.open)return;if(lb.imgEl){
lb.imgEl.style.transform='translate3d('+Math.round(lb.tx)+'px,'+Math.round(lb.ty)+'px,0) scale('+lb.scale.toFixed(3)+')';}
if(lb.infoEl){lb.infoEl.textContent=(lb.index+1)+' / '+lb.items.length+' · '+Math.round(lb.scale*100)+'%';}
}
function closeLightbox(){var lb=st.lightbox;lb.open=false;if(lb.backdropEl&&lb.backdropEl.parentNode)lb.backdropEl.parentNode.removeChild(lb.backdropEl);lb.backdropEl=null;
lb.imgEl=null;lb.infoEl=null;lb.prevBtn=null;lb.nextBtn=null;lb.items=[];lb.scale=1;lb.tx=0;lb.ty=0;}
function _aU(idx){var lb=st.lightbox;if(!st.config.imagePreload||!lb.items||lb.items.length<=1)return;for(var d=-1;d<=1;d+=2){var _k3=(idx+d+lb.items.length)%lb.items.length;
var item=lb.items[_k3];if(item&&item.origSrc)_aM(item.origSrc);}
}
function _bA(_iy){var lb=st.lightbox;if(!lb.open||lb.items.length<=1)return;lb.index=(lb.index+_iy+lb.items.length)%lb.items.length;lb.scale=1;lb.tx=0;lb.ty=0;
var cur=lb.items[lb.index];if(lb.imgEl&&cur)lb.imgEl.src=_G(cur.origSrc||cur.src);_aU(lb.index);$D();}
function _cc(src,alt){if(!src||!document||!doc.body)return false;if(st.lightbox.open)closeLightbox();var items=_dr();var idx=-1;for(var i=0;i<items.length;i++){
if(items[i].origSrc===src||items[i].src===src){idx=i;break;}
}
if(idx===-1){items.unshift({src:_G(src),origSrc:src,alt:alt||''});idx=0;}
var lb=st.lightbox;lb.open=true;lb.items=items;lb.index=idx;lb.scale=1;lb.tx=0;lb.ty=0;$7();var $p=mk('div','t3f-lb');$p.setAttribute('data-t3-focus-ui','true');
var _iN=mk('div','t3f-lb-top','',$p);var _fp=mk('div','t3f-lb-info','',_iN);var _iO=mk('div','t3f-lb-acts','',_iN);function _fq(txt,fn){var b=mk('button','t3f-lb-btn',txt,_iO);
b.type='button';b.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();fn();});return b;}
_fq('重置',function(){lb.scale=1;lb.tx=0;lb.ty=0;$D();});_fq('原图',function(){var _f$=lb.items[lb.index];var _gu=(_f$&&(_f$.origSrc||_f$.src))||'';
if(_gu){try{window.open(_gu,'_blank','noopener');}catch(_){}}
});_fq('✕',closeLightbox);var stage=mk('div','t3f-lb-stage','',$p);var imgEl=mk('img','t3f-lb-img','',stage);imgEl.src=items[idx].src;imgEl.alt=items[idx].alt||'';_aU(idx);
if(items.length>1){var _jK=function(label,_jF,_iy){var nb=mk('button','t3f-lb-nav',label,stage);nb.type='button';nb.style[_jF?'left':'right']='12px';
nb.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();_bA(_iy);});return nb;};lb.prevBtn=_jK('‹',true,-1);lb.nextBtn=_jK('›',false,1);}
var $n={mode:'',startDist:1,startScale:1,sx:0,sy:0,stx:0,sty:0,moved:false,lastTap:0};stage.addEventListener('touchstart',function(e){if(!e.touches)return;$n.moved=false;
if(e.touches.length===2){$n.mode='pinch';$n.startDist=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
$n.startScale=lb.scale;}else if(e.touches.length===1){$n.mode=lb.scale>1.05?'pan':'swipe';$n.sx=e.touches[0].clientX;$n.sy=e.touches[0].clientY;$n.stx=lb.tx;$n.sty=lb.ty;}
},{passive:true});stage.addEventListener('touchmove',function(e){if(!e.touches)return;if($n.mode==='pinch'&&e.touches.length===2){if(e.cancelable!==false)e.preventDefault();
var _io=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
lb.scale=Math.min(5,Math.max(1,$n.startScale*(_io/$n.startDist)));if(lb.scale<=1.02){lb.tx=0;lb.ty=0;}
$n.moved=true;$D();}else if(e.touches.length===1){var dx=e.touches[0].clientX-$n.sx;var dy=e.touches[0].clientY-$n.sy;if(Math.hypot(dx,dy)>8)$n.moved=true;if($n.mode==='pan'){
if(e.cancelable!==false)e.preventDefault();lb.tx=Math.max(-600,Math.min(600,$n.stx+dx));lb.ty=Math.max(-600,Math.min(600,$n.sty+dy));$D();}
}
},{passive:false});stage.addEventListener('touchend',function(e){if($n.mode==='swipe'&&e.changedTouches&&e.changedTouches.length===1){var dx=e.changedTouches[0].clientX-$n.sx;
var dy=e.changedTouches[0].clientY-$n.sy;if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.4){closeLightbox();return;}
if(lb.items.length>1&&Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.4){_bA(dx<0?1:-1);$n.mode='';return;}
}
if(!$n.moved&&e.touches&&e.touches.length===0){var now=Date.now();if(now-$n.lastTap<280){$n.lastTap=0;if(lb.scale>1.2){lb.scale=1;lb.tx=0;lb.ty=0;}
else{lb.scale=2.5;}
$D();}else{$n.lastTap=now;}
}
$n.mode='';},{passive:true});stage.addEventListener('click',function(e){if(e.target===stage&&!$n.moved)closeLightbox();});$p.appendChild(stage);doc.body.appendChild($p);
lb.backdropEl=$p;lb.imgEl=imgEl;lb.infoEl=_fp;$D();return true;}
function _cV(){if(st.lightbox.installed)return;st.lightbox.installed=true;_C(doc,'click',function(e){if(!st.config.imageLightbox||st.lightbox.open||st.ui.drawerOpen)return;
if(Date.now()<st.longPress.suppressClickUntil)return;var img=_bz(e.target);if(!img)return;var src=img.currentSrc||img.src||'';if(!src)return;pd(e);
if(_dn(e.stopPropagation))e.stopPropagation();if(_dn(e.stopImmediatePropagation))e.stopImmediatePropagation();_cc(src,img.alt||'');},true);}
var _gK=['main pre[data-t3-fold="collapsed"] {','  position: relative !important;','  max-height: 240px !important;','  overflow: hidden !important;',
'  padding-bottom: 42px !important;','}','main pre[data-t3-fold="expanded"] {','  position: relative !important;','  padding-bottom: 42px !important;','}',
'main pre[data-t3-fold]::after {','  content: attr(data-t3-fold-label);','  position: absolute;','  left: 0;','  right: 0;','  bottom: 0;','  height: 38px;','  display: flex;',
'  align-items: center;','  justify-content: center;','  font-family: -apple-system, BlinkMacSystemFont, system-ui, sans-serif;','  font-size: 12px;','  font-weight: 600;',
'  cursor: pointer;','  color: #2563EB;','  background: linear-gradient(to bottom, rgba(248,250,252,0.25), rgba(241,245,249,0.96) 42%);',
'  border-top: 1px solid rgba(15,23,42,0.07);','}','html.dark main pre[data-t3-fold]::after {','  color: #93C5FD;',
'  background: linear-gradient(to bottom, rgba(15,23,42,0.2), rgba(15,23,42,0.95) 42%);','  border-top: 1px solid rgba(255,255,255,0.10);','}'
].join('\n');function _cw(){_if(_b1,_gK,st.config.codeBlockFold);}
function _a6(){st.codeFold.scanTimer=null;try{if(!st.config.codeBlockFold){var _g2=doc.querySelectorAll('[data-t3-fold]');for(var f=0;f<_g2.length;f++){
_g2[f].removeAttribute('data-t3-fold');_g2[f].removeAttribute('data-t3-fold-label');}
return;}
var _j=doc.querySelectorAll('main pre, [data-timeline-row-id] pre, [data-message-id] pre, .prose pre');if(!_j||_j.length===0)_j=doc.querySelectorAll('pre');
for(var i=0;i<_j.length;i++){var pre=_j[i];if(!pre||(pre.closest&&(pre.closest('[data-slot="sidebar"]')||pre.closest('[data-t3-focus-ui]'))))continue;var text=pre.textContent||'';
var _fS=text?text.split('\n').length:0;var sh=pre.scrollHeight||0;if(_fS>=18||sh>360){var mode=pre.getAttribute('data-t3-fold')||'collapsed';
if(!pre.getAttribute('data-t3-fold'))pre.setAttribute('data-t3-fold','collapsed');var lbl=mode==='expanded'
?('▴ 收起长代码（共 '+Math.max(_fS,18)+' 行）')
:('▾ 展开全部代码（共 '+Math.max(_fS,18)+' 行）');if(pre.getAttribute('data-t3-fold-label')!==lbl)pre.setAttribute('data-t3-fold-label',lbl);}
}
}catch(_){}
}
function _d$(){if(!st.config.codeBlockFold||st.codeFold.scanTimer)return;st.codeFold.scanTimer=setTimeout(_a6,200);}
function _eL(){if(st.scroll.btnEl||!doc.body)return;$7();var btn=mk('button','t3f-scroll');btn.id='t3-ipad-scroll-btn';btn.type='button';
btn.setAttribute('data-t3-focus-ui','true');btn.setAttribute('aria-label','回到底部');
btn.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>';
_n(btn,$4());btn.addEventListener('click',_a_);doc.body.appendChild(btn);st.scroll.btnEl=btn;}
function $5(visible){_eL();st.scroll.visible=Boolean(visible&&st.config.scrollToBottomBtn);if(!st.scroll.btnEl)return;if(st.scroll.visible){_n(st.scroll.btnEl,$4());
st.scroll.btnEl.style.display='flex';}else{st.scroll.btnEl.style.display='none';}
}
function _a_(){var target=st.scroll.container;if(!target||target.isConnected===false){try{var _U=doc.querySelectorAll('main, main div');var $6=null;var _jL=0;
for(var i=0;i<_U.length;i++){var c=_U[i];var sh=c.scrollHeight||0;var ch=c.clientHeight||0;if(sh>ch+200&&(c.clientWidth||0)>=240&&sh>_jL){$6=c;_jL=sh;}
}
target=$6||doc.scrollingElement||doc.documentElement;}catch(_){}
}
if(!target)return false;try{if(typeof target.scrollTo==='function')target.scrollTo({top:target.scrollHeight,behavior:'smooth'});else target.scrollTop=target.scrollHeight;}catch(_){
target.scrollTop=target.scrollHeight;}
$5(false);return true;}
function _be(){if(!st.scroll.installed&&typeof window!=='undefined'){st.scroll.installed=true;_C(window,'scroll',function(e){if(!st.config.scrollToBottomBtn)return;
var el=(e&&e.target===document)?(doc.scrollingElement||doc.documentElement):(e?e.target:null);if(!el||el.nodeType!==1)return;var tag=el.tagName?el.tagName.toUpperCase():'';
if(tag==='PRE'||tag==='CODE'||tag==='TEXTAREA')return;
if(el.closest&&(el.closest('[data-t3-focus-ui]')||el.closest('[data-slot="sidebar"]')||el.closest('.dropdown-glass, [role="menu"]')))return;
var sh=el.scrollHeight||0,ch=el.clientHeight||0,cw=el.clientWidth||0;if(sh<=ch+200||(cw>0&&cw<240))return;st.scroll.container=el;var _io=sh-ch-(el.scrollTop||0);
if(_io>280)$5(true);else if(_io<120)$5(false);},{capture:true,passive:true});}
if(!st.codeFold.installed){st.codeFold.installed=true;_C(doc,'click',function(e){if(!st.config.codeBlockFold||!e.target||!_dn(e.target.closest))return;
var pre=e.target.closest('pre[data-t3-fold]');if(!pre)return;try{var sel=_dn(window.getSelection)?window.getSelection():null;if(sel&&String(sel.toString()||'').length>0)return;
}catch(_){}
var $B=_dn(pre.getBoundingClientRect)?pre.getBoundingClientRect():null;if($B&&$B.height>0&&!(e.clientY>=$B.bottom-52&&e.clientY<=$B.bottom+4))return;
var next=(ga(pre,'data-t3-fold')||'collapsed')==='collapsed'?'expanded':'collapsed';var _fS=pre.textContent?pre.textContent.split('\n').length:18;
pre.setAttribute('data-t3-fold',next);pre.setAttribute('data-t3-fold-label',(next==='expanded'?'▴ 收起长代码（共 ':'▾ 展开全部代码（共 ')+Math.max(_fS,18)+' 行）');
if(next==='collapsed'&&_dn(pre.scrollIntoView)){try{pre.scrollIntoView({block:'nearest'});}catch(_){}
}
},true);}
}
function $N(){_cw();if(st.config.codeBlockFold){if(!st.codeFold.observer&&typeof MutationObserver!=='undefined'&&doc.body){st.codeFold.observer=new MutationObserver(_d$);
st.codeFold.observer.observe(doc.body,{childList:true,subtree:true});}
_a6();}else{if(st.codeFold.observer){try{st.codeFold.observer.disconnect();}catch(_){}
st.codeFold.observer=null;}
if(st.codeFold.scanTimer){clearTimeout(st.codeFold.scanTimer);st.codeFold.scanTimer=null;}
_a6();}
if(!st.config.scrollToBottomBtn)$5(false);}
function _cW(){if(st.shortcutsInstalled||typeof window==='undefined')return;st.shortcutsInstalled=true;_C(window,'keydown',function(e){if(e.isComposing)return;if(e.key==='Escape'){
if(st.lightbox.open){pd(e);closeLightbox();return;}
if(st.ui.drawerOpen){pd(e);_aE();return;}
}
if(st.lightbox.open){if(e.key==='ArrowLeft'){pd(e);_bA(-1);return;}
if(e.key==='ArrowRight'){pd(e);_bA(1);return;}
}
if(!st.config.keyboardShortcuts)return;var code=e.code||'',altOnly=Boolean(e.altKey&&!e.ctrlKey&&!e.metaKey);
if((altOnly&&code==='KeyF')||((e.ctrlKey||e.metaKey)&&e.shiftKey&&!e.altKey&&code==='KeyF'&&!_dF(e.target))){pd(e);$L(true);return;}
if(altOnly&&code==='KeyM'){pd(e);if(st.ui.drawerOpen)_aE();else _ek();return;}
if(altOnly&&code==='ArrowDown'){pd(e);_a_();return;}
if(altOnly&&/^Digit[1-5]$/.test(code)){var item=st.radar.threads[Number(code.slice(5))-1];if(item&&item.id){pd(e);_a4(item.environmentId||'',item.id);}
}
},true);}
var CONN_PING_IDLE_SILENT_MS=25000;var CONN_ZOMBIE_SILENT_MS=12000;var CONN_BACKOFF_CAP_MS=15000;var _dO=250;var _ea=420;var _dP=20000;function _c$(){var $_=$d&&$d.WebSocket;
if(typeof $_!=='function')return;if($_.__t3FocusWrapped){st.conn.wrapped=true;return;}
function $E(url,_gE){var ws=(arguments.length>=2&&_gE!==undefined)
?new $_(url,_gE)
:new $_(url);var now=Date.now();st.conn.hadAnySocket=true;try{ws.__t3CreatedAt=now;}catch(_){}
var rec={ws:ws,url:String(url||''),createdAt:now,openedAt:0,lastInboundAt:0,lastOutboundAt:0,closedAt:0,hasInboundMessage:false,hadError:false,forceClosed:false
};st.conn.tracked.add(rec);if(ws.readyState===0)st.conn.connectingSockets.add(ws);else if(ws.readyState===1)st.conn.openSockets.add(ws);$b(true);try{
if(typeof ws.send==='function'){var _jq=ws.send;ws.send=function(){rec.lastOutboundAt=Date.now();return _jq.apply(this,arguments);};}
}catch(_){}
if(typeof ws.addEventListener==='function'){ws.addEventListener('open',function(){var ts=Date.now();rec.openedAt=ts;rec.lastInboundAt=ts;st.conn.connectingSockets.delete(ws);
st.conn.openSockets.add(ws);st.conn.lastInboundAt=ts;st.conn.phase='connected';$b(true);$a();});ws.addEventListener('message',function(){var ts=Date.now();rec.lastInboundAt=ts;
st.conn.lastInboundAt=ts;var _jr=!rec.hasInboundMessage;rec.hasInboundMessage=true;if(_jr){$b(true);}
});ws.addEventListener('error',function(){rec.hadError=true;st.conn.lastWsErrorAt=Date.now();st.conn.connectingSockets.delete(ws);st.conn.openSockets.delete(ws);
st.conn.tracked.delete(rec);$b(true);$a();});ws.addEventListener('close',function(ev){var ts=Date.now();rec.closedAt=ts;st.conn.lastWsClose={
code:(ev&&typeof ev.code==='number')?ev.code:0,reason:(ev&&typeof ev.reason==='string')?ev.reason.trim().slice(0,120):'',wasClean:Boolean(ev&&ev.wasClean),hadError:rec.hadError,
forceClosed:rec.forceClosed,at:ts,url:rec.url
};st.conn.connectingSockets.delete(ws);st.conn.openSockets.delete(ws);st.conn.tracked.delete(rec);$b(true);$a();});}
return ws;}
try{$E.prototype=$_.prototype;try{Object.setPrototypeOf($E,$_);}catch(_){}
$E.CONNECTING=typeof $_.CONNECTING==='number'?$_.CONNECTING:0;$E.OPEN=typeof $_.OPEN==='number'?$_.OPEN:1;$E.CLOSING=typeof $_.CLOSING==='number'?$_.CLOSING:2;
$E.CLOSED=typeof $_.CLOSED==='number'?$_.CLOSED:3;$E.__t3FocusWrapped=true;$d.WebSocket=$E;if($d!==window)window.WebSocket=$E;st.conn.wrapped=true;}catch(_){}
}
function _cp(obj){if(!obj||typeof obj!=='object')return false;var _g3=Boolean(obj.retryNow&&(typeof obj.retryNow==='function'||typeof obj.retryNow.run==='function'));
if(_g3&&obj.catalogValueAtom&&typeof obj.stateAtom==='function')return true;if(_g3&&typeof obj.getSnapshot==='function')return true;return false;}
function _cd(fn){if(typeof fn!=='function')return false;try{var src=Function.prototype.toString.call(fn);
return src.length>0&&src.length<480&&src.indexOf('.run(')!==-1&&src.indexOf('.label')!==-1;}catch(_){return false;}
}
function _fb(v){if(!v||typeof v!=='object')return false;if(!v.run&&typeof v!=='function')return false;if(Array.isArray(v.label)){for(var i=0;i<v.label.length;i++){
if(String(v.label[i]||'').toLowerCase().indexOf('retry')!==-1)return true;}
}
if(typeof v.label==='string'&&v.label.toLowerCase().indexOf('retry')!==-1)return true;return false;}
function _w(mod){if(!mod||typeof mod!=='object')return null;if(_cp(mod))return mod;var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var exp=mod[keys[i]];
if(_cp(exp))return exp;if(exp&&typeof exp==='object'){var _ac=Object.keys(exp);for(var j=0;j<_ac.length;j++){if(_cp(exp[_ac[j]]))return exp[_ac[j]];}
}
}
return null;}
function _au(val){if(!val||typeof val!=='object')return val;if(val._tag==='Success'&&'value'in val)return val.value;return val;}
function _fr(atom){if(!atom||typeof atom!=='object')return'';if(typeof atom.label==='string')return atom.label;
if(Array.isArray(atom.label)&&typeof atom.label[0]==='string')return atom.label[0];return'';}
function _av(_iz){var val=_au(_iz);var ids=[];var labelsById=Object.create(null);var _8=Object.create(null);var isReady=true;function _cX(id,entry){
if(!id||typeof id!=='string')return;if(entry&&typeof entry==='object'){if(entry.enabled===false)return;
if(entry.unsupportedReason!==undefined&&entry.unsupportedReason!==null)return;var _eb=(entry.target&&entry.target.label)||entry.label||'';if(_eb)labelsById[id]=String(_eb).trim();}
if(!_8[id]){_8[id]=true;ids.push(id);}
}
if(!val||typeof val!=='object'){return{isReady:false,ids:ids,labelsById:labelsById};}
if('isReady'in val)isReady=Boolean(val.isReady);var source=('entries'in val&&val.entries)?val.entries:val;
if(source instanceof Map||(typeof source.forEach==='function'&&typeof source.size==='number')){try{source.forEach(function(entry,key){if(typeof key==='string')_cX(key,entry);
else if(entry&&typeof entry==='object'&&typeof entry.environmentId==='string')_cX(entry.environmentId,entry);});}catch(_){}
return{isReady:isReady,ids:ids,labelsById:labelsById};}
if(Array.isArray(source)){for(var i=0;i<source.length;i++){var item=source[i];if(typeof item==='string')_cX(item,null);
else if(item&&typeof item==='object')_cX(item.environmentId||item.id,item);}
return{isReady:isReady,ids:ids,labelsById:labelsById};}
if(typeof source==='object'){var keys=Object.keys(source);for(var j=0;j<keys.length;j++){var k=keys[j];if(k==='isReady')continue;_cX(k,source[k]);}
}
return{isReady:isReady,ids:ids,labelsById:labelsById};}
function _bB(reg){var _fp={catalogValueAtom:null,shellStatusByEnv:Object.create(null),shellHasSnapshotByEnv:Object.create(null)
};if(!reg||!(reg.nodes instanceof Map))return _fp;try{reg.nodes.forEach(function(_node,atom){var lbl=_fr(atom);if(!lbl)return;if(lbl==='environment-catalog-value'){
_fp.catalogValueAtom=atom;}else if(lbl.indexOf('environment-shell-status:')===0){_fp.shellStatusByEnv[lbl.slice('environment-shell-status:'.length)]=atom;
}else if(lbl.indexOf('environment-shell-has-snapshot:')===0){_fp.shellHasSnapshotByEnv[lbl.slice('environment-shell-has-snapshot:'.length)]=atom;}
});}catch(_){}
return _fp;}
function $K(){return st.conn.registryOverride||st.sharedRegistry||_7();}
function _d(){var c=st.conn;var reg=$K();if(!reg||!c.catalog||typeof reg.subscribe!=='function')return;function _fc(){var _bo=c.catalog&&c.catalog.catalogValueAtom;if(!_bo)return;
var $f=_av(reg.get(_bo));var _dQ=_bB(reg);for(var i=0;i<$f.ids.length;i++){var envId=$f.ids[i];if(!c.envUnsubs[envId]&&typeof c.catalog.stateAtom==='function'){try{
c.envUnsubs[envId]=reg.subscribe(c.catalog.stateAtom(envId),function(){$b(false);});}catch(_){}
}
var _cY=_dQ.shellHasSnapshotByEnv[envId];if(_cY&&!c.shellUnsubs['snap:'+envId]){try{c.shellUnsubs['snap:'+envId]=reg.subscribe(_cY,function(){$b(false);});}catch(_){}
}
var _cZ=_dQ.shellStatusByEnv[envId];if(_cZ&&!c.shellUnsubs['stat:'+envId]){try{c.shellUnsubs['stat:'+envId]=reg.subscribe(_cZ,function(){$b(false);});}catch(_){}
}
}
}
if(!c.catalogSubUnsub&&c.catalog.catalogValueAtom){try{c.catalogSubUnsub=reg.subscribe(c.catalog.catalogValueAtom,function(){_fc();$b(false);});}catch(_){}
}
_fc();}
async function $Y(){var c=st.conn;var reg=$K();var _ga=Boolean(c.catalog&&c.catalog.retryNow&&(typeof c.catalog.retryNow==='function'||(c.runAtomCommand&&reg)||
(typeof c.catalog.retryNow.run==='function'&&reg)
)
);if(reg&&c.catalog){_d();if(_ga)return true;}else if(c.catalog&&typeof c.catalog.retryNow==='function'){return true;}
if(c.handlesPromise)return c.handlesPromise;c.handlesPromise=(async function(){try{var _z=await $X($G());if(!reg)reg=await _9(_z);
if(!reg||!c.runAtomCommand||!c.retryAtom||!c.catalog){var _kj=/\/assets\/(?:utils|button|use-atom-command|runtime|index)-[^/?#]+\.js(?:[?#]|$)/i;for(var i=0;i<_z.length;i++){
var u=_z[i];if(!_kj.test(u))continue;try{var mod=await import(u);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++){var v=mod[keys[k]];
if(!reg&&v&&typeof v==='object'&&('_currentValue'in v||'_currentValue2'in v)){if($l(v._currentValue))reg=v._currentValue;else if($l(v._currentValue2))reg=v._currentValue2;}
if(!c.runAtomCommand&&_cd(v))c.runAtomCommand=v;if(!c.retryAtom&&_fb(v))c.retryAtom=v;}
if(!c.catalog){var _iP=_w(mod);if(_iP)c.catalog=_iP;}
if(reg&&c.runAtomCommand&&c.catalog)break;}catch(_){}
}
}
if(!c.catalog){var _kQ=/\/assets\/(?:catalog|runtime)-[^/?#]+\.js(?:[?#]|$)/i;for(var ci=0;ci<_z.length;ci++){var cu=_z[ci];if(!_kQ.test(cu))continue;try{var _k4=await import(cu);
var _g4=_w(_k4);if(_g4){c.catalog=_g4;break;}
}catch(_){}
}
}
if(!c.catalog){var _k5=/\/assets\/(?:utils|main|index)-[^/?#]+\.js(?:[?#]|$)/i;for(var fi=0;fi<_z.length;fi++){var fu=_z[fi];if(!_k5.test(fu))continue;try{var _k6=await import(fu);
var _kk=_w(_k6);if(_kk){c.catalog=_kk;break;}
}catch(_){}
}
}
if(reg&&!st.conn.registryOverride&&$l(reg)){st.sharedRegistry=$k(st.sharedRegistry,reg);reg=$K();}
if(reg&&reg.nodes instanceof Map&&!c.retryAtom){var _aP=reg.nodes.keys();var _i;while(!(_i=_aP.next()).done){if(_fb(_i.value)){c.retryAtom=_i.value;break;}
}
}
if(reg&&c.catalog){_d();$b(false);}
return Boolean(c.catalog||(c.runAtomCommand&&c.retryAtom));}catch(_){return false;}finally{c.handlesPromise=null;}
})();return c.handlesPromise;}
function _cq(code){var k=String(code||'').trim().toLowerCase();switch(k){case'network':return'网络连接异常';case'timeout':return'连接或响应超时';case'transport':return'WebSocket 传输通道中断';
case'endpoint-unavailable':return'目标服务端不可达';case'relay-unavailable':return'T3 云中转服务暂不可用';case'remote-unavailable':return'远程环境当前离线或未启动';case'session-pending':return'正在等待主机建立会话';
case'approval-pending':return'等待主机端确认授权';case'authentication':return'登录凭证或连接令牌失效';case'configuration':return'环境连接配置错误';case'permission':return'当前账号无权接入该环境';
case'unsupported':return'客户端版本不受支持，需升级';default:return k?('错误类型：'+code):'';}
}
function _cH(_jW){var k=String(_jW||'').trim().toLowerCase();switch(k){case'clock_skew':return'系统时间偏差过大，请检查设备时间是否自动同步';case'not_linked':return'目标设备尚未完成云端绑定';
case'relay_error':return'中转节点转发异常';case'tunnel_pending':return'加密穿透隧道正在建立中';case'tunnel_not_enabled':return'目标环境未开启加密穿透隧道';case'approval_pending':return'等待主机确认配对请求';
default:return k?('底层原因：'+_jW):'';}
}
function _es(hop,via){var _1=[];var h=String(hop||'').trim().toLowerCase();var v=String(via||'').trim().toLowerCase();if(v==='relay')_1.push('链路路径：经 T3 云中转 (Relay)');
else if(v==='direct')_1.push('链路路径：直连通道 (Direct)');else if(v)_1.push('链路路径：'+via);if(h==='device')_1.push('故障环节：当前本机设备');else if(h==='relay')_1.push('故障环节：云端中转服务器');
else if(h==='tunnel')_1.push('故障环节：内网穿透隧道');else if(h==='server')_1.push('故障环节：远程目标主机');else if(h)_1.push('故障环节：'+hop);return _1.join(' · ');}
function $c(list,text){var s=String(text||'').trim();if(!s)return;if(list.indexOf(s)===-1&&list.length<6)list.push(s);}
function _ds(raw){var reasons=[];var primaryDetail='';var errorKind='';if(!raw||typeof raw!=='object'){return{primaryDetail:'',errorKind:'',reasons:reasons};}
var lf=(raw.lastFailure&&typeof raw.lastFailure==='object')?raw.lastFailure:null;if(lf){errorKind=String(lf.reason||lf._tag||'').trim();
var _fT=String(lf.detail||lf.message||'').trim().slice(0,140);var _bC=_cq(lf.reason);if(_fT){primaryDetail=_fT;$c(reasons,_bC?(_bC+'（'+_fT+'）'):_fT);}else if(_bC){
primaryDetail=_bC;$c(reasons,_bC);}
var _gv=_cH(lf.failureCause);if(_gv)$c(reasons,_gv);var _iQ=_es(lf.hop,lf.via);if(_iQ)$c(reasons,_iQ);
if(typeof lf.httpStatus==='number'&&lf.httpStatus>0)$c(reasons,'HTTP 状态码：'+lf.httpStatus);if(lf.serverUpdateRequired===true)$c(reasons,'远程环境端需要更新版本');
if(lf.traceId)$c(reasons,'追踪 ID：'+String(lf.traceId).slice(0,32));}
var _eM=String(raw.error||raw.lastError||raw.message||raw.disconnectReason||'').trim().slice(0,140);if(_eM){if(!primaryDetail)primaryDetail=_eM;$c(reasons,_eM);}
return{primaryDetail:primaryDetail,errorKind:errorKind,reasons:reasons};}
function _q(_ck){if(!_ck||!_ck.code)return'';var code=_ck.code;var _bf=_ck.reason?('：'+_ck.reason):'';switch(code){case 1000:return'连接已正常关闭 (1000)'+_bf;
case 1001:return'服务端或页面离开触发断开 (1001)'+_bf;case 1006:return'WebSocket 连接意外中断 (1006，常见于网络切换、代理波动或服务端重启)'+_bf;case 1008:return'连接因权限或策略校验失败被关闭 (1008)'+_bf;
case 1011:return'服务器内部处理异常导致断连 (1011)'+_bf;case 1012:return'服务器正在重启恢复中 (1012)'+_bf;case 1013:return'服务器暂时过载，正等待重连 (1013)'+_bf;case 4401:return'身份认证失效，需要重新验证 (4401)'+_bf;
case 4403:return'当前连接凭证无访问权限 (4403)'+_bf;default:return'WebSocket 已断开 (code: '+code+')'+_bf;}
}
function _da(stage){switch(String(stage||'').toLowerCase()){case'preparing':return'正在准备连接路线与认证票据';case'opening':return'正在建立 WebSocket 实时通道';
case'synchronizing':return'正在与服务器同步会话快照';case'shell-snapshot':return'正在同步工作区列表与会话历史';case'catalog':return'正在加载环境目录';case'app-boot':return'正在初始化工作区';
default:return stage?String(stage):'';}
}
function $U(env,now){if(!env)return'';var _1=[];if(env.label&&env.label!==env.envId)_1.push(env.label);if(env.attempt>1)_1.push('第'+env.attempt+'次');
if(env.stage)_1.push(env.stage);if(env.errorMessage)_1.push(env.errorMessage);else if(env.retryAt&&env.retryAt>now){_1.push(Math.max(1,Math.ceil((env.retryAt-now)/1000))+'秒后重试');}
return _1.join(' · ');}
function _ag(env){if(!env)return'idle';if(env.phase==='connecting'){return(env.attempt>1||(env.reasons&&env.reasons.length>0))?'reconnecting':'connecting';}
if(env.phase==='connected')return env.shellSyncing?'syncing':'connected';return env.phase;}
function $V(env,now){var list=[];if(!env)return list;for(var i=0;i<(env.reasons||[]).length;i++)$c(list,env.reasons[i]);var _jM=_da(env.stage);if(_jM)$c(list,'当前阶段：'+_jM);
if(env.attempt>1)$c(list,'重试进度：正在进行第 '+env.attempt+' 次尝试');if(env.retryAt&&env.retryAt>now){$c(list,'退避倒计时：约 '+Math.max(1,Math.ceil((env.retryAt-now)/1000))+' 秒后自动重试');}
if(list.length===0&&st.conn.lastWsClose){$c(list,_q(st.conn.lastWsClose));}
return list;}
function _cI(_hC){var reg=$K();var c=st.conn;if(!reg||!c.catalog||!c.catalog.catalogValueAtom||typeof c.catalog.stateAtom!=='function'){return{isReady:true,list:[]};}
var list=[];var _dR={isReady:true,ids:[],labelsById:Object.create(null)};try{_dR=_av(reg.get(c.catalog.catalogValueAtom));var _dQ=_hC||_bB(reg);for(var i=0;i<_dR.ids.length;i++){
var envId=_dR.ids[i];var label=_dR.labelsById[envId]||envId;var raw=_au(reg.get(c.catalog.stateAtom(envId)));if(!raw||typeof raw!=='object'){list.push({
envId:envId,label:label,phase:'idle',stage:'',attempt:0,retryAt:null,errorMessage:'',errorKind:'',reasons:[],shellSyncing:false,desired:true
});continue;}
var _js=_ds(raw);var shellSyncing=false;try{var _cZ=_dQ.shellStatusByEnv[envId];var _cY=_dQ.shellHasSnapshotByEnv[envId];var _iR=_cZ?_au(reg.get(_cZ)):null;
var _j5=_cY?_au(reg.get(_cY)):null;if(_iR==='synchronizing'||_j5===false)shellSyncing=true;}catch(_){}
list.push({envId:envId,label:label,phase:String(raw.phase||'idle'),stage:raw.stage?String(raw.stage):'',attempt:Number(raw.attempt||0),
retryAt:typeof raw.retryAt==='number'?raw.retryAt:null,errorMessage:_js.primaryDetail,errorKind:_js.errorKind,reasons:_js.reasons,shellSyncing:shellSyncing,
desired:raw.desired!==false
});}
}catch(_){}
return{isReady:_dR.isReady,list:list};}
function _eN(now){var openCount=0;var connectingCount=0;var _aO=0;var hasInboundAny=false;var oldestOpenMs=0;var ts=now||Date.now();st.conn.tracked.forEach(function(rec){
var rs=rec.ws?rec.ws.readyState:3;if(rs===1){openCount+=1;if(rec.hasInboundMessage)hasInboundAny=true;var _g5=rec.lastInboundAt||rec.openedAt||rec.createdAt||0;if(_g5>_aO)_aO=_g5;
var _hX=rec.openedAt>0?Math.max(0,ts-rec.openedAt):0;if(_hX>oldestOpenMs)oldestOpenMs=_hX;}else if(rs===0){connectingCount+=1;}
});return{openCount:openCount,connectingCount:connectingCount,hasInboundAny:hasInboundAny,oldestOpenMs:oldestOpenMs,lastInboundAgoMs:(openCount>0&&_aO>0)?Math.max(0,ts-_aO):-1
};}
function _dt(){try{var pathname=(typeof location==='object'&&location.pathname)?String(location.pathname):'';var m=/^\/([^/?#]+)(?:\/|$)/.exec(pathname);if(!m||!m[1])return'';
var seg=decodeURIComponent(m[1]).trim();var _kR=seg.toLowerCase();var _jt={settings:true,login:true,auth:true,'sign-in':true,'sign-up':true,
'new':true,draft:true,workflows:true,usage:true,issues:true,'pull-requests':true,linked:true,oauth:true,sso:true,api:true,assets:true,account:true,pair:true,onboarding:true
};return _jt[_kR]?'':seg;}catch(_){return'';}
}
function _bP(){try{if(typeof document!=='object'||typeof doc.querySelector!=='function')return false;
return Boolean(doc.querySelector('[data-slot="sidebar"], [data-testid="composer-editor"], [data-chat-composer-stack="true"]'));}catch(_){return false;}
}
function _dg(el){if(!el)return false;try{if(el.hidden)return false;if(typeof el.getBoundingClientRect==='function'){var r=el.getBoundingClientRect();
if(!r||r.width<=0||r.height<=0)return false;}
if(typeof window!=='undefined'&&typeof window.getComputedStyle==='function'){var cs=window.getComputedStyle(el);
if(cs&&(cs.display==='none'||cs.visibility==='hidden'||cs.opacity==='0'))return false;}
return true;}catch(_){return true;}
}
function _gb(){try{var pathname=(typeof location==='object'&&location.pathname)?String(location.pathname).toLowerCase():'';
if(/^\/(?:login|sign-in|sign-up|auth|sso|oauth|pair|onboarding)(?:\/|$)/.test(pathname))return true;
if(typeof document!=='object'||typeof doc.querySelector!=='function')return false;if(_bP())return false;
var _iS=doc.querySelector('input[type="password"], [data-clerk-component], .cl-signIn-root, .cl-signUp-root, [data-testid="auth-gate"], [data-testid="login-page"]');
if(_iS&&_dg(_iS))return true;return false;}catch(_){return false;}
}
function _et(){try{if(typeof document!=='object'||typeof doc.querySelectorAll!=='function')return null;var buttons=doc.querySelectorAll('button');for(var i=0;i<buttons.length;i++){
var btn=buttons[i];if(!btn)continue;var label=String(btn.textContent||'').replace(/\s+/g,' ').trim();if(label!=='断开服务器'&&label!=='Disconnect server')continue;
if(typeof btn.closest==='function'){if(btn.closest('[data-t3-focus-ui], [data-message-id], article, .prose, pre, code, [role="log"], [data-testid="composer-editor"]'))continue;}
if(!_dg(btn))continue;var container=btn.parentNode;var _jN=0;while(container&&_jN<3){var _iT=true;if(typeof container.getBoundingClientRect==='function'){
var r=container.getBoundingClientRect();_iT=Boolean(r&&r.height>0&&r.height<=140);}
var txt=String(container.textContent||'').replace(/\s+/g,' ').trim();
var _j6=/(正在重新连接|正在连接|Reconnecting|Connecting|连接失败|Connection failed|已断开|Disconnected|等待主机确认|Waiting for approval)/i.exec(txt);if(_iT&&_j6){
var _kS=/(连接失败|Connection failed|已断开|Disconnected)/i.test(txt);var _g6=txt.replace(label,'').trim();
var _g7=/^([A-Za-z0-9._-]{4,48})\s+(?:正在|is\s|Reconnecting|Connecting|Failed|Connection|Disconnected)/i.exec(_g6);return{phase:_kS?'error':'reconnecting',envLabel:_g7?_g7[1]:'',
text:_g6.slice(0,120)
};}
container=container.parentNode;_jN+=1;}
}
}catch(_){}
return null;}
function _c0(){var now=Date.now();var _ah=_eN(now);var c=st.conn;var _bv=Boolean($K()&&c.catalog&&c.catalog.catalogValueAtom&&typeof c.catalog.stateAtom==='function');
var _gw=_bv?_cI():{isReady:false,list:[]};var _kl=_gw.list;var _fd=_dt();var domBanner=_et();var _g8=_gb();
var _gL=(typeof navigator==='object'&&'onLine'in navigator)?Boolean(navigator.onLine):true;var _aV=_bP();var phase='ready_idle';var detail='';var envLabel='';var stage='';
var attempt=0;var retryAt=0;var errorKind='';var reasons=[];var $2=null;var _fe=[];var $s=null;var $Z=null;var _r=null;var _s=null;var _ai=null;var _X=null;
for(var i=0;i<_kl.length;i++){var env=_kl[i];if(!env.desired)continue;_fe.push(env);if(_fd&&env.envId===_fd)$2=env;var eff=_ag(env);if(eff==='connected'){if(!_ai)_ai=env;}
else if(eff==='syncing'){if(!_X)_X=env;}
else if(eff==='connecting'||eff==='reconnecting'){if(!$s)$s=env;}
else if(eff==='backoff'){if(!$Z)$Z=env;}
else if(eff==='offline'){if(!_r)_r=env;}
else if(eff==='blocked'||eff==='error'){if(!_s)_s=env;}
}
if(!_gL){phase='offline';detail='设备网络已断开';$c(reasons,'设备当前无可用网络连接（Wi-Fi 与蜂窝均未就绪）');$c(reasons,'网络恢复后将自动重连并同步会话');}else if($2){var _dh=_ag($2);envLabel=$2.label||$2.envId;
stage=$2.stage||($2.shellSyncing?'shell-snapshot':'');attempt=$2.attempt||0;retryAt=$2.retryAt||0;errorKind=$2.errorKind||'';if(_dh==='idle'||_dh==='available'){if(domBanner){
phase=domBanner.phase;detail=domBanner.text;$c(reasons,domBanner.text);}else if(_ah.openCount>0){phase=$2.shellSyncing?'syncing':'connected';}else if(_ah.connectingCount>0){
phase='connecting';}else{phase=_aV?'ready_idle':'booting';stage=_aV?'':'preparing';}
}else if(_dh==='connected'&&domBanner){phase=domBanner.phase;detail=domBanner.text;$c(reasons,domBanner.text);}else{phase=_dh;}
if(!detail)detail=$U($2,now);if(phase!=='connected'&&phase!=='ready_idle'&&reasons.length===0){reasons=$V($2,now);}
}else if(domBanner){phase=domBanner.phase;envLabel=domBanner.envLabel;detail=domBanner.text;$c(reasons,domBanner.text);if(c.lastWsClose)$c(reasons,_q(c.lastWsClose));}else if(_bv){
if(!_gw.isReady&&!_ai&&!$s&&!$Z&&!_r&&!_s&&!_aV){phase='booting';stage='catalog';detail='正在加载环境列表…';}else if(_ai){phase='connected';envLabel=_ai.label||_ai.envId;}else if(_X){
phase='syncing';envLabel=_X.label||_X.envId;stage=_X.stage||'shell-snapshot';detail=$U(_X,now);reasons=$V(_X,now);}else if($s){phase=_ag($s);envLabel=$s.label||$s.envId;
stage=$s.stage||'';attempt=$s.attempt||0;errorKind=$s.errorKind||'';detail=$U($s,now);reasons=$V($s,now);}else if($Z){phase='backoff';envLabel=$Z.label||$Z.envId;
stage=$Z.stage||'';attempt=$Z.attempt||0;retryAt=$Z.retryAt||0;errorKind=$Z.errorKind||'';detail=$U($Z,now);reasons=$V($Z,now);}else if(_r){phase='offline';
envLabel=_r.label||_r.envId;attempt=_r.attempt||0;errorKind=_r.errorKind||'';detail=$U(_r,now);reasons=$V(_r,now);}else if(_s){phase=_s.phase==='blocked'?'blocked':'error';
envLabel=_s.label||_s.envId;errorKind=_s.errorKind||'';detail=$U(_s,now);reasons=$V(_s,now);}else if(_g8||_fe.length===0||_aV){
phase=_ah.connectingCount>0?'connecting':(_ah.openCount>0?'connected':'ready_idle');}else{phase=_ah.connectingCount>0?'connecting':'booting';stage='preparing';detail='正在启动环境连接…';}
}else if(_g8){phase='ready_idle';}else if(_ah.connectingCount>0){phase='connecting';stage='opening';detail='正在建立 WebSocket 实时通道…';if(c.lastWsClose)$c(reasons,_q(c.lastWsClose));
}else if(_ah.openCount>0){if(_ah.hasInboundAny||_aV){phase='connected';}else{phase='syncing';stage='synchronizing';detail='实时通道已建立，正在同步首屏数据…';}
}else if(c.hadAnySocket&&c.lastWsClose&&!(c.lastWsClose.code===1000&&c.lastWsClose.wasClean&&!c.lastWsClose.hadError)){phase='reconnecting';stage='opening';
var _fs=_q(c.lastWsClose);detail=_fs||'WebSocket 已断开，等待重连';if(_fs)$c(reasons,_fs);}else{phase='ready_idle';}
return{phase:phase,openWsCount:_ah.openCount,connectingWsCount:_ah.connectingCount,lastInboundAgoMs:_ah.lastInboundAgoMs,detail:detail,envLabel:envLabel,stage:stage,
attempt:attempt,retryAt:retryAt,errorKind:errorKind,reasons:reasons,domBanner:Boolean(domBanner)
};}
function _Y(phase){return phase==='connected'||phase==='ready_idle'||phase==='idle';}
function _ce(phase){return phase==='booting'||phase==='connecting'||phase==='reconnecting'||phase==='syncing';}
function _du(){var c=st.conn;if(c.overlayShowTimer){clearTimeout(c.overlayShowTimer);c.overlayShowTimer=null;}
if(c.overlayHideTimer){clearTimeout(c.overlayHideTimer);c.overlayHideTimer=null;}
if(c.overlayStuckTimer){clearTimeout(c.overlayStuckTimer);c.overlayStuckTimer=null;}
}
function $$(){var c=st.conn;_du();if(c.overlayEl&&c.overlayEl.parentNode)c.overlayEl.parentNode.removeChild(c.overlayEl);c.overlayEl=null;c.overlayVisible=false;
c.overlayTimedOut=false;c.overlayLastSig='';}
function _eO(summary){var _g9=st.conn.overlayTimedOut;var reasons=Array.isArray(summary.reasons)?summary.reasons.slice():[];var tone='blue';var badge='连接中';var title='正在连接工作区';
var sub=summary.detail||'请稍候…';if(_g9){tone='red';badge='连接超时';title='连接超时，未能恢复工作区';sub='已持续等待超过 20 秒，可尝试立即重试或刷新页面。';$c(reasons,'持续超过 20 秒未恢复连接，请检查网络、代理或远程主机');
}else if(summary.phase==='offline'){tone='amber';badge='网络离线';title='设备当前无网络连接';sub=summary.detail||'请检查 Wi-Fi 或蜂窝网络设置';}else if(summary.phase==='backoff'){tone='amber';
badge='等待重试';title='连接中断，等待自动重连';sub=summary.detail||'将在倒计时结束后自动尝试重连';}else if(summary.phase==='blocked'||summary.phase==='error'){tone='red';badge='连接受阻';
title=summary.errorKind==='authentication'?'登录或授权已失效':'无法连接到目标环境';sub=summary.detail||'请查看下方诊断信息或手动重试';}else if(summary.phase==='reconnecting'){tone='amber';badge='重连中';
title='正在恢复实时连接';sub=summary.detail||'正在重新建立 WebSocket 通道';}else if(summary.phase==='syncing'){tone='blue';badge='同步中';title='正在同步会话与工作区';sub=summary.detail||'实时通道已连上，正在加载最新状态';
}else if(summary.phase==='booting'){tone='blue';badge='初始化';title='正在加载工作区环境';sub=summary.detail||'正在初始化工作区…';}else{tone='blue';badge='连接中';title='正在连接远程环境';
sub=summary.detail||'正在建立 WebSocket 实时通道…';}
var spin=!_g9&&(tone==='blue'||summary.phase==='reconnecting');return{tone:tone,badge:badge,title:title,sub:sub,reasons:reasons,spin:spin};}
function _f(summary){if(!st.config.connectionOverlay||!document||!doc.body)return;$7();var c=st.conn;var _bD=_eO(summary);var _dv=$4();
var sig=[_dv?'1':'0',_bD.tone,_bD.badge,summary.envLabel||'',_bD.title,_bD.sub,_bD.reasons.join('|')].join('#');if(c.overlayEl&&c.overlayLastSig===sig)return;c.overlayLastSig=sig;
var $p=c.overlayEl;if(!$p){$p=mk('div','t3f-cov show');$p.id='t3-ipad-conn-overlay';$p.setAttribute('data-t3-focus-ui','true');doc.body.appendChild($p);c.overlayEl=$p;}
_n($p,_dv);$p.innerHTML='';var _ft=mk('div','t3f-cov-card','',$p);var top=mk('div','t3f-cov-top','',_ft);if(_bD.spin){mk('span','t3f-cov-spin','',top);}else{
var dot=mk('span','t3f-cov-dot','',top);dot.style.background=_bD.tone==='red'?'#DC2626':'#F59E0B';}
mk('span','t3f-cov-badge '+_bD.tone,_bD.badge,top);if(summary.envLabel)mk('span','t3f-cov-env',summary.envLabel,top);mk('div','t3f-cov-title',_bD.title,_ft);
mk('div','t3f-cov-sub',_bD.sub,_ft);if(_bD.reasons.length>0){var _k7=mk('div','t3f-cov-reasons','',_ft);for(var i=0;i<_bD.reasons.length;i++){
mk('div','t3f-cov-ritem','• '+_bD.reasons[i],_k7);}
}
var _km=mk('div','t3f-cov-acts','',_ft);var _g_=mk('button','t3f-fbtn pri','立即重试',_km);_g_.type='button';_C(_g_,'click',function(){c.overlayTimedOut=false;
if(c.overlayStuckTimer){clearTimeout(c.overlayStuckTimer);c.overlayStuckTimer=null;}
_cx(c.summary);$R('manual');_f(c.summary);});var _gx=mk('button','t3f-fbtn','刷新页面',_km);_gx.type='button';_C(_gx,'click',function(){
try{$d.location.reload();}catch(_){try{location.reload();}catch(_2){}}
});c.overlayVisible=true;}
function _cx(summary){var c=st.conn;if(!st.config.connectionOverlay||!_ce(summary.phase)){if(c.overlayStuckTimer){clearTimeout(c.overlayStuckTimer);c.overlayStuckTimer=null;}
return;}
if(!c.overlayStuckTimer&&!c.overlayTimedOut){c.overlayStuckTimer=setTimeout(function(){c.overlayStuckTimer=null;if(!st.config.connectionOverlay)return;if(_ce(c.summary.phase)){
c.overlayTimedOut=true;c.overlayLastSig='';_f(c.summary);$a();}
},_dP);}
}
function _dS(summary){var c=st.conn;if(!st.config.connectionOverlay){$$();return;}
if(_Y(summary.phase)){if(c.overlayShowTimer){clearTimeout(c.overlayShowTimer);c.overlayShowTimer=null;}
if(c.overlayStuckTimer){clearTimeout(c.overlayStuckTimer);c.overlayStuckTimer=null;}
c.overlayTimedOut=false;if(!c.overlayVisible){if(c.overlayHideTimer){clearTimeout(c.overlayHideTimer);c.overlayHideTimer=null;}
return;}
if(!c.overlayHideTimer){c.overlayHideTimer=setTimeout(function(){c.overlayHideTimer=null;if(_Y(c.summary.phase)){$$();$a();}
},_ea);}
return;}
if(c.overlayHideTimer){clearTimeout(c.overlayHideTimer);c.overlayHideTimer=null;}
_cx(summary);var _dT=(summary.phase==='offline'||summary.phase==='backoff'||summary.phase==='blocked'||summary.phase==='error'||
(summary.phase==='reconnecting'&&(summary.domBanner||(summary.reasons&&summary.reasons.length>0)))
);if(c.overlayVisible||_dT){if(c.overlayShowTimer){clearTimeout(c.overlayShowTimer);c.overlayShowTimer=null;}
_f(summary);return;}
if(!c.overlayShowTimer){c.overlayShowTimer=setTimeout(function(){c.overlayShowTimer=null;if(st.config.connectionOverlay&&!_Y(c.summary.phase)){_f(c.summary);$a();}
},_dO);}
}
function _fu(phase){var c=st.conn;if(_Y(phase)){if(c.watchdogTimer){clearInterval(c.watchdogTimer);c.watchdogTimer=null;}
return;}
if(!c.watchdogTimer&&typeof setInterval==='function'){c.watchdogTimer=setInterval(function(){if(typeof document!=='undefined'&&doc.visibilityState==='hidden')return;$b(false);
},1000);}
}
function _bE(){var c=st.conn;if(!c.routeHooksInstalled){c.routeHooksInstalled=true;try{if(typeof history==='object'&&history){['pushState','replaceState'].forEach(function(_hD){
if(typeof history[_hD]==='function'){var _k8=history[_hD];history[_hD]=function(){var ret=_k8.apply(this,arguments);setTimeout(function(){$b(true);},60);return ret;};}
});}
_C($d,'popstate',function(){setTimeout(function(){$b(true);},60);});_C($d,'offline',function(){$b(true);});}catch(_){}
}
try{if(!c.domObserver&&typeof MutationObserver==='function'&&document&&(doc.body||doc.documentElement)){c.domObserver=new MutationObserver(function(_hE){
if(c.overlayEl&&_hE&&_hE.length===1&&_hE[0].target&&(_hE[0].target===c.overlayEl||(c.overlayEl.contains&&c.overlayEl.contains(_hE[0].target))))return;if(c.domDebounceTimer)return;
c.domDebounceTimer=setTimeout(function(){c.domDebounceTimer=null;$b(false);},250);});c.domObserver.observe(doc.body||doc.documentElement,{childList:true,subtree:true});}
}catch(_){}
}
function $b(_fZ){_bE();var c=st.conn;var summary=_c0();c.summary=summary;c.phase=summary.phase==='ready_idle'?'idle':summary.phase;c.detail=summary.detail||'';_fu(summary.phase);
_dS(summary);if(_fZ)$a();return summary;}
function _e(){if(!st.config.connectionOverlay){$$();if(!st.config.fastReconnect&&st.conn.attachRetryTimer){clearTimeout(st.conn.attachRetryTimer);st.conn.attachRetryTimer=null;}
}else{$b(true);}
$a();}
function _a8(){var c=st.conn;if(c.attachRetryTimer||c.attachRetryCount>=20)return;c.attachRetryCount+=1;var _ip=c.attachRetryCount<=8?800:2000;
c.attachRetryTimer=setTimeout(function(){c.attachRetryTimer=null;$Y().then(function(ok){$b(false);if(!ok||!c.catalog)_a8();});},_ip);}
function _ec(){var c=st.conn;var cat=c.catalog;var out=[];var _8=Object.create(null);function _g$(id,entry){if(!id||typeof id!=='string')return;
if(entry&&typeof entry==='object'&&(entry.enabled===false||(entry.unsupportedReason!==undefined&&entry.unsupportedReason!==null)))return;if(!_8[id]){_8[id]=true;out.push(id);}
}
try{if(cat&&typeof cat.getSnapshot==='function'){var $v=cat.getSnapshot();if($v&&$v._tag==='Success')$v=$v.value;
var _fU=Array.isArray($v)?$v:($v&&Array.isArray($v.environments)?$v.environments:($v&&$v.entries?$v.entries:null));if(Array.isArray(_fU)){for(var s=0;s<_fU.length;s++){
var it=_fU[s];_g$(typeof it==='string'?it:(it&&(it.environmentId||it.id)),it);}
}else if(_fU instanceof Map){_fU.forEach(function(entry,k){_g$(typeof k==='string'?k:(entry&&entry.environmentId),entry);});}
}
var reg=$K();if(out.length===0&&cat&&cat.catalogValueAtom&&reg&&typeof reg.get==='function'){var $f=_av(reg.get(cat.catalogValueAtom));
for(var i=0;i<$f.ids.length;i++)_g$($f.ids[i],null);}
}catch(_){}
return out;}
function _bp(){var c=st.conn;var _aB=0;var _N=_ec();var reg=$K();try{if(c.catalog&&c.catalog.retryNow){if(typeof c.catalog.retryNow==='function'){if(_N.length>0){
for(var i=0;i<_N.length;i++){c.catalog.retryNow(_N[i]);_aB+=1;}
}else{c.catalog.retryNow();_aB+=1;}
}else if(c.runAtomCommand&&reg){if(_N.length>0){for(var j=0;j<_N.length;j++){c.runAtomCommand(reg,c.catalog.retryNow,_N[j]);_aB+=1;}
}else{c.runAtomCommand(reg,c.catalog.retryNow);_aB+=1;}
}else if(typeof c.catalog.retryNow.run==='function'&&reg){if(_N.length>0){for(var m=0;m<_N.length;m++){c.catalog.retryNow.run(reg,_N[m]);_aB+=1;}
}else{c.catalog.retryNow.run(reg);_aB+=1;}
}
}
}catch(_){}
if(_aB===0&&reg&&c.retryAtom){try{if(c.runAtomCommand){if(_N.length>0){for(var k=0;k<_N.length;k++){c.runAtomCommand(reg,c.retryAtom,_N[k]);_aB+=1;}
}else{c.runAtomCommand(reg,c.retryAtom);_aB+=1;}
}else if(typeof c.retryAtom.run==='function'){if(_N.length>0){for(var n=0;n<_N.length;n++){c.retryAtom.run(reg,_N[n]);_aB+=1;}
}else{c.retryAtom.run(reg);_aB+=1;}
}
}catch(_){}
}
return _aB;}
function _cf(_hF){var _iU=typeof _hF==='number'?_hF:2500;var now=Date.now();var _iV=0;var list=[];st.conn.connectingSockets.forEach(function(ws){list.push(ws);});
for(var i=0;i<list.length;i++){var ws=list[i];var createdAt=(ws&&typeof ws.__t3CreatedAt==='number')?ws.__t3CreatedAt:0;if(ws&&ws.readyState===0&&(now-createdAt)>=_iU){
st.conn.connectingSockets.delete(ws);st.conn.tracked.forEach(function(rec){if(rec.ws===ws)rec.forceClosed=true;});
try{ws.close(4000,'t3-focus-stale-connecting');}catch(_){try{ws.close();}catch(_2){}}
_iV+=1;}
}
return _iV;}
function _c1(_aj,_a$,reason){if(st.conn.lastInboundAt>_a$){if(st.conn.openSockets.size>0)st.conn.phase='connected';$a();return 0;}
var _ju=0;for(var i=0;i<_aj.length;i++){var ws=_aj[i];if(ws&&ws.readyState===1&&st.conn.openSockets.has(ws)){st.conn.openSockets.delete(ws);_ju+=1;st.conn.zombieCuts+=1;
st.conn.tracked.forEach(function(rec){if(rec.ws===ws)rec.forceClosed=true;});
try{ws.close(4000,'t3-focus-zombie-cut-'+String(reason||'check'));}catch(_){try{ws.close();}catch(_2){}}
}
}
if(_ju>0){st.conn.phase='reconnecting';_bp();$b(true);$a();}
return _ju;}
function $R(reason){var c=st.conn;var why=String(reason||'manual');if(!st.config.fastReconnect&&why!=='manual')return false;var now=Date.now();
if(why!=='manual'&&(now-c.lastForceAt)<800)return false;c.lastForceAt=now;c.phase='reconnecting';c.detail=why;c.reconnectCount+=1;var _a$=c.lastInboundAt;var _aj=[];
c.openSockets.forEach(function(ws){if(ws&&ws.readyState===1)_aj.push(ws);});_cf(why==='manual'?500:2500);$Y().then(function(){_bp();$a();});if(c.zombieTimer){
clearTimeout(c.zombieTimer);c.zombieTimer=null;}
if(_aj.length>0){c.zombieTimer=setTimeout(function(){c.zombieTimer=null;_c1(_aj,_a$,why);},3000);}
$a();return true;}
var _cg=1600;var _eu=900;var _gM=4;function $J(text){if(text===null||text===undefined)return'';return String(text)
.replace(/[\u200B\uFEFF]/g,'')
.replace(/\s+/g,' ')
.trim()
.replace(/[。，、！？!?,.;；:：…~·\s]+$/g,'')
.trim();}
function _cy(_hG,$q){if(!$q||$q.length<2)return false;var _c2=$J(_hG);if(_c2.length<2)return false;if(_c2===$q)return true;
if($q.length>=4&&(_c2.indexOf($q)===0||$q.indexOf(_c2)===0)){var _kn=Math.min(_c2.length,$q.length);var _ko=Math.max(_c2.length,$q.length);if(_kn/_ko>=0.7)return true;}
if($q.length>=6&&_c2===$q+$q)return true;return false;}
function _aH(el){if(!el)return'';if(el.tagName==='TEXTAREA'||el.tagName==='INPUT')return String(el.value||'');
var _kT=(typeof el.innerText==='string'&&el.innerText.length>0)?el.innerText:'';var txt=_kT||(typeof el.textContent==='string'?el.textContent:'');
return String(txt||'').replace(/[\u200B\uFEFF]/g,'');}
function _db(el){if(!el)return false;if(el.tagName==='TEXTAREA'||el.tagName==='INPUT'){try{
var _fQ=el.tagName==='INPUT'?window.HTMLInputElement.prototype:window.HTMLTextAreaElement.prototype;var _d9=_fQ?Object.getOwnPropertyDescriptor(_fQ,'value'):null;
if(_d9&&typeof _d9.set==='function')_d9.set.call(el,'');else el.value='';}catch(_){el.value='';}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'deleteContentBackward',data:''}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){}
return true;}
try{if(el.editor&&el.editor.commands){if(typeof el.editor.commands.clearContent==='function'){el.editor.commands.clearContent(true);return true;}
if(typeof el.editor.commands.setContent==='function'){el.editor.commands.setContent('',{emitUpdate:true});return true;}
}
}catch(_){}
try{var sel=typeof window.getSelection==='function'?window.getSelection():null;if(sel&&typeof doc.createRange==='function'){var r=doc.createRange();r.selectNodeContents(el);
sel.removeAllRanges();sel.addRange(r);}
if(typeof doc.execCommand==='function'&&doc.execCommand('delete',false))return true;}catch(_){}
try{el.innerText='';}catch(_){}
try{el.textContent='';}catch(_){}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'deleteContentBackward',data:''}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){}
return true;}
function _B(node){if(!node||node.nodeType!==1)return false;try{if(ga(node,'data-testid')==='composer-editor')return true;if(typeof node.closest==='function'){
var hit=node.closest('[data-testid="composer-editor"], [data-workspace-area="composer"] [contenteditable="true"], [data-chat-composer-overlay="true"] [contenteditable="true"], [data-workspace-area="composer"] textarea');
if(hit&&!hit.closest('[data-t3-focus-ui]'))return true;}
}catch(_){}
return false;}
function _k(target){if(_B(target)){if(ga(target,'data-testid')==='composer-editor')return target;if(typeof target.closest==='function'){
var ed=target.closest('[data-testid="composer-editor"]');if(ed)return ed;}
return target;}
return $i();}
function _bq(target){if(!target||typeof target.closest!=='function')return false;var btn=target.closest('button');if(!btn)return false;
if(btn.closest('[data-t3-focus-ui]'))return false;if(btn.type==='submit')return true;
var _j7=btn.closest('[data-chat-composer-actions="right"], [data-chat-composer-form="true"], form');if(!_j7)return false;
var label=(String(ga(btn,'aria-label')||'')+' '+String(ga(btn,'title')||'')+' '+String(btn.textContent||'')).toLowerCase();return /send|submit|steer|发送|提交/.test(label);}
function _aW(){var ig=st.imeGuard;for(var i=0;i<ig.postTimers.length;i++)clearTimeout(ig.postTimers[i]);ig.postTimers=[];}
function $T(){var ig=st.imeGuard;_aW();ig.activeEcho=null;ig.pendingSendText='';ig.pendingSendAt=0;}
function _ed(sentText){var _kp=$J(sentText);if(_kp.length<2)return;var ig=st.imeGuard;ig.pendingSendText='';ig.pendingSendAt=0;ig.lastNonEmptyText='';ig.lastNonEmptyAt=0;
ig.activeEcho={sentText:sentText,normSent:_kp,armedAt:Date.now(),wipeCount:0
};}
function _ba(el){if(!st.config.imeEchoGuard)return;var ig=st.imeGuard;var editor=el||$i();_g(editor);var _aD=_aH(editor);var now=Date.now();var _ch=$J(_aD).length>=2
?_aD
:((now-ig.lastNonEmptyAt)<1200?ig.lastNonEmptyText:'');if($J(_ch).length<2)return;ig.pendingSendText=_ch;ig.pendingSendAt=now;_aW();[0,35,95].forEach(function(_gl){
ig.postTimers.push(setTimeout(function(){$A($i());},_gl));});}
function $A(_jG){var ig=st.imeGuard;if(!st.config.imeEchoGuard){$T();return{action:'disabled'};}
var el=_jG||$i();if(!el)return{action:'no_editor'};_g(el);var _aD=_aH(el);var _gc=$J(_aD);var now=Date.now();if(ig.activeEcho){if((now-ig.activeEcho.armedAt)>_cg){
ig.activeEcho=null;}else if(_gc.length>0){if(_cy(_aD,ig.activeEcho.normSent)){if(ig.activeEcho.wipeCount<_gM){ig.activeEcho.wipeCount+=1;ig.totalWipes+=1;_db(el);$a();
return{action:'wiped_echo',wipeCount:ig.activeEcho.wipeCount};}
return{action:'max_wipes_reached'};}
$T();ig.lastNonEmptyText=_aD;ig.lastNonEmptyAt=now;return{action:'disarmed_new_input'};}
return{action:'armed_clean'};}
if(ig.pendingSendText){if((now-ig.pendingSendAt)>_eu){ig.pendingSendText='';ig.pendingSendAt=0;}else if(_gc.length===0){_ed(ig.pendingSendText);return{action:'armed_on_clear'};}
}
if(_gc.length>0){ig.lastNonEmptyText=_aD;ig.lastNonEmptyAt=now;}
return{action:'idle'};}
function _g(el){var ig=st.imeGuard;if(!el||typeof MutationObserver!=='function')return;if(ig.observedEditor===el&&ig.editorObserver)return;if(ig.editorObserver){
try{ig.editorObserver.disconnect();}catch(_){}
ig.editorObserver=null;}
ig.observedEditor=el;try{ig.editorObserver=new MutationObserver(function(){$A(el);});ig.editorObserver.observe(el,{childList:true,characterData:true,subtree:true});}catch(_){
ig.editorObserver=null;}
}
function _c3(){var ig=st.imeGuard;if(ig.installed||!doc||!_dn(doc.addEventListener))return;
if($d.__t3ComposerHelperInstalled||(typeof window!=='undefined'&&window.__t3ComposerHelperInstalled))return;ig.installed=true;_C(doc,'keydown',function(ev){
if(!st.config.imeEchoGuard||!ev)return;if(_B(ev.target)){if((ev.key==='Enter'||ev.keyCode===13)&&!ev.shiftKey&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey){_ba(_k(ev.target));}
}
},true);_C(doc,'pointerdown',function(ev){if(st.config.imeEchoGuard&&ev&&_bq(ev.target))_ba($i());},true);_C(doc,'click',function(ev){
if(st.config.imeEchoGuard&&ev&&_bq(ev.target))_ba($i());},true);_C(doc,'submit',function(ev){if(!st.config.imeEchoGuard)return;var _jv=ev&&ev.target;
if(!_jv||typeof _jv.querySelector!=='function')return;var editor=_jv.querySelector('[data-testid="composer-editor"], textarea, [contenteditable="true"]')||$i();if(!editor)return;
var _aD=_aH(editor);var _ch=$J(_aD).length>=2
?_aD
:(ig.pendingSendText||((Date.now()-ig.lastNonEmptyAt)<1200?ig.lastNonEmptyText:''));if($J(_ch).length>=2){ig.pendingSendText=_ch;ig.pendingSendAt=Date.now();_aW();
[0,35,95].forEach(function(_gl){ig.postTimers.push(setTimeout(function(){$A(editor);},_gl));});}
},true);_C(doc,'beforeinput',function(ev){if(!st.config.imeEchoGuard||!ev||!_B(ev.target))return;var ae=ig.activeEcho;if(!ae)return;if((Date.now()-ae.armedAt)>_cg){
ig.activeEcho=null;return;}
if(typeof ev.data==='string'&&ev.data.length>0){if(_cy(ev.data,ae.normSent)){pd(ev);ae.wipeCount+=1;ig.totalWipes+=1;var ed=_k(ev.target);setTimeout(function(){$A(ed);},0);$a();
}else if($J(ev.data).length>=2){$T();}
}
},true);_C(doc,'paste',function(ev){if(st.config.imeEchoGuard&&ev&&_B(ev.target))$T();},true);['input','compositionupdate','compositionend'].forEach(function(_jf){
_C(doc,_jf,function(ev){if(!st.config.imeEchoGuard||!ev||!_B(ev.target))return;var ed=_k(ev.target);$A(ed);if(_jf==='compositionend'&&ig.activeEcho){
setTimeout(function(){$A(ed);},16);}
},true);});_g($i());var _ha={getState:function(){return{enabled:Boolean(st.config.imeEchoGuard),pendingSendText:ig.pendingSendText,totalWipes:ig.totalWipes,
activeEcho:ig.activeEcho?{sentText:ig.activeEcho.sentText,normSent:ig.activeEcho.normSent,wipeCount:ig.activeEcho.wipeCount
}:null
};},disarm:function(){$T();},checkNow:function(){return $A($i());}
};if(!$d.__t3ComposerImeGuard)$d.__t3ComposerImeGuard=_ha;if($d!==window&&!window.__t3ComposerImeGuard)window.__t3ComposerImeGuard=_ha;}
function _O(){var ig=st.imeGuard;if(st.config.imeEchoGuard){_c3();_g($i());}else{$T();if(ig.editorObserver){try{ig.editorObserver.disconnect();}catch(_){}
ig.editorObserver=null;}
ig.observedEditor=null;}
$a();}
var $t={claudeAgent:0,codex:1,antigravity:2,cursor:3,commandcode:4,workbuddy:5,grok:6,opencode:7,copilot:8,gemini:9,pi:10,muse:11,http:12
};function _3(atom){if(!atom||typeof atom!=='object')return'';if(Array.isArray(atom.label)&&typeof atom.label[0]==='string')return atom.label[0];
if(typeof atom.label==='string')return atom.label;return'';}
function _bl(raw){var cur=raw;for(var _jO=0;_jO<4;_jO++){if(!cur||typeof cur!=='object')break;if(cur._tag==='Success'&&'value'in cur){cur=cur.value;continue;}
if(cur._tag==='Some'&&'value'in cur){cur=cur.value;continue;}
if(cur._tag==='None'||cur._tag==='Initial'||cur._tag==='Failure')return null;break;}
return cur;}
function $j(reg,atom,_an){var raw=undefined;try{if(reg&&atom)raw=reg.get(atom);}catch(_){}
if(raw===undefined&&_an&&'_value'in _an)raw=_an._value;var val=_bl(raw);if((val===undefined||val===null)&&_an&&'_value'in _an){val=_bl(_an._value);}
return val;}
function _y(raw){if(typeof raw==='number'&&Number.isFinite(raw))return raw;if(typeof raw==='string'&&raw.trim()){var ms=Date.parse(raw.trim());return Number.isFinite(ms)?ms:0;}
return 0;}
function _4(raw){var num=Number(raw);if(!Number.isFinite(num))return 0;return Math.max(0,Math.min(100,Math.round(num)));}
function _cz(driver,_t){if(!Array.isArray(_t)||_t.length===0)return[];var _aw=_t;if(driver==='cursor'){var _hY=false;var _iW=false;for(var c=0;c<_t.length;c++){
var wid=_t[c]&&String(_t[c].id||'');if(wid==='autoPercentUsed')_hY=true;if(wid==='apiPercentUsed')_iW=true;}
if(_hY&&_iW){_aw=[];for(var f=0;f<_t.length;f++){if(!_t[f]||String(_t[f].id||'')!=='totalPercentUsed'){_aw.push(_t[f]);}
}
}
}
var out=[];for(var i=0;i<_aw.length;i++){var w=_aw[i];if(!w||typeof w!=='object')continue;var _hZ=typeof w.usedPercent==='number'&&Number.isFinite(w.usedPercent);
var _iX=typeof w.remainingPercent==='number'&&Number.isFinite(w.remainingPercent);if(!_hZ&&!_iX)continue;var _kq=_hZ?_4(w.usedPercent):_4(100-w.remainingPercent);
var rem=_iX?_4(w.remainingPercent):_4(100-_kq);out.push({id:String(w.id||('win-'+i)),kind:String(w.kind||'other'),label:String(w.label||''),usedPercent:_kq,remainingPercent:rem,
resetsAtMs:_y(w.resetsAt),windowDurationMins:typeof w.windowDurationMins==='number'&&Number.isFinite(w.windowDurationMins)?w.windowDurationMins:0
});}
return out;}
function _0(_bK){var _ak=_bK.usageLimits||null;var windows=_ak?_cz(_bK.driver,_ak.windows):[];var unavailable=_ak&&_ak.unavailable?_ak.unavailable:null;var unavailableReason='';
var unavailableMessage='';if(_ak&&_ak.needsUsageAccess===true){unavailableReason='needs_usage_access';unavailableMessage='需在 T3 授权读取用量';}else if(unavailable&&unavailable.reason){
unavailableReason=String(unavailable.reason);unavailableMessage=String(unavailable.message||'');}else if(windows.length===0){unavailableReason='no_windows';}
var resetCreditsCount=0;if(_ak&&_ak.resetCredits&&typeof _ak.resetCredits.availableCount==='number'){resetCreditsCount=_ak.resetCredits.availableCount;}
return{key:String(_bK.key),driver:String(_bK.driver||''),displayName:String(_bK.displayName||''),accountHint:String(_bK.accountHint||''),plan:String(_bK.plan||''),
sourceKind:String(_bK.sourceKind||'provider'),sourceLabel:String(_bK.sourceLabel||''),checkedAtMs:_ak?_y(_ak.checkedAt):0,unavailableReason:unavailableReason,
unavailableMessage:unavailableMessage,resetCreditsCount:resetCreditsCount,windows:windows
};}
function $O(raw){var s=String(raw||'').trim();if(!s)return'';var _j8=s.toLowerCase().replace(/[^a-z0-9]/g,'');switch(_j8){case'codex':return'codex';case'claude':case'claudecode':
case'claudeagent':return'claudeAgent';case'antigravity':return'antigravity';case'cursor':return'cursor';case'workbuddy':return'workbuddy';case'commandcode':
case'commandcodeplan':return'commandcode';case'grok':return'grok';case'opencode':return'opencode';case'copilot':return'copilot';case'gemini':case'geminicli':return'gemini';
case'pi':return'pi';case'muse':case'musecode':return'muse';default:return'';}
}
function inferQuotaAccountMeta(qa){var _iq=String((qa&&qa.id)||'').trim();var _h0=String((qa&&qa.label)||'').trim();var driver=$O(qa&&qa.providerInstanceId);if(!driver&&_iq){
var _ff=/^magpie:([a-z0-9_-]+):/i.exec(_iq);if(_ff){driver=$O(_ff[1]);}else{var _fg=/^([a-z0-9_-]+)[:\-]/i.exec(_iq);if(_fg){driver=$O(_fg[1]);}
}
}
var _ax=/^([A-Za-z][A-Za-z0-9 ]*?)(?:\s*\(([^()]{1,24})\))?(?:\s*[·•]\s*(.+))?$/.exec(_h0);var _bF=_ax?$O(_ax[1]):'';if(!driver&&_bF){driver=_bF;}
if(driver&&_ax&&(!_bF||_bF===driver)){return{driver:driver,displayName:'',plan:_ax[2]?String(_ax[2]).trim():'',accountHint:_ax[3]?String(_ax[3]).trim():''
};}
return{driver:driver||'http',displayName:String(_h0||_iq||'额度账号'),plan:'',accountHint:''
};}
function _P(reg){var q=st.quota;if(!reg||!(reg.nodes instanceof Map))return;var _aP=reg.nodes.values();var _i;while(!(_i=_aP.next()).done){var node=_i.value;
var atom=node&&node.atom;if(!atom)continue;var lbl=_3(atom);if(!lbl)continue;if(lbl==='environment-catalog-value')q.catalogValueAtom=atom;
else if(lbl==='environment-server-configs')q.serverConfigsAtom=atom;else if(lbl==='environment-presentations-with-providers')q.presentationsWithProvidersAtom=atom;
else if(lbl==='web-primary-server-config')q.primaryConfigAtom=atom;else if(lbl==='web-primary-environment-id')q.primaryEnvIdAtom=atom;
else if(lbl==='web-primary-server-state')q.primaryStateAtom=atom;}
}
function _aX(v){return Boolean(v&&typeof v==='object'&&v.catalogValueAtom&&typeof v.stateAtom==='function');}
function _cr(mod){if(!mod||typeof mod!=='object')return null;if(_aX(mod))return mod;var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(_aX(v))return v;
if(v&&typeof v==='object'){var _ac=Object.keys(v);for(var j=0;j<_ac.length;j++){if(_aX(v[_ac[j]]))return v[_ac[j]];}
}
}
return null;}
function scanExportsForQuotaConfigFactory(mod){if(!mod||typeof mod!=='object')return null;if(typeof mod.configValueAtom==='function')return mod.configValueAtom;
var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var exp=mod[keys[i]];if(exp&&typeof exp==='object'&&typeof exp.configValueAtom==='function'){return exp.configValueAtom;}
}
return null;}
function _bL(mod){if(!mod||typeof mod!=='object')return null;if(mod.label==='environment-data:server:refresh-providers'&&typeof mod.run==='function')return mod;
var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(!v||typeof v!=='object')continue;
if(v.label==='environment-data:server:refresh-providers'&&typeof v.run==='function')return v;
if(v.refreshProviders&&typeof v.refreshProviders==='object'&&typeof v.refreshProviders.run==='function'){return v.refreshProviders;}
}
return null;}
function _cJ(mod){if(!mod||typeof mod!=='object')return null;var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(typeof v!=='function')continue;try{
var src=Function.prototype.toString.call(v);if(_cd(v)||(src.length<320&&src.indexOf('.run(')!==-1&&src.indexOf('.label')!==-1&&/label\s*:/.test(src)&&v.length>=2)){return v;}
}catch(_){}
}
return null;}
function _bM(envId){var reg=st.sharedRegistry;if(!reg||!(reg.nodes instanceof Map))return null;var _jw='environment-data:server:config:'+envId;
var _j9='environment-data:server:config-projection:'+envId;var _eP=null;var _aP=reg.nodes.values();var _i;while(!(_i=_aP.next()).done){var node=_i.value;
var lbl=_3(node&&node.atom);if(lbl===_jw)return{node:node,isProjection:false};if(lbl===_j9)_eP={node:node,isProjection:true};}
return _eP;}
function _bg(){var reg=st.sharedRegistry;var out=Object.create(null);if(!reg||!(reg.nodes instanceof Map))return out;var _gy='environment-data:server:config:';
var _fV='environment-data:server:config-projection:';var _aP=reg.nodes.values();var _i;while(!(_i=_aP.next()).done){var node=_i.value;var lbl=_3(node&&node.atom);if(!lbl)continue;
if(lbl.indexOf(_gy)===0){var _kr=lbl.slice(_gy.length);var _gd=$j(reg,node.atom,node);if(_kr&&_gd&&typeof _gd==='object'){
var _hb=_gd.environment&&typeof _gd.environment==='object'?_gd.environment:null;out[_kr]={config:_gd,label:(_hb&&(_hb.label||_hb.hostname))?String(_hb.label||_hb.hostname):''
};}
}else if(lbl.indexOf(_fV)===0){var _jx=lbl.slice(_fV.length);if(!_jx||out[_jx])continue;var _eQ=$j(reg,node.atom,node);
if(_eQ&&typeof _eQ==='object'&&_eQ.config&&typeof _eQ.config==='object'){var _hc=_eQ.config.environment&&typeof _eQ.config.environment==='object'?_eQ.config.environment:null;
out[_jx]={config:_eQ.config,label:(_hc&&(_hc.label||_hc.hostname))?String(_hc.label||_hc.hostname):''
};}
}
}
return out;}
function _dU(envId){var reg=st.sharedRegistry;var q=st.quota;if(!reg)return null;if(typeof q.configAtomFactory==='function'){var val=$j(reg,q.configAtomFactory(envId),null);
if(val&&typeof val==='object')return val;}
if(q.serverConfigsAtom){var _dV=$j(reg,q.serverConfigsAtom,null);if(_dV instanceof Map&&_dV.has(envId)){var $3=_dV.get(envId);if($3&&typeof $3==='object')return $3;}
}
if(q.presentationsWithProvidersAtom){var _cL=$j(reg,q.presentationsWithProvidersAtom,null);if(_cL instanceof Map&&_cL.has(envId)){var _j=_cL.get(envId);
if(_j&&typeof _j==='object'&&_j.serverConfig&&typeof _j.serverConfig==='object'){return _j.serverConfig;}
}
}
var $M=_bM(envId);if($M){var raw=$j(reg,$M.node.atom,$M.node);if($M.isProjection&&raw&&typeof raw==='object'&&raw.config&&typeof raw.config==='object'){return raw.config;}
if(raw&&typeof raw==='object')return raw;}
return null;}
function _bW(envId,cfg){var entries=[];if(!cfg||typeof cfg!=='object')return entries;var providers=Array.isArray(cfg.providers)?cfg.providers:[];
for(var i=0;i<providers.length;i++){var p=providers[i];if(!p||p.enabled===false)continue;var driver=String(p.driver||p.driverKind||'');
var auth=p.auth&&typeof p.auth==='object'?p.auth:{};entries.push(_0({key:envId+':provider:'+String(p.instanceId||driver||i),driver:driver,
displayName:(p.displayName&&String(p.displayName).trim())||'',accountHint:auth.email?String(auth.email):'',plan:auth.label?String(auth.label):'',sourceKind:'provider',
sourceLabel:'',usageLimits:p.usageLimits||null
}));}
var _h1=Array.isArray(cfg.usageLimitSources)?cfg.usageLimitSources:[];for(var _ir=0;_ir<_h1.length;_ir++){var src=_h1[_ir];if(!src||typeof src!=='object')continue;
var _ee=String(src.label||src.kind||'');var _is=String(src.id||('src-'+_ir));var accounts=Array.isArray(src.accounts)?src.accounts:[];for(var _it=0;_it<accounts.length;_it++){
var acc=accounts[_it];if(!acc||typeof acc!=='object')continue;var _j_=String(acc.id||'').replace(/\.json$/i,'');entries.push(_0({key:envId+':src:'+_is+':acc:'+String(acc.id||_it),
driver:String(acc.driver||''),displayName:acc.email?'':_j_,accountHint:acc.email?String(acc.email):'',plan:acc.plan?String(acc.plan):'',sourceKind:'source_account',sourceLabel:_ee,
usageLimits:acc.usageLimits||null
}));}
var quotaAccounts=Array.isArray(src.quotaAccounts)?src.quotaAccounts:[];for(var _iu=0;_iu<quotaAccounts.length;_iu++){var qa=quotaAccounts[_iu];
if(!qa||typeof qa!=='object')continue;var _eR=inferQuotaAccountMeta(qa);var _ks=_cz(_eR.driver,qa.windows);entries.push({key:envId+':src:'+_is+':qa:'+String(qa.id||_iu),
driver:_eR.driver,displayName:_eR.displayName,accountHint:_eR.accountHint,plan:_eR.plan,sourceKind:'quota_account',sourceLabel:_ee,checkedAtMs:_y(src.checkedAt),
unavailableReason:_ks.length===0?'no_windows':'',unavailableMessage:'',resetCreditsCount:0,windows:_ks
});}
if(src.error&&accounts.length===0&&quotaAccounts.length===0){entries.push({key:envId+':src:'+_is+':err',driver:'http',displayName:_ee||'HTTP 额度源',accountHint:'',plan:'',
sourceKind:'source_error',sourceLabel:_ee,checkedAtMs:_y(src.checkedAt),unavailableReason:'source_error',unavailableMessage:String(src.error),resetCreditsCount:0,windows:[]
});}
}
return entries;}
function _ay($v){var _fG=0;var _bb=($v&&Array.isArray($v.devices))?$v.devices:[];for(var i=0;i<_bb.length;i++){var _bX=(_bb[i]&&Array.isArray(_bb[i].entries))?_bb[i].entries:[];
for(var j=0;j<_bX.length;j++){if(_bX[j]&&Array.isArray(_bX[j].windows)&&_bX[j].windows.length>0)_fG+=1;}
}
return _fG;}
function _br($v){var count=0;var _bb=($v&&Array.isArray($v.devices))?$v.devices:[];for(var i=0;i<_bb.length;i++){if(_bb[i]&&_bb[i].connected)count+=1;}
return count;}
function $C(){var q=st.quota;var reg=st.sharedRegistry;var _Q=Object.create(null);function _ci(id,label,phase){if(!_Q[id]){_Q[id]={environmentId:id,label:label||id,
phase:phase||'idle',connected:false,config:null
};}else{if(label&&_Q[id].label===id)_Q[id].label=label;if(phase&&_Q[id].phase==='idle')_Q[id].phase=phase;}
}
var _bo=q.catalogValueAtom||(q.catalog&&q.catalog.catalogValueAtom)||null;var _dW=(reg&&_bo)?$j(reg,_bo,null):null;var _hd=0;if(_dW&&_dW.entries instanceof Map){
_hd=_dW.entries.size;_dW.entries.forEach(function(entry,_kL){if(!entry||entry.enabled===false)return;
var envId=String((entry.environment&&entry.environment.environmentId)||_kL||'');if(!envId)return;var lbl=String((entry.target&&entry.target.label)||envId);
var _fv=(q.catalog&&typeof q.catalog.stateAtom==='function')
?$j(reg,q.catalog.stateAtom(envId),null)
:null;var phase=String((_fv&&_fv.connection&&_fv.connection.phase)||'idle');_ci(envId,lbl,phase);});}
if(reg&&q.serverConfigsAtom){var _dV=$j(reg,q.serverConfigsAtom,null);if(_dV instanceof Map){_dV.forEach(function(_d1,envId){if(!envId||!_d1||typeof _d1!=='object')return;
var _he=_d1.environment&&typeof _d1.environment==='object'?_d1.environment:null;_ci(String(envId),(_he&&(_he.label||_he.hostname))?String(_he.label||_he.hostname):'','connected');
_Q[String(envId)].config=_d1;});}
}
if(reg&&q.presentationsWithProvidersAtom){var _cL=$j(reg,q.presentationsWithProvidersAtom,null);if(_cL instanceof Map){_cL.forEach(function(_j,envId){
if(!_j||typeof _j!=='object')return;var lbl=(_j.entry&&_j.entry.target&&_j.entry.target.label)||
(_j.serverConfig&&_j.serverConfig.environment&&(_j.serverConfig.environment.label||_j.serverConfig.environment.hostname))||'';
var phase=(_j.connection&&_j.connection.phase)||(_j.serverConfig?'connected':'idle');_ci(String(envId),lbl?String(lbl):'',String(phase));
if(!_Q[String(envId)].config&&_j.serverConfig&&typeof _j.serverConfig==='object'){_Q[String(envId)].config=_j.serverConfig;}
});}
}
var _dw=_bg();var _dx=Object.keys(_dw);for(var nk=0;nk<_dx.length;nk++){var _eS=_dx[nk];_ci(_eS,_dw[_eS].label,'connected');if(!_Q[_eS].config)_Q[_eS].config=_dw[_eS].config;}
if(reg&&q.primaryConfigAtom){var _eT=$j(reg,q.primaryConfigAtom,null);if(_eT&&typeof _eT==='object'){var _kt=(q.primaryEnvIdAtom&&$j(reg,q.primaryEnvIdAtom,null))||
(_eT.environment&&_eT.environment.environmentId)||'primary';var _hf=String(_kt);var _eI=(_eT.environment&&(_eT.environment.label||_eT.environment.hostname))||'主设备 (本机)';
_ci(_hf,String(_eI),'connected');if(!_Q[_hf].config)_Q[_hf].config=_eT;}
}
var devices=[];var _h2=Object.keys(_Q);for(var ek=0;ek<_h2.length;ek++){var item=_Q[_h2[ek]];var cfg=item.config||_dU(item.environmentId);
var connected=item.phase==='connected'||Boolean(cfg);devices.push({environmentId:item.environmentId,label:item.label,phase:connected&&item.phase==='idle'?'connected':item.phase,
connected:connected,configLoaded:Boolean(cfg),entries:cfg?_bW(item.environmentId,cfg):[]
});}
devices.sort(function(a,b){if(a.connected!==b.connected)return a.connected?-1:1;return String(a.label||'').localeCompare(String(b.label||''));});
var _jy=reg&&reg.nodes instanceof Map?reg.nodes.size:0;var $v={updatedAtMs:Date.now(),debugInfo:'reg='+_jy+' cat='+_hd+' cfg='+_dx.length,devices:devices
};q.snapshot=$v;return $v;}
function _b(){var q=st.quota;if(q.emitTimer)return;q.emitTimer=setTimeout(function(){q.emitTimer=null;$C();$a();},80);}
function _h(){var q=st.quota;var reg=st.sharedRegistry;if(!reg)return;var _bo=q.catalogValueAtom||(q.catalog&&q.catalog.catalogValueAtom)||null;if(_bo&&!q.catalogUnsub){try{
q.catalogUnsub=reg.subscribe(_bo,function(_dW){var _c=_bl(_dW);if(_c&&_c.entries instanceof Map){_c.entries.forEach(function(entry,envId){
var id=String((entry&&entry.environment&&entry.environment.environmentId)||envId||'');if(!id)return;if(q.catalog&&typeof q.catalog.stateAtom==='function'&&!q.stateUnsubs[id]){try{
q.stateUnsubs[id]=reg.subscribe(q.catalog.stateAtom(id),_b);}catch(_){}
}
if(typeof q.configAtomFactory==='function'&&!q.configUnsubs[id]){try{q.configUnsubs[id]=reg.subscribe(q.configAtomFactory(id),_b);}catch(_){}
}
});}
_b();},{immediate:true});}catch(_){}
}
if(q.serverConfigsAtom&&!q.configsMapUnsub){try{q.configsMapUnsub=reg.subscribe(q.serverConfigsAtom,_b);}catch(_){}
}
if(q.presentationsWithProvidersAtom&&!q.presWithProvidersUnsub){try{q.presWithProvidersUnsub=reg.subscribe(q.presentationsWithProvidersAtom,_b);}catch(_){}
}
var _hg=q.primaryStateAtom||q.primaryConfigAtom;if(_hg&&!q.primaryUnsub){try{q.primaryUnsub=reg.subscribe(_hg,_b);}catch(_){}
}
}
async function $x(){var q=st.quota;var _jz=(q.testHooksActive?$l(st.sharedRegistry):$w(st.sharedRegistry))&&Boolean(q.catalog||q.catalogValueAtom)&&
Boolean(q.configAtomFactory||q.serverConfigsAtom||q.presentationsWithProvidersAtom)&&
(q.testHooksActive||Boolean(q.refreshProvidersCmd&&(q.runAtomCommand||st.conn.runAtomCommand)));if(_jz){q.attached=true;_h();$C();return true;}
if(q.attaching)return false;q.attaching=true;q.attempts+=1;try{if(!q.testHooksActive){var reg=_7();if(reg)st.sharedRegistry=$k(st.sharedRegistry,reg);}
if(st.sharedRegistry)_P(st.sharedRegistry);var _ge=!$w(st.sharedRegistry)||(!q.catalog&&!q.catalogValueAtom)||
(!q.configAtomFactory&&!q.serverConfigsAtom&&!q.presentationsWithProvidersAtom)||!q.refreshProvidersCmd||!(q.runAtomCommand||st.conn.runAtomCommand);if(!q.testHooksActive&&_ge){
var _z=await $X($G());await _9(_z);if(!q.catalog||!q.configAtomFactory||!q.serverConfigsAtom||!q.refreshProvidersCmd||!q.runAtomCommand){
var _kU=/\/assets\/(?:catalog|themePalette|runtime|entities|button)-[^/?#]*\.js(?:[?#]|$)/i;for(var i=0;i<_z.length;i++){if(!_kU.test(_z[i]))continue;try{
var mod=await import(_z[i]);if(!q.catalog){var _g4=_cr(mod);if(_g4)q.catalog=_g4;}
if(!q.configAtomFactory){var _jP=scanExportsForQuotaConfigFactory(mod);if(_jP)q.configAtomFactory=_jP;}
if(!q.refreshProvidersCmd){var _ku=_bL(mod);if(_ku)q.refreshProvidersCmd=_ku;}
if(!q.runAtomCommand){var _iY=_cJ(mod);if(_iY)q.runAtomCommand=_iY;}
if(!q.serverConfigsAtom){var ks=Object.keys(mod);for(var k=0;k<ks.length;k++){if(_3(mod[ks[k]])==='environment-server-configs'){q.serverConfigsAtom=mod[ks[k]];break;}
}
}
}catch(_){}
}
}
}
if(st.sharedRegistry){_P(st.sharedRegistry);_h();}
$C();q.attached=Boolean(st.sharedRegistry&&(q.catalog||q.catalogValueAtom||q.serverConfigsAtom||q.presentationsWithProvidersAtom||q.primaryConfigAtom||q.primaryStateAtom)
);if(!q.attached&&!q.testHooksActive&&q.attempts<15&&!q.retryTimer){var _ip=Math.min(10000,1200+q.attempts*800);q.retryTimer=setTimeout(function(){q.retryTimer=null;$x();},_ip);}
$a();return q.attached;}finally{q.attaching=false;}
}
function _cK(_fZ,_hH){var q=st.quota;var _jA=_fZ?8000:60000;var now=Date.now();if(now-q.lastRemoteRefreshAt<_jA)return 0;
if(!st.sharedRegistry||!q.refreshProvidersCmd||typeof q.refreshProvidersCmd.run!=='function'){return 0;}
var $v=_hH||$C();var _bb=Array.isArray($v.devices)?$v.devices:[];var _iZ=q.runAtomCommand||st.conn.runAtomCommand;var triggered=0;for(var i=0;i<_bb.length;i++){var dev=_bb[i];
if(!dev||!dev.connected||!dev.environmentId||dev.environmentId==='primary')continue;try{var $1={environmentId:String(dev.environmentId),input:{limitsOnly:true}};
if(typeof _iZ==='function'){Promise.resolve(_iZ(st.sharedRegistry,q.refreshProvidersCmd,$1,{reportFailure:false,reportDefect:false
})).catch(function(){});}else{Promise.resolve(q.refreshProvidersCmd.run(st.sharedRegistry,$1)).catch(function(){});}
triggered+=1;}catch(_){}
}
if(triggered>0)q.lastRemoteRefreshAt=now;return triggered;}
async function _x(_hO){var q=st.quota;await $x();_h();var $v=$C();var triggered=_cK(_hO!==false,$v);q.refreshing=Boolean(triggered>0||!q.attached);$a();
if(q.followUpTimer1)clearTimeout(q.followUpTimer1);if(q.followUpTimer2)clearTimeout(q.followUpTimer2);if(q.refreshFlagTimer)clearTimeout(q.refreshFlagTimer);
q.followUpTimer1=setTimeout(function(){q.followUpTimer1=null;$C();$a();},1500);q.followUpTimer2=setTimeout(function(){q.followUpTimer2=null;q.refreshing=false;$C();$a();},3500);
q.refreshFlagTimer=setTimeout(function(){q.refreshFlagTimer=null;if(q.refreshing){q.refreshing=false;$a();}
},2200);return $v;}
function friendlyQuotaDriverName(driver,displayName){var _aa=String(displayName||'').trim();var $3;switch(driver){case'claudeAgent':$3='Claude Code';break;
case'codex':$3='Codex';break;case'antigravity':$3='Antigravity';break;case'cursor':$3='Cursor';break;case'workbuddy':$3='WorkBuddy';break;case'commandcode':$3='CommandCode';break;
case'grok':$3='Grok';break;case'opencode':$3='OpenCode';break;case'copilot':$3='Copilot';break;case'gemini':$3='Gemini CLI';break;case'pi':$3='Pi';break;
case'muse':$3='Muse Code';break;case'http':$3=_aa||'HTTP 额度源';break;default:$3=_aa||String(driver||'Agent');break;}
if(_aa&&_aa.toLowerCase()!==$3.toLowerCase()&&_aa.toLowerCase()!==String(driver||'').toLowerCase()){return _aa;}
return $3;}
function friendlyQuotaWindowLabel(kind,_eb,_hI){var _bm=String(_eb||'').trim();var _hh=_bm;var _c4='';if(_bm.slice(-1)===')'){var _gf=_bm.lastIndexOf(' (');if(_gf>0){
_hh=_bm.slice(0,_gf).trim();_c4=_bm.slice(_gf);}
}
var $g=_hh.toLowerCase();var $0=null;if((!_c4&&_hI===300)||$g==='5h'||$g==='5 hours'||$g==='5 hour'||$g==='5h limit'||$g==='session'||$g==='session limit'){$0='5小时';
}else if($g==='weekly'||$g==='weekly limit'||$g==='week'||$g==='7d'||$g==='7d limit'||$g==='7 days'||$g==='7 day'){$0='本周';
}else if($g==='monthly'||$g==='monthly limit'||$g==='month'||$g==='30d'||$g==='30 days'){$0='本月';}else if($g==='credits'){$0='点数';}else if($g==='total credits'){$0='总点数';
}else if($g==='extra credits'){$0='额外点数';}else if($g==='image generation'){$0='生图额度';}else if($g==='cursor models'){$0='Cursor 模型';}else if($g==='other models'){$0='其他模型';
}else if($g==='on-demand'||$g==='on demand'){$0='按需额度';}
if($0)return $0+_c4;if(_bm)return _bm;if(kind==='session')return'5小时';if(kind==='weekly')return'本周';if(kind==='monthly')return'本月';return'周期额度';}
function formatQuotaResetCountdown(resetsAtMs,_fM){if(!resetsAtMs||resetsAtMs<=0)return'';var _fw=resetsAtMs-(_fM||Date.now());if(_fw<=60000)return'即将重置';
var _di=Math.floor(_fw/60000);if(_di<60)return _di+'分钟后重置';var _fW=Math.floor(_di/60);var _kv=_di%60;if(_fW<24)return _kv===0?(_fW+'小时后重置'):(_fW+'h '+_kv+'m 后重置');
var _kw=Math.floor(_fW/24);var _hi=_fW%24;return _hi===0?(_kw+'天后重置'):(_kw+'天'+_hi+'h后重置');}
function formatQuotaSummaryLine($v,_fM){var _bb=($v&&Array.isArray($v.devices))?$v.devices:[];var _i0=_br($v);var _i1=_ay($v);var _h3=($v&&$v.updatedAtMs)||0;var rel;if(!_h3){
rel='待刷新';}else{var _fw=Math.max(0,(_fM||Date.now())-_h3);if(_fw<60000)rel='刚刚更新';else if(_fw<3600000)rel=Math.floor(_fw/60000)+'分钟前';else rel=Math.floor(_fw/3600000)+'小时前';}
return'已连 '+_i0+'/'+_bb.length+' 台设备 · '+_i1+' 项实时额度 · '+rel;}
function _cA(entry){var _iv=entry&&Array.isArray(entry.windows)?entry.windows:[];if(_iv.length===0)return-1;var min=101;for(var i=0;i<_iv.length;i++){
if(_iv[i].remainingPercent<min)min=_iv[i].remainingPercent;}
return min>100?-1:min;}
function _fx(entries){return entries.slice().sort(function(a,b){var _jQ=a.windows&&a.windows.length>0?1:0;var _jR=b.windows&&b.windows.length>0?1:0;if(_jQ!==_jR)return _jR-_jQ;
var pa=(a.driver in $t)?$t[a.driver]:99;var pb=(b.driver in $t)?$t[b.driver]:99;if(pa!==pb)return pa-pb;
return String(a.displayName||a.accountHint||a.driver||'').localeCompare(String(b.displayName||b.accountHint||b.driver||''));});}
function mergeQuotasByAgent($v){var _bb=($v&&Array.isArray($v.devices))?$v.devices:[];var _e3=Object.create(null);var _dj=[];for(var d=0;d<_bb.length;d++){var dev=_bb[d];
var _bX=(dev&&Array.isArray(dev.entries))?dev.entries:[];for(var e=0;e<_bX.length;e++){var entry=_bX[e];if(!entry||!Array.isArray(entry.windows)||entry.windows.length===0)continue;
var _eU='';if(String(entry.accountHint||'').trim()){_eU=String(entry.accountHint).trim().toLowerCase();}else if(String(entry.displayName||'').trim()){
_eU=String(entry.displayName).trim().toLowerCase();}else if(entry.sourceKind==='quota_account'){var _i2=String(entry.key||'').toLowerCase();_eU=String(entry.plan||'').trim()
?(String(entry.plan).trim().toLowerCase()+'::'+_i2)
:_i2;}else{_eU=String(entry.sourceLabel||'').trim().toLowerCase();}
var mergeKey=String(entry.driver||'')+'::'+_eU+'::'+String(entry.sourceLabel||'').trim().toLowerCase();if(!_e3[mergeKey]){_e3[mergeKey]=[];_dj.push(mergeKey);}
_e3[mergeKey].push({deviceLabel:dev.label||dev.environmentId,entry:entry});}
}
var $W=[];for(var k=0;k<_dj.length;k++){var list=_e3[_dj[k]];var _fy=list[0];var _hj=Object.create(null);var _gz=[];for(var i=0;i<list.length;i++){
if((list[i].entry.checkedAtMs||0)>=(_fy.entry.checkedAtMs||0))_fy=list[i];if(list[i].deviceLabel&&!_hj[list[i].deviceLabel]){_hj[list[i].deviceLabel]=true;
_gz.push(list[i].deviceLabel);}
}
var rep=_fy.entry;$W.push({mergeKey:_dj[k],driver:rep.driver,title:friendlyQuotaDriverName(rep.driver,rep.displayName),accountHint:rep.accountHint,plan:rep.plan,
sourceLabel:rep.sourceLabel,deviceLabels:_gz,windows:rep.windows.slice(),minRemainingPercent:_cA(rep)
});}
$W.sort(function(a,b){var pa=(a.driver in $t)?$t[a.driver]:99;var pb=(b.driver in $t)?$t[b.driver]:99;if(pa!==pb)return pa-pb;
if(a.minRemainingPercent!==b.minRemainingPercent)return a.minRemainingPercent-b.minRemainingPercent;return String(a.title||'').localeCompare(String(b.title||''));});return $W;}
var _bs={w:34,h:94};var _bt={w:112,h:30};async function $L(_gF){try{if(typeof GM!=='undefined'&&GM&&typeof GM.setFullscreen==='function'){var cur=false;
if(typeof GM.getFullscreenStatus==='function')cur=Boolean(await GM.getFullscreenStatus());else if(st.fullscreenStatus!==null)cur=st.fullscreenStatus;var next=!cur;
await GM.setFullscreen(next);st.fullscreenStatus=next;var msg=next?'已进入 Focus 全屏（长按胶囊或 ⌥F 退出）':'已退出 Focus 全屏';st.ui.statusNotice=msg;
if(_gF&&!st.ui.drawerOpen)_co(msg,next?'blue':'green');$a();return next;}
st.ui.statusNotice='当前浏览器未暴露 GM.setFullscreen（仅 iPad Focus 浏览器支持）';if(_gF&&!st.ui.drawerOpen)_co(st.ui.statusNotice,'amber');$a();return null;}catch(e){
st.ui.statusNotice='切换全屏失败：'+String((e&&e.message)||e||'unknown');$a();return null;}
}
function $4(){return Boolean(doc.documentElement&&doc.documentElement.classList&&doc.documentElement.classList.contains('dark'));}
function _5(edge){return(edge==='left'||edge==='right'||edge==='top'||edge==='bottom')?edge:'bottom';}
function _6(){var vw=($d.visualViewport&&$d.visualViewport.width)||$d.innerWidth||1024;var vh=($d.visualViewport&&$d.visualViewport.height)||$d.innerHeight||768;
return{vw:Math.max(240,vw),vh:Math.max(240,vh)};}
function _bc(_aY){var $p=st.ui.fabWrap;if($p&&typeof $p.getBoundingClientRect==='function'){try{var $B=$p.getBoundingClientRect();if($B&&$B.width>0&&$B.height>0){
var _gN=_aY?($B.height>=$B.width):($B.width>=$B.height);if(_gN)return{w:$B.width,h:$B.height};}
}catch(_){}
}
return _aY?_bs:_bt;}
function _bG(edge,fraction,_iA,_iB,vw,vh){var e=_5(edge);var _aY=(e==='left'||e==='right');
var f=(typeof fraction==='number'&&Number.isFinite(fraction))?Math.min(1,Math.max(0,fraction)):0.92;if(_aY){var _gg=6;var _cj=16;var _fX=Math.max(_cj,vh-_iB-118);
var x=e==='left'?_gg:Math.max(_gg,vw-_iA-_gg);var y=_cj+f*(_fX-_cj);return{edge:e,orient:'v',fraction:f,x:Math.round(x),y:Math.round(y),w:_iA,h:_iB};}
var _h4=10;var _bu=_h4;var _e4=Math.max(_bu,vw-_iA-_h4);var hx=_bu+f*(_e4-_bu);var hy=e==='top'?14:Math.max(16,vh-_iB-118);
return{edge:e,orient:'h',fraction:f,x:Math.round(hx),y:Math.round(hy),w:_iA,h:_iB};}
function _cs(left,top,_la,_lb,vw,vh){var _gO=Math.max(80,vh-_lb-118);var _jS=[['left',Math.max(0,left)],['right',Math.max(0,vw-(left+_la))],['top',Math.max(0,top)],
['bottom',Math.abs(top-_gO)]
];_jS.sort(function(a,b){return a[1]-b[1];});var edge=_jS[0][0];var _aY=(edge==='left'||edge==='right');var _gA=_aY?_bs:_bt;var fraction;if(_aY){var _cj=16;
var _fX=Math.max(_cj,vh-_gA.h-118);fraction=_fX>_cj?((top-_cj)/(_fX-_cj)):0.5;}else{var _bu=10;var _e4=Math.max(_bu,vw-_gA.w-10);fraction=_e4>_bu?((left-_bu)/(_e4-_bu)):0.5;}
return{edge:edge,fraction:Math.min(1,Math.max(0,fraction)),orient:_aY?'v':'h'
};}
function $F(_dH){var $p=st.ui.fabWrap;if(!$p)return null;var edge=_5(st.config.fabDockEdge);var _aY=(edge==='left'||edge==='right');var orient=_aY?'v':'h';
$p.setAttribute('data-t3-orient',orient);$p.setAttribute('class',_dH?'t3f-fab':'t3f-fab drag');var _aZ=_6();var dim=_bc(_aY);
var _hk=_bG(edge,st.config.fabDockFraction,dim.w,dim.h,_aZ.vw,_aZ.vh);$p.style.left=_hk.x+'px';$p.style.top=_hk.y+'px';$p.style.right='auto';$p.style.bottom='auto';
if(!_dH&&typeof requestAnimationFrame==='function'){requestAnimationFrame(function(){if(st.ui.fabWrap)st.ui.fabWrap.setAttribute('class','t3f-fab');});}else{
$p.setAttribute('class','t3f-fab');}
return _hk;}
function snapFabToPoint(left,top){var _aZ=_6();var _h5=_5(st.config.fabDockEdge);var _i3=_bc(_h5==='left'||_h5==='right');var $v=_cs(left,top,_i3.w,_i3.h,_aZ.vw,_aZ.vh);
st.config.fabDockEdge=$v.edge;st.config.fabDockFraction=$v.fraction;_m(st.config);return $F(true);}
function _a0(val){var n=Number(val||0)||0;if(n<=0)return'0';return n>99?'99+':String(Math.floor(n));}
function _ef(){if(st.ui.fabWrap||!doc.body)return;$7();var $p=mk('div','t3f-fab');$p.setAttribute('data-t3-focus-ui','true');var _bY=mk('button','t3f-cap','',$p);_bY.type='button';
_bY.setAttribute('data-t3-focus-ui','true');_bY.setAttribute('aria-label','T3 Code iPad 控制台（长按切全屏）');function _dy(dotColor){var item=mk('span','t3f-cap-item dim','',_bY);
var dot=mk('span','t3f-cap-dot','',item);dot.style.background=dotColor;var num=mk('span','t3f-cap-num','0',item);return{item:item,num:num};}
var _hl=_dy('#FBBF24');mk('span','t3f-cap-sep','',_bY);var _h6=_dy('#60A5FA');mk('span','t3f-cap-sep','',_bY);var _hm=_dy('#34D399');doc.body.appendChild($p);st.ui.fabWrap=$p;
st.ui.capsuleBtn=_bY;st.ui.attnEl=_hl.item;st.ui.attnNumEl=_hl.num;st.ui.runEl=_h6.item;st.ui.runNumEl=_h6.num;st.ui.compEl=_hm.item;st.ui.compNumEl=_hm.num;var startX=0;
var startY=0;var _eV=0;var _fz=0;var _gR=112;var _gS=30;var _a1=false;var _al=false;var _a2=null;var _a=null;function _dk(){if(_a2){clearTimeout(_a2);_a2=null;}
}
$p.addEventListener('pointerdown',function(e){_a=e.pointerId!==undefined?e.pointerId:1;startX=e.clientX||0;startY=e.clientY||0;var _aZ=_6();
var _i4=$p.getAttribute('data-t3-orient')==='v';var _i5=_bc(_i4);_gR=_i5.w;_gS=_i5.h;var _gh=parseFloat($p.style.left);var _hn=parseFloat($p.style.top);
if(!Number.isFinite(_gh)||!Number.isFinite(_hn)){var _ho=_bG(st.config.fabDockEdge,st.config.fabDockFraction,_gR,_gS,_aZ.vw,_aZ.vh);_gh=_ho.x;_hn=_ho.y;}
_eV=_gh;_fz=_hn;_a1=false;_al=false;_dk();_a2=setTimeout(function(){_a2=null;if(_a1||_a===null)return;_al=true;
var $B=(typeof $p.getBoundingClientRect==='function')?$p.getBoundingClientRect():null;var rx=($B&&$B.width>0)?($B.left+$B.width/2):(_eV+_gR/2);
var ry=($B&&$B.height>0)?($B.top+$B.height/2):(_fz+_gS/2);_bO(rx,ry);try{if(navigator.vibrate)navigator.vibrate(18);}catch(_){}
$L(true);},_hL);try{$p.setPointerCapture(e.pointerId);}catch(_){}
});$p.addEventListener('pointermove',function(e){var pid=e.pointerId!==undefined?e.pointerId:1;if(_a!==pid)return;var dx=(e.clientX||0)-startX;var dy=(e.clientY||0)-startY;
if(Math.hypot(dx,dy)>8){_dk();_a1=true;}
if(_a1){var _aZ=_6();var _jB=Math.min(Math.max(4,_aZ.vw-_gR-4),Math.max(4,_eV+dx));var _j$=Math.min(Math.max(4,_aZ.vh-_gS-4),Math.max(4,_fz+dy));
$p.setAttribute('class','t3f-fab drag');$p.style.left=Math.round(_jB)+'px';$p.style.top=Math.round(_j$)+'px';}
});function _ka(e){_dk();var pid=e.pointerId!==undefined?e.pointerId:1;if(_a!==null&&_a!==pid)return;_a=null;$p.setAttribute('class','t3f-fab');if(_al){_al=false;_a1=false;return;}
if(_a1){_a1=false;var _hp=parseFloat($p.style.left);var _h7=parseFloat($p.style.top);if(Number.isFinite(_hp)&&Number.isFinite(_h7)){snapFabToPoint(_hp,_h7);}else{$F(true);}
}else{_ek();}
}
$p.addEventListener('pointerup',_ka);$p.addEventListener('pointercancel',function(){_dk();_a=null;_a1=false;_al=false;$F(true);});$F(false);_aI();}
function _aI(){if(!st.ui.attnNumEl||!st.ui.runNumEl||!st.ui.compNumEl)return;var r=st.radar;var bg=st.bgSync;var _kx=st.config.threadRadar?r.attentionCount:0;
var run=Math.max(st.config.bgThreadSync?bg.syncedCount:0,st.config.threadRadar?r.runningCount:0);var _ky=st.config.threadRadar?r.completedCount:0;
st.ui.attnNumEl.textContent=_a0(_kx);st.ui.runNumEl.textContent=_a0(run);st.ui.compNumEl.textContent=_a0(_ky);
if(st.ui.attnEl)st.ui.attnEl.setAttribute('class','t3f-cap-item'+(_kx>0?'':' dim'));if(st.ui.runEl)st.ui.runEl.setAttribute('class','t3f-cap-item'+(run>0?'':' dim'));
if(st.ui.compEl)st.ui.compEl.setAttribute('class','t3f-cap-item'+(_ky>0?'':' dim'));}
function _aE(){st.ui.drawerOpen=false;st.ui.statusNotice='';if(st.ui.drawerUnlockTimer){clearTimeout(st.ui.drawerUnlockTimer);st.ui.drawerUnlockTimer=null;}
st.ui.drawerInteracting=false;st.ui.drawerScrollLockUntil=0;st.ui.pendingDrawerRender=false;st.ui.lastRenderKey='';st.ui.lastRenderedTab='';st.ui.lastRenderedFilter='';
st.ui.listEl=null;if(st.ui.backdropEl&&st.ui.backdropEl.parentNode)st.ui.backdropEl.parentNode.removeChild(st.ui.backdropEl);st.ui.backdropEl=null;st.ui.drawerEl=null;}
function _H(){if(st.ui.drawerUnlockTimer)clearTimeout(st.ui.drawerUnlockTimer);var _kz=Math.max(80,st.ui.drawerScrollLockUntil-Date.now()+25);
st.ui.drawerUnlockTimer=setTimeout(function(){st.ui.drawerUnlockTimer=null;if(!st.ui.drawerOpen)return;if(st.ui.drawerInteracting||Date.now()<st.ui.drawerScrollLockUntil){_H();
return;}
if(st.ui.pendingDrawerRender){st.ui.pendingDrawerRender=false;$e(false);}
},_kz);}
function _dz(){var _kb=$4()?'1':'0';var _bw=[st.ui.activeTab,_kb,st.ui.statusNotice,String(st.fullscreenStatus),String(Boolean(st.config.keyboardShortcuts))
];if(st.ui.activeTab==='radar'){_bw.push(String(Boolean(st.config.threadRadar)));_bw.push(st.ui.radarFilter);
_bw.push(st.radar.attentionCount,st.radar.runningCount,st.radar.completedCount,st.radar.totalCount);var _kA=[];var list=st.radar.threads||[];for(var i=0;i<list.length&&i<60;i++){
_kA.push(list[i].id+':'+list[i].bucket+':'+list[i].reason+':'+list[i].title+':'+(list[i].projectName||''));}
_bw.push(_kA.join('|'));return _bw.join('#');}
if(st.ui.activeTab==='quota'){var _bj=st.quota.snapshot||{updatedAtMs:0,debugInfo:'',devices:[]};var _e5=Array.isArray(_bj.devices)?_bj.devices:[];var _kB=[];
for(var d=0;d<_e5.length;d++){var dev=_e5[d];var _kC=[];var _bX=Array.isArray(dev.entries)?dev.entries:[];for(var e=0;e<_bX.length;e++){var _kD=[];
var ws=Array.isArray(_bX[e].windows)?_bX[e].windows:[];for(var w=0;w<ws.length;w++)_kD.push(ws[w].remainingPercent+'@'+ws[w].resetsAtMs);
_kC.push(_bX[e].key+':'+_bX[e].unavailableReason+':'+_kD.join(','));}
_kB.push(dev.environmentId+'='+(dev.connected?'1':'0')+'/'+_kC.join(';'));}
_bw.push(String(Boolean(st.config.quotaGroupByDevice)));_bw.push(String(Boolean(st.quota.refreshing)));_bw.push(_bj.debugInfo||'');_bw.push(_kB.join('|'));return _bw.join('#');}
_bw.push(JSON.stringify(st.config),String(Boolean(st.ui.phraseEditorOpen)),String(Boolean(st.ui.backupOpen)),st.imgPreload.loadedUrls.size,st.imgPreload.blobUrls.size,
st.conn.openSockets.size,st.conn.phase,(st.conn.summary&&st.conn.summary.phase)||'',String(Boolean(st.conn.overlayVisible)),String(Boolean(st.wakeLock.active)),
st.wakeLock.lastError||'',st.bgSync.syncedCount,st.radar.runningCount,st.imeGuard.totalWipes,String(Boolean(st.radar.attached)),String(Boolean(st.quota.attached))
);return _bw.join('#');}
function $e(_fZ){var $S=st.ui.drawerEl;if(!$S)return;$7();var _h8=_dz();if(!_fZ){if(_h8===st.ui.lastRenderKey)return;
if(st.ui.drawerInteracting||Date.now()<st.ui.drawerScrollLockUntil){st.ui.pendingDrawerRender=true;_H();return;}
}
var _hq=st.ui.lastRenderedTab===st.ui.activeTab&&st.ui.lastRenderedFilter===st.ui.radarFilter;var _fA=_hq?($S.scrollTop||0):0;
var _dX=(_hq&&st.ui.listEl)?(st.ui.listEl.scrollTop||0):0;st.ui.lastRenderKey=_h8;st.ui.lastRenderedTab=st.ui.activeTab;st.ui.lastRenderedFilter=st.ui.radarFilter;
st.ui.pendingDrawerRender=false;st.ui.listEl=null;var _dv=$4();_n(st.ui.backdropEl,_dv);_n($S,_dv);$S.innerHTML='';var container=mk('div','t3f-dr-in','',$S);
var _i6=mk('div','t3f-hd','',container);var _gB=mk('div','t3f-hd-l','',_i6);mk('div','t3f-ht','T3 Code',_gB);mk('span','t3f-tag','iPad v2.2.7',_gB);
var _eg=mk('button','t3f-cls','',_i6);_eg.type='button';_eg.setAttribute('aria-label','关闭');
_eg.innerHTML='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
_eg.addEventListener('click',_aE);var _dA=st.radar.attentionCount+st.radar.runningCount+st.radar.completedCount;var _dY=_ay(st.quota.snapshot);
var _jC=mk('div','t3f-tabs','',container);[['radar',_dA>0?('会话雷达 ('+_dA+')'):'会话雷达'],['quota',_dY>0?('设备额度 ('+_dY+')'):'设备额度'],['settings','功能设置']
].forEach(function(pair){var tb=mk('button','t3f-tab'+(st.ui.activeTab===pair[0]?' on':''),pair[1],_jC);tb.type='button';tb.addEventListener('click',function(){
st.ui.activeTab=pair[0];if(pair[0]==='quota')_x(false);$e(true);});});if(st.ui.statusNotice)mk('div','t3f-note',st.ui.statusNotice,container);function $9(label,_id,_kd,onClick){
var b=mk('button','t3f-fbtn'+(_kd?' pri':''));b.type='button';if(_id)mk('span','t3f-icw','',b).innerHTML=_id;mk('span','',label,b);b.addEventListener('click',onClick);return b;}
var _gi=(st.fullscreenStatus===true)?'退出全屏':((st.fullscreenStatus===false)?'Focus 全屏':'切换全屏');
var _hr='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
var _dB='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>';
if(st.ui.activeTab==='radar'){var _i7=mk('div','t3f-fgrid','',container);[['active','活跃 '+_dA],['attention','待处理 '+st.radar.attentionCount],
['running','运行中 '+st.radar.runningCount],['completed','完成 '+st.radar.completedCount],['all','全部 '+st.radar.totalCount]
].forEach(function(pair){var fb=mk('button','t3f-fpill'+(st.ui.radarFilter===pair[0]?' on':''),pair[1],_i7);fb.type='button';fb.addEventListener('click',function(){
st.ui.radarFilter=pair[0];$e(true);});});var _eh=mk('div','t3f-list','',container);st.ui.listEl=_eh;var _aw=st.radar.threads.filter(function(item){var f=st.ui.radarFilter;
if(f==='active')return item.bucket==='attention'||item.bucket==='running'||item.bucket==='completed';if(f==='all')return true;return item.bucket===f;});if(!st.config.threadRadar){
mk('div','t3f-empty','会话雷达已关闭，请在「功能设置」中开启。',_eh);}else if(_aw.length===0){mk('div','t3f-empty',st.radar.totalCount>0?'当前筛选暂无会话，可切到「全部」查看。':'暂未检测到会话数据（请确认页面已完成加载）。',_eh);}else{
for(var ti=0;ti<_aw.length;ti++){(function(item,_f0,_ke){var _eW=mk('button','t3f-rbtn'+(_ke?' div':''),'',_eh);_eW.type='button';
var _eX=item.bucket==='running'&&item.reason==='waiting';var dotColor=item.bucket==='attention'
?(item.reason==='failed'?'#EF4444':'#F59E0B')
:(_eX?'#8B5CF6':(item.bucket==='running'?'#3B82F6':(item.bucket==='completed'?'#22C55E':'#94A3B8')));mk('span','t3f-dot','',_eW).style.background=dotColor;
var _h9=mk('div','t3f-col','',_eW);var _i8=item.bucket==='idle'?'空闲':_dd(item.reason==='failed'?'failed':item.bucket,item.reason);var _jD=item.bucket==='attention'
?(item.reason==='failed'?'err':'warn')
:(_eX?'wait':(item.bucket==='running'?'run':(item.bucket==='completed'?'ok':'idle')));var _dN=_cv(item.projectName);var _h_=mk('div','t3f-rhead','',_h9);
mk('div','t3f-rproj',_dN?String(item.projectName).trim():item.title,_h_);mk('span','t3f-rstat '+_jD,_i8,_h_);mk('div','t3f-rsub',_dN?item.title:'无项目',_h9);
if(_f0<5&&st.config.keyboardShortcuts)mk('span','t3f-hk','⌥'+(_f0+1),_eW);_eW.addEventListener('click',function(){_aE();_a4(item.environmentId||'',item.id);});
})(_aw[ti],st.radar.threads.indexOf(_aw[ti]),ti>0);}
}
var _fB=mk('div','t3f-acts','',container);_fB.appendChild($9(_gi,_hr,true,function(){$L(true);}));_fB.appendChild($9('测试提醒','',false,function(){api.testRadarAlert();
st.ui.statusNotice='已发出测试顶部提醒与状态检测';$e(true);}));_fB.appendChild($9('刷新',_dB,false,function(){$H();$x();}));}else if(st.ui.activeTab==='quota'){
var _bj=st.quota.snapshot||{updatedAtMs:0,debugInfo:'',devices:[]};var _kE=Date.now();var _kF=mk('div','t3f-qtop','',container);
mk('div','t3f-qsum',formatQuotaSummaryLine(_bj,_kE),_kF);var _jT=mk('div','t3f-qctrl','',_kF);var _k9=mk('div','t3f-qseg','',_jT);
[[true,'按设备'],[false,'按 Agent']].forEach(function(pair){var sb=mk('button','t3f-segb'+(st.config.quotaGroupByDevice===pair[0]?' on':''),pair[1],_k9);sb.type='button';
sb.addEventListener('click',function(){st.config.quotaGroupByDevice=pair[0];_m(st.config);$e(true);});});var _h$=mk('button','t3f-eb',st.quota.refreshing?'刷新中...':'刷新',_jT);
_h$.type='button';_h$.addEventListener('click',function(){_x(true);});function _fY(_V,pct){var cls=pct>50?'ok':(pct>=20?'warn':'bad');mk('span','t3f-qpill '+cls,'剩余 '+pct+'%',_V);}
function _bQ(_V,title,_gG,_jg,windows,_e7,_kf){var blk=mk('div','t3f-qblk'+(_kf?' first':''),'',_V);var row=mk('div','t3f-qrow','',blk);var left=mk('div','t3f-col','',row);
mk('div','t3f-tt',title,left);if(_gG.length>0)mk('div','t3f-st',_gG.join(' · '),left);if(_jg>=0)_fY(row,_jg);if(_e7&&_e7.length>0){var _kc=mk('div','t3f-qchips','',blk);
for(var ci=0;ci<_e7.length;ci++){mk('span','t3f-qchip',_e7[ci],_kc);}
}
for(var wi=0;wi<windows.length;wi++){var win=windows[wi];var _kG=mk('div','t3f-qwin','',blk);var _ia=mk('div','t3f-qwl','',_kG);
mk('span','',friendlyQuotaWindowLabel(win.kind,win.label,win.windowDurationMins),_ia);var cd=formatQuotaResetCountdown(win.resetsAtMs,_kE);
mk('span','',win.remainingPercent+'%'+(cd?(' · '+cd):''),_ia);var trk=mk('div','t3f-qtrk','',_kG);var bar=mk('div','t3f-qbar','',trk);
bar.style.width=Math.max(0,Math.min(100,win.remainingPercent))+'%';bar.style.background=win.remainingPercent>50?'#22C55E':(win.remainingPercent>=20?'#F59E0B':'#EF4444');}
}
function _bH(_V,_eY){var _fh=friendlyQuotaDriverName(_eY.driver,_eY.displayName);var msg=_eY.unavailableReason==='needs_usage_access'
?(_fh+'：需在电脑端 T3 Code 授权读取用量权限（Usage Access）')
:(_fh+'：读取失败'+(_eY.unavailableMessage?('（'+_eY.unavailableMessage+'）'):''));mk('div','t3f-qwarn',msg,_V);}
var _e5=Array.isArray(_bj.devices)?_bj.devices:[];if(_e5.length===0){var _gC=mk('div','t3f-card','',container);
mk('div','t3f-empty','暂未读取到设备额度，请确认已在桌面端 T3 Code 登录或配置 HTTP 额度源。',_gC);if(_bj.debugInfo)mk('div','t3f-qmuted','诊断：'+_bj.debugInfo,_gC);}else if(st.config.quotaGroupByDevice){
for(var di=0;di<_e5.length;di++){var dev=_e5[di];var _e6=mk('div','t3f-card','',container);var _iw=mk('div','t3f-qhd','',_e6);var _k_=mk('span','t3f-dot','',_iw);
_k_.style.background=dev.connected?'#22C55E':'#94A3B8';var _k$=mk('div','t3f-col','',_iw);mk('div','t3f-tt',dev.label||dev.environmentId,_k$);
mk('span','t3f-tag',dev.connected?'在线':'离线',_iw);var _ib=_fx(Array.isArray(dev.entries)?dev.entries:[]);var _ei=[];var _a7=[];var _J=[];for(var ei=0;ei<_ib.length;ei++){
var ent=_ib[ei];if(ent.windows&&ent.windows.length>0)_ei.push(ent);else if(ent.unavailableReason==='source_error'||ent.unavailableReason==='needs_usage_access')_a7.push(ent);
else _J.push(ent);}
if(_ei.length===0){for(var ni=0;ni<_a7.length;ni++)_bH(_e6,_a7[ni]);if(_a7.length===0||_J.length>0){var _dZ;if(!dev.connected&&!dev.configLoaded)_dZ='设备当前未连接，暂无可展示的额度数据';
else if(!dev.configLoaded)_dZ='正在等待该设备同步 Agent 配置…';else if(_J.length>0){var _hs=[];for(var mi=0;mi<_J.length;mi++){
var fn=friendlyQuotaDriverName(_J[mi].driver,_J[mi].displayName);if(_hs.indexOf(fn)===-1)_hs.push(fn);}
_dZ='已启用 '+_hs.join(' · ')+'（暂未上报订阅剩余额度）';}else{_dZ='该设备暂未配置或上报 Agent 额度';}
mk('div','t3f-qmuted',_dZ,_e6);}
}else{for(var li=0;li<_ei.length;li++){var le=_ei[li];var _kH=friendlyQuotaDriverName(le.driver,le.displayName);var _gT=[];if(le.sourceLabel)_gT.push(le.sourceLabel);
if(le.plan)_gT.push(le.plan);if(le.accountHint)_gT.push(le.accountHint);_bQ(_e6,_kH,_gT,_cA(le),le.windows,[],false);}
for(var ni2=0;ni2<_a7.length;ni2++)_bH(_e6,_a7[ni2]);if(_J.length>0){var _gj=[];for(var mi2=0;mi2<_J.length;mi2++){
var fn2=friendlyQuotaDriverName(_J[mi2].driver,_J[mi2].displayName);if(_gj.indexOf(fn2)===-1)_gj.push(fn2);}
mk('div','t3f-qmuted','无订阅额度上报：'+_gj.join(' · '),_e6);}
}
}
}else{var _ej=mergeQuotasByAgent(_bj);if(_ej.length===0){var _i9=mk('div','t3f-card','',container);mk('div','t3f-empty','当前所有在线设备均未上报实时剩余额度。',_i9);
if(_bj.debugInfo)mk('div','t3f-qmuted','诊断：'+_bj.debugInfo,_i9);}else{var _kV=mk('div','t3f-card','',container);for(var ai=0;ai<_ej.length;ai++){var mg=_ej[ai];var _gU=[];
if(mg.sourceLabel)_gU.push(mg.sourceLabel);if(mg.plan)_gU.push(mg.plan);if(mg.accountHint)_gU.push(mg.accountHint);
_bQ(_kV,mg.title,_gU,mg.minRemainingPercent,mg.windows,mg.deviceLabels,ai===0);}
}
}
var _ht=mk('div','t3f-acts','',container);_ht.appendChild($9(_gi,_hr,true,function(){$L(true);}));_ht.appendChild($9(st.quota.refreshing?'刷新中...':'刷新额度',_dB,false,function(){
_x(true);}));}else{var _jE=mk('div','t3f-chips','',container);function _l(text,cls,dotColor){var _f_=mk('span','t3f-chip'+(cls?(' '+cls):''),'',_jE);
mk('span','t3f-cdot','',_f_).style.background=dotColor;mk('span','',text,_f_);}
var _em=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(!st.config.bgThreadSync&&!st.config.threadRadar)_l('后台同步已关','','#94A3B8');
else if(_em>0)_l('同步 · '+_em+' 运行','b','#3B82F6');else if(st.bgSync.mounted||st.radar.attached)_l('雷达/同步就绪','g','#22C55E');else _l('等待挂载','a','#F59E0B');
if(!st.wakeLock.supported)_l('不支持亮屏锁','','#94A3B8');else if(st.config.wakeLockMode==='off')_l('亮屏锁关','','#94A3B8');else if(st.wakeLock.active)_l('亮屏生效','g','#22C55E');
else _l('亮屏待机','','#94A3B8');_l('图片 '+st.imgPreload.loadedUrls.size+' (缓存 '+st.imgPreload.blobUrls.size+')','','#94A3B8');
var _bI=(st.conn.summary&&st.conn.summary.phase)||st.conn.phase;if(st.conn.openSockets.size>0&&_bI==='connected')_l('WS 就绪 ('+st.conn.openSockets.size+')','g','#22C55E');
else if(_bI==='backoff'||_bI==='offline'||_bI==='blocked'||_bI==='error')_l('连接受阻 ('+_bI+')','a','#EF4444');
else if(_bI==='reconnecting'||_bI==='connecting'||_bI==='syncing')_l('重连/同步中','a','#F59E0B');
else if(st.conn.openSockets.size>0)_l('WS 就绪 ('+st.conn.openSockets.size+')','g','#22C55E');else _l('WS 待连接','','#94A3B8');
if(st.imeGuard.totalWipes>0)_l('防回显 ×'+st.imeGuard.totalWipes,'g','#22C55E');function tog(_ft,title,_d9,_bn,key,div,fn,_hJ,_ie){var row=mk('div','t3f-row'+(div?' div':''),'',_ft);
var left=mk('div','t3f-col','',row);mk('div','t3f-rt',title,left);mk('div','t3f-rd',_d9,left);if(_hJ&&_ie){var eb=mk('button','t3f-eb',_hJ,row);eb.type='button';
eb.addEventListener('click',_ie);}
var sw=mk('button','t3f-sw'+(_bn?' on':''),'',row);sw.type='button';sw.setAttribute('role','switch');sw.setAttribute('aria-checked',_bn?'true':'false');
sw.setAttribute('aria-label',title);mk('span','t3f-thm','',sw);sw.addEventListener('click',function(){if(key){st.config[key]=!_bn;_m(st.config);}
if(fn)fn(!_bn);});}
mk('div','t3f-gh','后台与提醒',container);var _jU=mk('div','t3f-card','',container);[['切会话后台持续加载','切换对话时继续拉取运行结果',st.config.bgThreadSync,'bgThreadSync',_aQ,'',null],
['唤醒极速重连与假死断开','切回前台/切网时自动跳过退避并清理假死连接',st.config.fastReconnect,'fastReconnect',function(n){if(n)$R('settings');else $a();},'立即重连',function(){$R('manual');
st.ui.statusNotice='已触发极速重连与假死检测';$e(true);}],['全局断连遮罩与诊断','断连/重连/同步时全屏展示具体原因与重试入口',st.config.connectionOverlay,'connectionOverlay',_e,'',null],
['多会话雷达与顶部提醒','后台待审批/完成/出错时顶部横幅提示',st.config.threadRadar&&st.config.radarAlerts,'',function(n){st.config.threadRadar=n;st.config.radarAlerts=n;_m(st.config);_a9();},'',null],
['提醒提示音','状态变化弹出横幅时轻响提示',st.config.radarSound,'radarSound',$a,'',null]
].forEach(function(sp,idx){tog(_jU,sp[0],sp[1],sp[2],sp[3],idx>0,sp[4],sp[5],sp[6]);});var _ic=mk('div','t3f-row div','',_jU);var _hu=mk('div','t3f-col','',_ic);
mk('div','t3f-rt','亮屏防休眠',_hu);mk('div','t3f-rd',st.wakeLock.lastError?('受限: '+st.wakeLock.lastError):'运行自动亮屏，空闲30秒释放',_hu);var _i_=mk('div','t3f-seg','',_ic);
[['auto','自动'],['always','常亮'],['off','关闭']].forEach(function(pair){var mb=mk('button','t3f-segb'+(st.config.wakeLockMode===pair[0]?' on':''),pair[1],_i_);mb.type='button';
mb.addEventListener('click',function(){st.config.wakeLockMode=pair[0];_m(st.config);$o();$a();});});mk('div','t3f-gh','触控与阅读',container);var _jV=mk('div','t3f-card','',container);
var _c5=mk('div','t3f-c2','',_jV);[['长按触发右键','侧栏长按 0.46s 菜单','longPressContextMenu',_$],['快捷短语栏','输入栏上方常用胶囊','quickPhrasesEnabled',function(){$z();$a();}],
['图片手势灯箱','双击/双指缩放与下滑关闭','imageLightbox',$a],['聊天图片预加载','后台预解析与缓存图片','imagePreload',_M],['回到底部按钮','上翻历史显示 ↓ 回底','scrollToBottomBtn',function(){$N();$a();}],
['长代码自动折叠','超过 18 行代码点击展开','codeBlockFold',function(){$N();$a();}],['外接键盘快捷键','⌥F全屏 ⌥M面板 ⌥1~5 ⌥↓','keyboardShortcuts',$a],
['Litong 浅色主题','侧栏按状态分色显示卡片','litongTheme',function(){_aN();$a();}],['语音输入防回显','修复微信语音输入法回车发送后文字重复回填','imeEchoGuard',_O,'full']
].forEach(function(sp,idx){tog(_c5,sp[0],sp[1],st.config[sp[2]],sp[2],idx>=2,sp[3],idx===1?(st.ui.phraseEditorOpen?'收起':'管理'):'',idx===1?function(){
st.ui.phraseEditorOpen=!st.ui.phraseEditorOpen;$e(true);}:null);if(sp[4]&&_c5.lastChild)_c5.lastChild.setAttribute('class',_c5.lastChild.getAttribute('class')+' '+sp[4]);
else if(idx%2===1&&_c5.lastChild)_c5.lastChild.setAttribute('class',_c5.lastChild.getAttribute('class')+' odd');});if(st.ui.phraseEditorOpen){var pe=mk('div','t3f-pe','',_jV);
var _e7=mk('div','t3f-pwrap','',pe);(st.config.quickPhrases||[]).forEach(function(_kW,_lc){var pc=mk('span','t3f-pchip','',_e7);mk('span','',_kW,pc);
var del=mk('button','t3f-pdel','×',pc);del.type='button';_C(del,'click',function(){st.config.quickPhrases.splice(_lc,1);_m(st.config);$z();$e(true);});});
var _hv=mk('div','t3f-prow','',pe);var inp=mk('input','t3f-inp','',_hv);inp.type='text';inp.placeholder='新增常用指令...';var _i$=mk('button','t3f-ibtn pri','添加',_hv);_i$.type='button';
_C(_i$,'click',function(){var val=String(inp.value||'').trim().slice(0,80);if(!val)return;if(st.config.quickPhrases.indexOf(val)===-1)st.config.quickPhrases.push(val);
_m(st.config);$z();$e(true);});var _ja=mk('button','t3f-ibtn','默认',_hv);_ja.type='button';_C(_ja,'click',function(){st.config.quickPhrases=_aK.slice();_m(st.config);$z();$e(true);
});}
if(st.ui.backupOpen){var _kI=mk('div','t3f-bbox','',container);var bTa=mk('textarea','t3f-ta','',_kI);bTa.value=api.exportConfig();var _kJ=mk('div','t3f-brow','',_kI);
_kJ.appendChild($9('复制 JSON','',false,function(){try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(bTa.value);}catch(_){}
st.ui.statusNotice='配置 JSON 已尝试复制到剪贴板（也可全选文本框复制）';$e(true);}));_kJ.appendChild($9('应用导入','',true,function(){
st.ui.statusNotice=api.importConfig(bTa.value)?'配置已导入并立即生效':'JSON 格式无效，未修改配置';$e(true);}));}
var _fC=mk('div','t3f-acts','',container);_fC.appendChild($9(_gi,_hr,true,function(){$L(true);}));_fC.appendChild($9('重新检测',_dB,false,function(){
st.ui.statusNotice='已刷新运行状态、设备额度与预加载队列';$H();$x();}));_fC.appendChild($9('备份/恢复','',false,function(){st.ui.backupOpen=!st.ui.backupOpen;$e(true);}));}
mk('div','t3f-hint','提示：拖拽悬浮胶囊贴左右边变竖排、贴上下边变横排 · 长按直接切换全屏 · 侧栏长按打开右键菜单',container);$S.appendChild(container);$S.scrollTop=_fA;if(st.ui.listEl&&_dX>0)st.ui.listEl.scrollTop=_dX;}
function _ek(){if(st.ui.drawerOpen||!doc.body)return;$7();st.ui.drawerOpen=true;st.ui.lastRenderKey='';st.ui.lastRenderedTab='';st.ui.lastRenderedFilter='';
st.ui.pendingDrawerRender=false;st.ui.drawerInteracting=false;st.ui.drawerScrollLockUntil=0;var _dv=$4();var _az=mk('div','t3f-bk');_az.setAttribute('data-t3-focus-ui','true');
_n(_az,_dv);_az.style.cssText='z-index:2147483645';_az.addEventListener('click',function(e){if(e.target===_az)_aE();});var $S=mk('div','t3f-dr','',_az);
$S.setAttribute('data-t3-focus-ui','true');_n($S,_dv);function _dl(){st.ui.drawerInteracting=true;st.ui.drawerScrollLockUntil=Date.now()+1200;}
function _ct(){st.ui.drawerScrollLockUntil=Date.now()+750;_H();}
function _bJ(){st.ui.drawerInteracting=false;st.ui.drawerScrollLockUntil=Date.now()+700;_H();}
$S.addEventListener('touchstart',_dl,{capture:true,passive:true});$S.addEventListener('pointerdown',_dl,{capture:true,passive:true});
$S.addEventListener('touchmove',_ct,{capture:true,passive:true});$S.addEventListener('scroll',_ct,{capture:true,passive:true});
$S.addEventListener('wheel',_ct,{capture:true,passive:true});$S.addEventListener('touchend',_bJ,{capture:true,passive:true});
$S.addEventListener('touchcancel',_bJ,{capture:true,passive:true});$S.addEventListener('pointerup',_bJ,{capture:true,passive:true});
$S.addEventListener('pointercancel',_bJ,{capture:true,passive:true});doc.body.appendChild(_az);st.ui.backdropEl=_az;st.ui.drawerEl=$S;$e(true);var _gD=function(){
_az.style.opacity='1';$S.style.opacity='1';$S.style.transform='scale(1)';};if(typeof requestAnimationFrame==='function')requestAnimationFrame(_gD);else setTimeout(_gD,16);}
function $a(){_aI();if(st.ui.drawerOpen)$e(false);}
function _kK(){_c$();$7();_aN();_ef();_cE();_cV();_be();_cW();_$();_aQ();_a9();_M();$z();$N();_O();_e();$o();setTimeout(function(){$Y().then(function(ok){$b(false);
if(!ok||!st.conn.catalog)_a8();});$x();},600);_C(doc,'visibilitychange',function(){if(doc.visibilityState==='visible'){$H();$x();}else{$h();$o();}
});_C($d,'pageshow',function(){$H();$x();});_C($d,'resize',function(){$F(false);});if($d.visualViewport&&typeof $d.visualViewport.addEventListener==='function'){
$d.visualViewport.addEventListener('resize',function(){$F(false);});}
_C($d,'focus',$o);_C($d,'online',function(){if(st.config.fastReconnect)$R('online');$H();_x(false);});_C(doc,'pointerdown',function(){
if(st.config.wakeLockMode!=='off'&&!st.wakeLock.active)$o();},{passive:true});}
var api={getState:function(){return{config:Object.assign({},st.config,{quickPhrases:(st.config.quickPhrases||[]).slice()}),fab:{dockEdge:_5(st.config.fabDockEdge),
dockFraction:st.config.fabDockFraction,
orientation:(st.ui.fabWrap&&st.ui.fabWrap.getAttribute('data-t3-orient'))||((st.config.fabDockEdge==='left'||st.config.fabDockEdge==='right')?'v':'h')
},bgSync:{mounted:st.bgSync.mounted,syncedCount:st.bgSync.syncedCount,state:st.bgSync.state
},radar:{enabled:st.config.threadRadar,attached:st.radar.attached,source:st.radar.source,attentionCount:st.radar.attentionCount,runningCount:st.radar.runningCount,
completedCount:st.radar.completedCount,totalCount:st.radar.totalCount,alertCount:st.radar.alertCount,threads:st.radar.threads.slice()
},quota:{attached:st.quota.attached,refreshing:st.quota.refreshing,connectedDeviceCount:_br(st.quota.snapshot),totalLiveQuotas:_ay(st.quota.snapshot),
debugInfo:(st.quota.snapshot&&st.quota.snapshot.debugInfo)||'',devices:((st.quota.snapshot&&st.quota.snapshot.devices)||[]).slice()
},longPress:{enabled:st.config.longPressContextMenu,triggerCount:st.longPress.triggerCount,cssApplied:Boolean(doc.getElementById(_bN))
},wakeLock:{supported:st.wakeLock.supported,active:st.wakeLock.active,lastError:st.wakeLock.lastError,lastRecoveredAt:st.wakeLock.lastRecoveredAt
},imagePreload:{loadedCount:st.imgPreload.loadedUrls.size,pendingCount:_e_(),blobCachedCount:st.imgPreload.blobUrls.size
},lightbox:{open:st.lightbox.open,index:st.lightbox.index,scale:st.lightbox.scale
},scrollBtnVisible:st.scroll.visible,codeFoldCssApplied:Boolean(doc.getElementById(_b1)),litongThemeApplied:Boolean(doc.getElementById(_aJ)),fastReconnect:{
enabled:st.config.fastReconnect,connectionOverlay:st.config.connectionOverlay,wrapped:st.conn.wrapped,catalogAttached:Boolean($K()&&st.conn.catalog),
commandAttached:Boolean(st.conn.runAtomCommand),openCount:st.conn.openSockets.size,connectingCount:st.conn.connectingSockets.size,phase:st.conn.phase,
envLabel:(st.conn.summary&&st.conn.summary.envLabel)||'',stage:(st.conn.summary&&st.conn.summary.stage)||'',attempt:(st.conn.summary&&st.conn.summary.attempt)||0,
retryAt:(st.conn.summary&&st.conn.summary.retryAt)||0,errorKind:(st.conn.summary&&st.conn.summary.errorKind)||'',
detail:(st.conn.summary&&st.conn.summary.detail)||st.conn.detail||'',reasons:(st.conn.summary&&Array.isArray(st.conn.summary.reasons))?st.conn.summary.reasons.slice():[],
overlayVisible:Boolean(st.conn.overlayVisible),reconnectCount:st.conn.reconnectCount,zombieCuts:st.conn.zombieCuts
},imeEchoGuard:{enabled:st.config.imeEchoGuard,installed:st.imeGuard.installed,armed:Boolean(st.imeGuard.activeEcho),totalWipes:st.imeGuard.totalWipes
}
};},setConfig:function(_iC){if(_iC&&typeof _iC==='object'){_cM(st.config,_iC);_m(st.config);_aN();_$();_aQ();_a9();_M();$z();$N();_O();_e();$o();$F(false);$a();}
return api.getState();},toggleFullscreen:function(toast){return $L(toast);},recheckNow:function(){$H();$x();},refreshQuota:function(){return _x(true);},
preloadThreadImages:preloadThreadImages,openPanel:_ek,closePanel:_aE,openThread:_a4,insertPhrase:_ca,openLightbox:_cc,closeLightbox:closeLightbox,scrollToBottom:_a_,
forceReconnect:$R,_test:{setConnDeps:function($u){if(!$u||typeof $u!=='object')return;if('catalog'in $u)st.conn.catalog=$u.catalog;
if('runAtomCommand'in $u)st.conn.runAtomCommand=$u.runAtomCommand;if('retryAtom'in $u)st.conn.retryAtom=$u.retryAtom;if('registry'in $u){st.conn.registryOverride=$u.registry||null;
if($u.registry)st.sharedRegistry=$u.registry;}
if(st.conn.catalog&&$K()){_d();$b(true);}
},evaluateConnNow:function(){return $b(true);},setQuotaDeps:function($u){if(!$u||typeof $u!=='object')return;st.quota.testHooksActive=true;
if('registry'in $u&&$u.registry)st.sharedRegistry=$u.registry;if('catalog'in $u)st.quota.catalog=$u.catalog;
if('catalogValueAtom'in $u)st.quota.catalogValueAtom=$u.catalogValueAtom;if('configAtomFactory'in $u)st.quota.configAtomFactory=$u.configAtomFactory;
if('serverConfigsAtom'in $u)st.quota.serverConfigsAtom=$u.serverConfigsAtom;
if('presentationsWithProvidersAtom'in $u)st.quota.presentationsWithProvidersAtom=$u.presentationsWithProvidersAtom;
if('refreshProvidersCmd'in $u)st.quota.refreshProvidersCmd=$u.refreshProvidersCmd;if('runAtomCommand'in $u)st.quota.runAtomCommand=$u.runAtomCommand;
if(st.sharedRegistry)_P(st.sharedRegistry);_h();$C();},setImageDeps:function($u){if(!$u||typeof $u!=='object')return;if('registry'in $u&&$u.registry)st.sharedRegistry=$u.registry;
if('assetsApi'in $u)st.imgPreload.assetsApi=$u.assetsApi;if('sessionStore'in $u)st.imgPreload.sessionStore=$u.sessionStore;
if('threadStore'in $u)st.imgPreload.threadStore=$u.threadStore;if('threadsAtom'in $u)st.imgPreload.threadsAtom=$u.threadsAtom;},snapFabToPoint:snapFabToPoint,
getQuotaHelpers:function(){return{inferQuotaAccountMeta:inferQuotaAccountMeta,friendlyQuotaDriverName:friendlyQuotaDriverName,friendlyQuotaWindowLabel:friendlyQuotaWindowLabel,
formatQuotaResetCountdown:formatQuotaResetCountdown,mergeQuotasByAgent:mergeQuotasByAgent,formatQuotaSummaryLine:formatQuotaSummaryLine,
scanExportsForQuotaConfigFactory:scanExportsForQuotaConfigFactory
};}
},testRadarAlert:function(){var target=st.radar.threads[0]||{id:'demo-thread',environmentId:'',title:'测试会话：等待你的审批确认',projectName:'T3 Code',reason:'approval'
};_a3(target,'attention');return true;},exportConfig:function(){return JSON.stringify(st.config,null,2);},importConfig:function(_gm){try{
var $f=(typeof _gm==='string')?JSON.parse(_gm):_gm;if(!$f||typeof $f!=='object')return false;api.setConfig($f);return true;}catch(_){return false;}
}
};$d.__t3IpadFocusSuite=api;if($d!==window)window.__t3IpadFocusSuite=api;if(doc.readyState==='loading'){doc.addEventListener('DOMContentLoaded',_kK,{once:true});}else{_kK();}
})();
