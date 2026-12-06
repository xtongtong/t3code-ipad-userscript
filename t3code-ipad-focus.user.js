// ==UserScript==
// @name T3 Code iPad Focus 增强套件
// @name:zh-CN T3 Code iPad Focus 增强套件
// @namespace https://app.t3.codes/
// @version 2.2.1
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
(function(){'use strict';var $b=(typeof unsafeWindow!=='undefined'&&unsafeWindow)?unsafeWindow:window;if($b.__t3IpadFocusSuiteInstalled){return;}
$b.__t3IpadFocusSuiteInstalled=true;if($b!==window){window.__t3IpadFocusSuiteInstalled=true;}
var doc=typeof document!=='undefined'?document:(($b&&$b.document)||null);function _cv(v){return typeof v==='function';}
function _aR(t,ev,fn,o){if(t&&_cv(t.addEventListener))t.addEventListener(ev,fn,o);}
function ga(el,k){return(el&&_cv(el.getAttribute))?el.getAttribute(k):null;}
function pd(e){if(e&&_cv(e.preventDefault))e.preventDefault();}
function _f1(id,css,en){var p=doc&&(doc.head||doc.documentElement);if(!p)return;var ex=doc.getElementById(id);if(!en){if(ex&&ex.parentNode)ex.parentNode.removeChild(ex);return;}
if(!ex){ex=doc.createElement('style');ex.id=id;ex.textContent=css;p.appendChild(ex);}
else if(ex.textContent!==css)ex.textContent=css;}
var _bv='t3_ipad_focus_suite_v1';var _Y='t3-ipad-litong-css';var _aO='t3-ipad-longpress-css';var _a2='t3-ipad-codefold-css';var _fw='t3-ipad-ui-css';var _eJ=460;var _cT=10;
var _fx=520;var _dR=
'/* ==========================================================================\n   LitongTheme Custom CSS for app.t3.codes\n   极简浅色卡片风格（仅对浅色模式生效，避免深色模式刺眼）\n   - 项目分组：柔和中性标题条 + 清晰组间距\n  '+
' - 普通空闲（显示时间）：整体柔和灰化降噪（灰底 + 灰字 + 灰图标）\n   - 运行中（◌ 运行中）：柔和天蓝卡片（贴合原生蓝色运行图标）\n   - 完成（✓ 完成，刚跑完未读）：柔和薄荷绿卡片（贴合原生绿色勾选图标）\n   - 待输入 / 待审批（? 待输入）：柔和暖琥珀卡片（冷色侧栏唯一暖色，一眼锁定）\n   - 出错 / 失败：柔和浅红卡片\n  '+
' - 当前选中：恢复高亮 + 同色系 2px 实线聚焦环 + 3px 柔光晕（无裁切、无白缝、不抖动）\n   ========================================================================== */\n\n/* 1. 底部输入栏与侧边栏底色 */\n:root:not(.dark) {\n  --ap'+
'p-theme-surface-raised: #ffffff;\n  --app-theme-sidebar: #f4f5f7;\n}\n\nhtml:not(.dark) [data-slot="sidebar-inner"] {\n  background: #f4f5f7 !important;\n}\n\nhtml:not(.dark) [data-chat-co'+
'mposer-overlay="true"] {\n  background: linear-gradient(to bottom, transparent, var(--app-theme-canvas) 24px) !important;\n}\n\n/* 2. 次要文案颜色（时间、路径摘要、已收尾默认标题等） */\n:root:not(.dark),\nhtml'+
':not(.dark) [data-app-sidebar] {\n  --contrast-secondary-label: #9ca3af;\n}\n\n/* 3. 侧边栏项目文件夹标题行：拉开组间距 + 清晰中性灰条（与灰化空闲卡区分层次） */\nhtml:not(.dark) [data-testid="sidebar-project-folder"] {\n'+
'  margin-top: 14px !important;\n  margin-bottom: 4px !important;\n  background: #dfe2e8 !important;\n  border-radius: 7px !important;\n}\n\nhtml:not(.dark) [data-testid="sidebar-pinned-d'+
'ivider"] + [data-testid="sidebar-project-folder"] {\n  margin-top: 2px !important;\n}\n\nhtml:not(.dark) [data-testid="sidebar-project-folder"] > button[data-sidebar-row] {\n  border-ra'+
'dius: 7px !important;\n}\n\nhtml:not(.dark) [data-testid="sidebar-project-folder"] > button[data-sidebar-row]:hover {\n  background: #d5d9e2 !important;\n}\n\n/* 4. 会话卡片基础排版：修正默认 36px 左空白'+
'，改为层级缩进 + 对称内边距 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] {\n  margin-top: 5px !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item]:has(> [data-'+
'testid="sidebar-row-folder"]) {\n  margin-left: 10px !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"] {\n  padding: 7px 10'+
'px !important;\n  border-radius: 7px !important;\n}\n\n/* 4a. 普通空闲会话（显示时间）：整体柔和灰化降噪（灰底 + 灰标题 + 去饱和图标） */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid="sideba'+
'r-row-folder"] {\n  background: #eceef1 !important;\n  border: 1px solid #dcdfe5 !important;\n  box-shadow: none !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item'+
'] > [data-testid="sidebar-row-folder"] .text-sm {\n  color: #71717a !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"] > di'+
'v:last-child svg {\n  filter: grayscale(1) !important;\n  opacity: 0.6 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"]:ho'+
'ver {\n  background: #f5f6f8 !important;\n  border-color: #cfd4dc !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"]:hover .'+
'text-sm {\n  color: #3f3f46 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"]:hover > div:last-child svg {\n  opacity: 0.85'+
' !important;\n}\n\n/* 4b. 已收尾会话：更低调的浅灰实线卡 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-slim"] {\n  background: #eef0f3 !important;\n  border: '+
'1px solid #e2e5ea !important;\n  border-radius: 7px !important;\n  box-shadow: none !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-ro'+
'w-slim"]:hover {\n  background: #f7f8fa !important;\n  border-color: #d5d9e2 !important;\n}\n\n/* 4c. 运行中会话（◌ 运行中）：柔和天蓝卡片 + 恢复深色标题与彩色图标 */\nhtml:not(.dark) [data-slot="sidebar"] [data-th'+
'read-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)'+
'\n) {\n  opacity: 1 !important;\n  background: #edf5ff !important;\n  border: 1px solid #b8d4fb !important;\n  box-shadow: none !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [dat'+
'a-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-das'+
'hed)\n):hover {\n  background: #e1eeff !important;\n  border-color: #93bbf8 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-la'+
'bel*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) .text-sm,\nhtml:not(.dark) [data-slot="sideb'+
'ar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-c'+
'ircle-dashed)\n):hover .text-sm {\n  color: #1e293b !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria'+
'-label*=", Running,"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.85 '+
'!important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row] .tabular-nums .text-info-foreground {\n  background: transparent !important;\n  padding: '+
'0 !important;\n  color: #1d4ed8 !important;\n  font-weight: 500 !important;\n}\n\n/* 4d. 完成会话（✓ 完成，刚跑完未读）：柔和薄荷绿卡片 + 恢复深色标题与彩色图标 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-ite'+
'm] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-for'+
'eground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n) {\n  opacity: 1 !important;\n  background: #e9f9ef !im'+
'portant;\n  border: 1px solid #a8e0bd !important;\n  box-shadow: none !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*='+
'", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-7'+
'00, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n):hover {\n  background: #dcf5e6 !important;\n  border-color: #82d1a1 !important;\n}\n\nhtml:not(.dark'+
') [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  '+
':has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n) .text-sm,\nht'+
'ml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=",'+
' Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n):'+
'hover .text-sm {\n  color: #14532d !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"]'+
',\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success'+
', .lucide-circle-check, .lucide-check-circle-2))\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.85 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thre'+
'ad-item] > [data-sidebar-row] .tabular-nums :is(\n  .text-success-foreground,\n  .text-emerald-600,\n  .text-emerald-700,\n  .text-green-600,\n  .text-success\n) {\n  color: #15803d !impo'+
'rtant;\n  font-weight: 600 !important;\n}\n\n/* 4e. 待输入 / 待审批会话（? 待输入）：柔和暖琥珀卡片 + 恢复深色标题与彩色图标 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [ari'+
'a-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indi'+
'go-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) {\n  opacity: 1 !important;\n  background: #fff5dc !important;\n  border: 1'+
'px solid #f0be5e !important;\n  box-shadow: none !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-l'+
'abel*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .te'+
'xt-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n):hover {\n  background: #ffebc0 !important;\n  border-color: #e5a535 !important;\n}\n\nhtml:not(.dark) [dat'+
'a-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [ari'+
'a-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) .tex'+
't-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*'+
'=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600,'+
' .text-orange-600))\n):hover .text-sm {\n  color: #451a03 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n '+
' [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-'+
'600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.85 !important;\n}\n\nhtml:not(.da'+
'rk) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row] .tabular-nums :is(\n  .text-indigo-600,\n  .text-violet-600,\n  .text-purple-600,\n  .text-warning-foreground,\n  .text'+
'-amber-600,\n  .text-orange-600\n) {\n  color: #b45309 !important;\n  font-weight: 600 !important;\n}\n\n/* 4f. 出错 / 失败会话：柔和浅红卡片 + 恢复深色标题与彩色图标 */\nhtml:not(.dark) [data-slot="sidebar"] [da'+
'ta-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-e'+
'rror-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n) {\n  opacity: 1 !important;\n  background: #fef2f2 !important;\n  border: 1px solid'+
' #f5b8b8 !important;\n  box-shadow: none !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", '+
'错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .te'+
'xt-rose-600))\n):hover {\n  background: #fee2e2 !important;\n  border-color: #ef9a9a !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n '+
' [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-'+
'destructive-foreground, .text-red-600, .text-rose-600))\n) .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [ar'+
'ia-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text'+
'-red-600, .text-rose-600))\n):hover .text-sm {\n  color: #450a0a !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败'+
',"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foregro'+
'und, .text-red-600, .text-rose-600))\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.85 !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > ['+
'data-sidebar-row] .tabular-nums :is(\n  .text-error-foreground,\n  .text-destructive,\n  .text-destructive-foreground,\n  .text-red-600,\n  .text-rose-600\n) {\n  color: #b91c1c !importan'+
't;\n  font-weight: 600 !important;\n}\n\n/* 4g. 当前选中会话：\n   - 取消选中项 li 默认 content-visibility:auto 造成的画布裁切\n   - 单层 2px 实线同色系边框 + padding 1px 补偿 + 恢复高亮标题与彩色图标 */\nhtml:not(.dark) [data-slo'+
't="sidebar"] [data-thread-item]:has(> [data-sidebar-row][aria-current="page"]) {\n  content-visibility: visible !important;\n  contain: none !important;\n}\n\nhtml:not(.dark) [data-slot'+
'="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"][aria-current="page"] {\n  padding: 6px 9px !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item'+
'] > [data-testid="sidebar-row-slim"][aria-current="page"] {\n  padding-inline: 9px !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-'+
'current="page"] .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:hover .text-sm {\n  font-weight: 600 !important;\n}\n\nhtml'+
':not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"] > div:last-child svg,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [dat'+
'a-sidebar-row][aria-current="page"]:hover > div:last-child svg {\n  filter: none !important;\n  opacity: 0.9 !important;\n}\n\n/* 选中 + 普通空闲：纯白提亮 + 柔蓝聚焦环 */\nhtml:not(.dark) [data-slot="s'+
'idebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"],\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:hover {\n  '+
'opacity: 1 !important;\n  background: #ffffff !important;\n  border: 2px solid #3b82f6 !important;\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.14) !important;\n}\n\nhtml:not(.dark) [da'+
'ta-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"] .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current'+
'="page"]:hover .text-sm {\n  color: #0f172a !important;\n}\n\n/* 选中 + 运行中：略深天蓝 + 蓝聚焦环 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="pag'+
'e"]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n),\nhtml:not(.dark) [data-sl'+
'ot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.tabular-nums .text-info-foreground),\n'+
'  :has(.tabular-nums .lucide-circle-dashed)\n):hover {\n  background: #dfeeff !important;\n  border: 2px solid #2563eb !important;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.16) !imp'+
'ortant;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.ta'+
'bular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-curren'+
't="page"]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n):hover .text-sm {\n  '+
'color: #172554 !important;\n}\n\n/* 选中 + 完成：略深薄荷绿 + 翠绿聚焦环 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 完'+
'成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, '+
'.text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n),\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]'+
':is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-'+
'600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n):hover {\n  background: #dcf5e6 !important;\n  border: 2px solid #16a34a !impo'+
'rtant;\n  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.16) !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria'+
'-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-e'+
'merald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n) .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]'+
'[aria-current="page"]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreg'+
'round, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n):hover .text-sm {\n  color: #052e16 !important;\n}\n\n/* 选中'+
' + 待输入 / 待审批：略深暖琥珀 + 琥珀聚焦环 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批'+
',"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-60'+
'0, .text-warning-foreground, .text-amber-600, .text-orange-600))\n),\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-l'+
'abel*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-'+
'600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n):hover {\n  background: #ffebc0 !important;\n  border: 2px solid #d97706 !impo'+
'rtant;\n  box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.16) !important;\n}\n\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria'+
'-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indig'+
'o-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) .text-sm,\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [dat'+
'a-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending ap'+
'proval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n):hover .text-sm {\n  color: '+
'#451a03 !important;\n}\n\n/* 选中 + 出错：浅红 + 红聚焦环 */\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 失败,"],\n  [ar'+
'ia-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text'+
'-red-600, .text-rose-600))\n),\nhtml:not(.dark) [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"'+
'],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-r'+
'ose-600))\n):hover {\n  background: #fee2e2 !important;\n  border: 2px solid #dc2626 !important;\n  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15) !important;\n}\n\nhtml:not(.dark) [data-s'+
'lot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Fail'+
'ed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n) .text-sm,\nhtml:not(.dark) [data-slot="sid'+
'ebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n '+
' :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n):hover .text-sm {\n  color: #450a0a !important;\n}\n\n'+
'\n/* 5. 模型选择弹窗右侧「推理强度」标题防换行 + 桌面端适度加宽右栏减少模型名截断 */\n[data-model-picker-effort] > div:first-child > div > span:first-child {\n  white-space: nowrap !important;\n  flex-shrink: 0 !importa'+
'nt;\n}\n\n@media (min-width: 640px) {\n  [data-model-picker-effort] {\n    width: 14.5rem !important;\n  }\n}\n\n/* ========================================================================='+
'=\n   6. LitongTheme Dark Mode 护眼暗色状态卡片（仅在 html.dark 时生效）\n   ========================================================================== */\nhtml.dark {\n  --app-theme-sidebar: #11151d'+
';\n}\n\nhtml.dark [data-slot="sidebar-inner"] {\n  background: #11151d !important;\n}\n\nhtml.dark [data-chat-composer-overlay="true"] {\n  background: linear-gradient(to bottom, transpare'+
'nt, var(--app-theme-canvas) 24px) !important;\n}\n\nhtml.dark [data-testid="sidebar-project-folder"] {\n  margin-top: 14px !important;\n  margin-bottom: 4px !important;\n  background: #1'+
'b2230 !important;\n  border-radius: 7px !important;\n}\n\nhtml.dark [data-testid="sidebar-pinned-divider"] + [data-testid="sidebar-project-folder"] {\n  margin-top: 2px !important;\n}\n\nh'+
'tml.dark [data-testid="sidebar-project-folder"] > button[data-sidebar-row] {\n  border-radius: 7px !important;\n}\n\nhtml.dark [data-testid="sidebar-project-folder"] > button[data-side'+
'bar-row]:hover {\n  background: #232c3e !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] {\n  margin-top: 5px !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-th'+
'read-item]:has(> [data-testid="sidebar-row-folder"]) {\n  margin-left: 10px !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"] {\n'+
'  padding: 7px 10px !important;\n  border-radius: 7px !important;\n  background: #161b24 !important;\n  border: 1px solid #252d3d !important;\n  box-shadow: none !important;\n}\n\nhtml.da'+
'rk [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"] .text-sm {\n  color: #94a3b8 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [da'+
'ta-testid="sidebar-row-folder"] > div:last-child svg {\n  filter: grayscale(1) !important;\n  opacity: 0.65 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-'+
'testid="sidebar-row-folder"]:hover {\n  background: #1c222e !important;\n  border-color: #334155 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-testid="sid'+
'ebar-row-folder"]:hover .text-sm {\n  color: #e2e8f0 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-slim"] {\n  background: #141922 !im'+
'portant;\n  border: 1px solid #222938 !important;\n  border-radius: 7px !important;\n  box-shadow: none !important;\n}\n\n/* Dark 运行中：深海蓝 */\nhtml.dark [data-slot="sidebar"] [data-thread-'+
'item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) {\n'+
'  opacity: 1 !important;\n  background: #10233d !important;\n  border: 1px solid #2563eb !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  '+
'[aria-label*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tabular-nums .lucide-circle-dashed)\n) .text-sm {\n  color: #e2e8f0 !import'+
'ant;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.tabular-nums .text-info-foregrou'+
'nd),\n  :has(.tabular-nums .lucide-circle-dashed)\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.9 !important;\n}\n\n/* Dark 完成：深森林绿 */\nhtml.dark [data-slot="sidebar"'+
'] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is'+
'(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n) {\n  opacity: 1 !important;\n  backg'+
'round: #0f2920 !important;\n  border: 1px solid #16a34a !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 完成,"],\n  [aria-l'+
'abel*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600'+
', .text-success, .lucide-circle-check, .lucide-check-circle-2))\n) .text-sm {\n  color: #dcfce7 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]'+
':is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [aria-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-'+
'600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-circle-2))\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.9 !important'+
';\n}\n\n/* Dark 待输入 / 待审批：暗琥珀 */\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,'+
'"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground'+
', .text-amber-600, .text-orange-600))\n) {\n  opacity: 1 !important;\n  background: #2b210e !important;\n  border: 1px solid #d97706 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [dat'+
'a-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n  [aria-label*=", Pending ap'+
'proval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n) .text-sm {\n  color: #fef3c'+
'7 !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-l'+
'abel*=", Needs input,"],\n  [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber'+
'-600, .text-orange-600))\n) > div:last-child svg {\n  filter: none !important;\n  opacity: 0.9 !important;\n}\n\n/* Dark 出错 / 失败：暗绯红 */\nhtml.dark [data-slot="sidebar"] [data-thread-item]'+
' > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground'+
', .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n) {\n  opacity: 1 !important;\n  background: #2d1418 !important;\n  border: 1px solid #dc2626 !impor'+
'tant;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=",'+
' Failed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n) .text-sm {\n  color: #fee2e2 !importa'+
'nt;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", F'+
'ailed,"],\n  :has(.tabular-nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n) > div:last-child svg {\n  filter: none '+
'!important;\n  opacity: 0.9 !important;\n}\n\n/* Dark 当前选中会话焦点环 */\nhtml.dark [data-slot="sidebar"] [data-thread-item]:has(> [data-sidebar-row][aria-current="page"]) {\n  content-visibil'+
'ity: visible !important;\n  contain: none !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-folder"][aria-current="page"] {\n  padding: 6p'+
'x 9px !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-testid="sidebar-row-slim"][aria-current="page"] {\n  padding-inline: 9px !important;\n}\n\nhtml.dark [da'+
'ta-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"],\nhtml.dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:hover '+
'{\n  opacity: 1 !important;\n  background: #1e293b !important;\n  border: 2px solid #60a5fa !important;\n  box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.2) !important;\n}\n\nhtml.dark [data-'+
'slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"] .text-sm {\n  color: #f8fafc !important;\n  font-weight: 600 !important;\n}\n\nhtml.dark [data-slot="sidebar'+
'"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 运行中,"],\n  [aria-label*=", Running,"],\n  :has(.tabular-nums .text-info-foreground),\n  :has(.tab'+
'ular-nums .lucide-circle-dashed)\n) {\n  background: #172554 !important;\n  border: 2px solid #3b82f6 !important;\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22) !important;\n}\n\nhtml.'+
'dark [data-slot="sidebar"] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 完成,"],\n  [aria-label*=", 已完成,"],\n  [aria-label*=", Completed,"],\n  [ar'+
'ia-label*=", Done,"],\n  :has(.tabular-nums :is(.text-success-foreground, .text-emerald-600, .text-emerald-700, .text-green-600, .text-success, .lucide-circle-check, .lucide-check-c'+
'ircle-2))\n) {\n  background: #064e3b !important;\n  border: 2px solid #22c55e !important;\n  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2) !important;\n}\n\nhtml.dark [data-slot="sidebar"'+
'] [data-thread-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 待输入,"],\n  [aria-label*=", 待审批,"],\n  [aria-label*=", 待确认,"],\n  [aria-label*=", Needs input,"],\n '+
' [aria-label*=", Pending approval,"],\n  :has(.tabular-nums :is(.text-indigo-600, .text-violet-600, .text-purple-600, .text-warning-foreground, .text-amber-600, .text-orange-600))\n)'+
' {\n  background: #451a03 !important;\n  border: 2px solid #f59e0b !important;\n  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.2) !important;\n}\n\nhtml.dark [data-slot="sidebar"] [data-th'+
'read-item] > [data-sidebar-row][aria-current="page"]:is(\n  [aria-label*=", 失败,"],\n  [aria-label*=", 错误,"],\n  [aria-label*=", Error,"],\n  [aria-label*=", Failed,"],\n  :has(.tabular-'+
'nums :is(.text-error-foreground, .text-destructive, .text-destructive-foreground, .text-red-600, .text-rose-600))\n) {\n  background: #450a0a !important;\n  border: 2px solid #ef4444 '+
'!important;\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2) !important;\n}\n';var _Z=['继续','先分析原因，先别改代码','跑一下测试并修复报错','用中文简洁总结改动','提交代码并推送'
];var _ea={bgThreadSync:true,fastReconnect:true,threadRadar:true,radarAlerts:true,radarSound:false,longPressContextMenu:true,wakeLockMode:'auto',imagePreload:true,
imageLightbox:true,quickPhrasesEnabled:true,quickPhrasesCollapsed:false,quickPhrases:_Z.slice(),scrollToBottomBtn:true,codeBlockFold:true,keyboardShortcuts:true,litongTheme:true,
quotaGroupByDevice:true,fabDockEdge:'bottom',fabDockFraction:0.92,fabBottomPx:128
};function _dA($8){if(!Array.isArray($8))return _Z.slice();var out=[];for(var i=0;i<$8.length&&out.length<16;i++){var s=String($8[i]||'').trim().slice(0,80);
if(s&&out.indexOf(s)===-1)out.push(s);}
return out;}
function _bD(target,$h){if(!$h||typeof $h!=='object')return;var _eV=['bgThreadSync','fastReconnect','threadRadar','radarAlerts','radarSound',
'longPressContextMenu','imagePreload','imageLightbox','quickPhrasesEnabled','quickPhrasesCollapsed','scrollToBottomBtn',
'codeBlockFold','keyboardShortcuts','litongTheme','quotaGroupByDevice'
];for(var i=0;i<_eV.length;i++){var k=_eV[i];if(typeof $h[k]==='boolean')target[k]=$h[k];}
if($h.wakeLockMode==='auto'||$h.wakeLockMode==='always'||$h.wakeLockMode==='off'){target.wakeLockMode=$h.wakeLockMode;}
if(Array.isArray($h.quickPhrases)){target.quickPhrases=_dA($h.quickPhrases);}
if($h.fabDockEdge==='left'||$h.fabDockEdge==='right'||$h.fabDockEdge==='top'||$h.fabDockEdge==='bottom'){target.fabDockEdge=$h.fabDockEdge;}
if(typeof $h.fabDockFraction==='number'&&Number.isFinite($h.fabDockFraction)){target.fabDockFraction=Math.min(1,Math.max(0,$h.fabDockFraction));}
if(typeof $h.fabBottomPx==='number'&&Number.isFinite($h.fabBottomPx)){target.fabBottomPx=$h.fabBottomPx;}
}
function _f2(){var $H=Object.assign({},_ea,{quickPhrases:_Z.slice()});try{var _f3=(typeof GM_getValue==='function')?GM_getValue(_bv,null):null;
var raw=(typeof _f3==='string'&&_f3)?_f3:((typeof localStorage!=='undefined')?localStorage.getItem(_bv):null
);if(raw)_bD($H,JSON.parse(raw));}catch(_){}
return $H;}
function $Y(cfg){var _fB=JSON.stringify(cfg);try{if(typeof localStorage!=='undefined')localStorage.setItem(_bv,_fB);}catch(_){}
try{if(typeof GM_setValue==='function')GM_setValue(_bv,_fB);}catch(_){}
}
var st={config:_f2(),sharedRegistry:null,discoveredChunkUrls:null,bgSync:{mounted:false,syncedCount:0,state:'idle',unsub:null,timer:null,attempts:0,attaching:false
},radar:{attached:false,attaching:false,source:'',attempts:0,unsubs:[],threadsAtom:null,projectsAtom:null,hiddenKeysAtom:null,pendingAtom:null,pollTimer:null,retryTimer:null,
debounceTimer:null,seeded:false,seededAt:0,prevStates:Object.create(null),lastSnapshotKey:'',attentionCount:0,runningCount:0,completedCount:0,totalCount:0,threads:[],alertCount:0
},toast:{el:null,timer:null
},wakeLock:{supported:Boolean(typeof navigator!=='undefined'&&navigator.wakeLock&&typeof navigator.wakeLock.request==='function'),sentinel:null,requesting:false,active:false,
idleTimer:null,lastError:'',lastRecoveredAt:0
},imgPreload:{observer:null,scanTimer:null,initialScanTimer:null,domFlushTimer:null,seenResources:new Set(),seenUrls:new Set(),loadedUrls:new Set(),failedUrls:new Set(),
urlQueue:[],inflightUrls:0,resolveQueue:[],inflightResolves:0,hydrateQueue:[],inflightHydrates:0,hydratedVersions:new Map(),activeHydrates:Object.create(null),blobUrls:new Map(),
blobOrder:[],warmRing:[],assetsApi:null,sessionStore:null,threadStore:null,threadsAtom:null,initPromise:null
},cssObserver:null,cssMoveWindowStart:0,cssMoveCount:0,fullscreenStatus:null,longPress:{installed:false,timer:null,pointerId:null,pointerType:'',rawTarget:null,target:null,
startX:0,startY:0,lastX:0,lastY:0,screenX:0,screenY:0,triggered:false,ignoringSyntheticCancel:false,dispatchingSynthetic:false,suppressTouchEndUntil:0,suppressClickUntil:0,
suppressNativeCtxUntil:0,triggerCount:0
},phrases:{barEl:null,observer:null,posTimer:null,lastPosKey:'',installedListeners:false
},lightbox:{open:false,installed:false,backdropEl:null,imgEl:null,infoEl:null,prevBtn:null,nextBtn:null,items:[],index:0,scale:1,tx:0,ty:0
},scroll:{installed:false,btnEl:null,container:null,visible:false
},codeFold:{installed:false,observer:null,scanTimer:null
},shortcutsInstalled:false,conn:{wrapped:false,openSockets:new Set(),connectingSockets:new Set(),tracked:new Set(),lastInboundAt:0,lastForceAt:0,phase:'idle',detail:'',
reconnectCount:0,zombieCuts:0,zombieTimer:null,handlesPromise:null,catalog:null,retryAtom:null,runAtomCommand:null
},quota:{attached:false,attaching:false,refreshing:false,catalog:null,catalogValueAtom:null,configAtomFactory:null,serverConfigsAtom:null,presentationsWithProvidersAtom:null,
primaryEnvIdAtom:null,primaryConfigAtom:null,primaryStateAtom:null,refreshProvidersCmd:null,runAtomCommand:null,catalogUnsub:null,configsMapUnsub:null,presWithProvidersUnsub:null,
primaryUnsub:null,stateUnsubs:Object.create(null),configUnsubs:Object.create(null),emitTimer:null,followUpTimer1:null,followUpTimer2:null,refreshFlagTimer:null,retryTimer:null,
attempts:0,lastRemoteRefreshAt:0,snapshot:{updatedAtMs:0,debugInfo:'',devices:[]}
},ui:{fabWrap:null,capsuleBtn:null,attnEl:null,runEl:null,compEl:null,attnNumEl:null,runNumEl:null,compNumEl:null,backdropEl:null,drawerEl:null,drawerOpen:false,activeTab:'radar',
radarFilter:'active',phraseEditorOpen:false,backupOpen:false,statusNotice:''
}
};var _f4=12000;function _J(v){return Boolean(v&&typeof v==='object'&&('read'in v||'init'in v||'_tag'in v||Array.isArray(v.label)));}
function $r(obj){return Boolean(obj&&typeof obj==='object'&&typeof obj.mount==='function'&&typeof obj.subscribe==='function'&&typeof obj.get==='function'&&obj.nodes instanceof Map
);}
function $p(obj){return $r(obj)&&obj.nodes.size>0;}
function $k(a,b){if(!$r(a))return $r(b)?b:null;if(!$r(b))return a;return b.nodes.size>a.nodes.size?b:a;}
function _cM(el){if(!el)return null;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];
if(k.indexOf('__reactContainer$')===0||k.indexOf('__reactFiber$')===0){return el[k];}
}
}catch(_){}
return null;}
function _w(){var $N=$p(st.sharedRegistry)?st.sharedRegistry:null;if($N&&$N.nodes.size>=15)return $N;try{if($b&&$p($b.__t3AtomRegistry)){$N=$k($N,$b.__t3AtomRegistry);
if($N&&$N.nodes.size>=15){st.sharedRegistry=$N;return $N;}
}
}catch(_){}
var _gm=doc.getElementById('root')||doc.body;var _eu=_cM(_gm)||(doc.body&&doc.body!==_gm?_cM(doc.body):null);if(!_eu)return $N;var _eQ=[_eu];var _fC=0;while(_eQ.length>0&&_fC<_f4){
var _a0=_eQ.pop();_fC+=1;if(!_a0)continue;if(_a0.memoizedProps&&$r(_a0.memoizedProps.value)){$N=$k($N,_a0.memoizedProps.value);if($N&&$N.nodes.size>=15)break;}
var dep=_a0.dependencies&&_a0.dependencies.firstContext;while(dep){var ctx=dep.context;if(ctx){if($r(ctx._currentValue)){$N=$k($N,ctx._currentValue);if($N&&$N.nodes.size>=15)break;
}
if($r(ctx._currentValue2)){$N=$k($N,ctx._currentValue2);if($N&&$N.nodes.size>=15)break;}
}
dep=dep.next;}
if($N&&$N.nodes.size>=15)break;if(_a0.sibling)_eQ.push(_a0.sibling);if(_a0.child)_eQ.push(_a0.child);}
if($N){st.sharedRegistry=$k(st.sharedRegistry,$N);if($p(st.sharedRegistry)&&$b){try{$b.__t3AtomRegistry=st.sharedRegistry;}catch(_){}
}
return st.sharedRegistry;}
return $N;}
function $z(){var _3=Object.create(null);var out=[];var origin=(typeof location!=='undefined'&&location.origin)||'';var _cU=origin?(origin+'/assets/'):'';function _gn(raw){
if(!raw||typeof raw!=='string')return;try{var _bE=new URL(raw,origin||'https://app.t3.codes').href;if(_cU&&_bE.indexOf(_cU)!==0)return;var _bw=_bE.split('#')[0].split('?')[0];
if(!_bw.endsWith('.js'))return;if(!_3[_bE]){_3[_bE]=true;out.push(_bE);}
}catch(_){}
}
try{if(typeof performance!=='undefined'&&typeof performance.getEntriesByType==='function'){var entries=performance.getEntriesByType('resource')||[];
for(var i=0;i<entries.length;i++){_gn(entries[i]&&entries[i].name);}
}
}catch(_){}
try{var nodes=doc.querySelectorAll('link[rel="modulepreload"][href], script[src]');for(var j=0;j<nodes.length;j++){_gn(nodes[j].getAttribute('href')||nodes[j].getAttribute('src'));
}
}catch(_){}
return out;}
async function $7(_fm){var $H=(_fm||[]).slice();var _3=Object.create(null);var _ev=false;var _dS=false;var _dT=false;for(var i=0;i<$H.length;i++){_3[$H[i]]=true;
if(/\/assets\/button-[^/?#]+\.js/i.test($H[i]))_ev=true;if(/\/assets\/catalog-[^/?#]+\.js/i.test($H[i]))_dS=true;if(/\/assets\/themePalette-[^/?#]+\.js/i.test($H[i]))_dT=true;}
if(_ev&&_dS&&_dT)return $H;if(Array.isArray(st.discoveredChunkUrls)&&st.discoveredChunkUrls.length>0){for(var d=0;d<st.discoveredChunkUrls.length;d++){
if(!_3[st.discoveredChunkUrls[d]]){_3[st.discoveredChunkUrls[d]]=true;$H.push(st.discoveredChunkUrls[d]);}
}
return $H;}
if(typeof fetch!=='function')return $H;var _h8=(typeof location!=='undefined'&&location.origin)||'https://app.t3.codes';var _0=[];for(var e=0;e<$H.length;e++){
if(/\/assets\/(?:index|main)-[^/?#]+\.js/i.test($H[e])){_0.push($H[e]);}
}
var _cw=[];var _aS=Object.create(null);async function _dq(url){if(!url||_aS[url])return;_aS[url]=true;try{var res=await fetch(url,{credentials:'same-origin'});
if(!res||!res.ok)return;var text=await res.text();var re=/(?:\/assets\/|\.\/|\bassets\/)([A-Za-z0-9._-]+\.js)\b/g;var m;while((m=re.exec(text))!==null){
var _dB=new URL('/assets/'+m[1],_h8).href;if(!_3[_dB]){_3[_dB]=true;$H.push(_dB);_cw.push(_dB);}
if(/\/assets\/main-[^/?#]+\.js/i.test(_dB)&&!_aS[_dB]){_0.push(_dB);}
}
}catch(_){}
}
for(var idx=0;idx<_0.length&&idx<4;idx++){await _dq(_0[idx]);}
if(_cw.length>0)st.discoveredChunkUrls=_cw;return $H;}
async function _a3(url,_b4){try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++){var hit=_b4(mod[keys[k]]);if(hit)return hit;}
}catch(_){}
return null;}
async function $J($3,_gR,_gg,_b4){var _ay=Object.create(null);for(var i=0;i<$3.length;i++){var u1=$3[i];if(!_gR.test(u1))continue;_ay[u1]=true;var h1=await _a3(u1,_b4);
if(h1)return h1;}
var _fD=0;for(var j=0;j<$3.length&&_fD<12;j++){var u2=$3[j];if(_ay[u2]||!_gg.test(u2))continue;_ay[u2]=true;_fD+=1;var h2=await _a3(u2,_b4);if(h2)return h2;}
return null;}
async function _x(_p){var reg=_w();if($p(reg))return reg;var $3=await $7(_p||$z());var _e=reg;var _hZ=/\/assets\/(?:button|utils|runtime)-[^/?#]*\.js(?:[?#]|$)/i;
for(var i=0;i<$3.length;i++){if(!_hZ.test($3[i]))continue;try{var mod=await import($3[i]);var ks=Object.keys(mod);for(var k=0;k<ks.length;k++){var v=mod[ks[k]];if($r(v)){
_e=$k(_e,v);}else if(v&&typeof v==='object'&&('_currentValue'in v||'_currentValue2'in v)){if($r(v._currentValue))_e=$k(_e,v._currentValue);
if($r(v._currentValue2))_e=$k(_e,v._currentValue2);}
}
if($p(_e)&&_e.nodes.size>=15)break;}catch(_){}
}
if(_e){st.sharedRegistry=$k(st.sharedRegistry,_e);if($p(st.sharedRegistry)&&$b){try{$b.__t3AtomRegistry=st.sharedRegistry;}catch(_){}
}
return st.sharedRegistry;}
return _e;}
var _dr=35;function _bF(registry){if(!registry||!(registry.nodes instanceof Map))return null;var _4=registry.nodes.keys();var $W;while(!($W=_4.next()).done){var atom=$W.value;
if(atom&&typeof atom==='object'&&Array.isArray(atom.label)&&atom.label[0]==='web-running-thread-keep-alive'){return atom;}
}
return null;}
function _cV(_fn){if(!_fn||typeof _fn.forEach!=='function')return 0;var _dU=0;try{_fn.forEach(function(_fo){if(_fo&&typeof _fo.size==='number')_dU+=_fo.size;});}catch(_){}
return _dU;}
async function _aE(){var bg=st.bgSync;if(!st.config.bgThreadSync||bg.mounted||bg.attaching)return;bg.attaching=true;try{var _p=$z();var registry=await _x(_p);
var atom=_bF(registry);if(!atom){atom=await $J(_p,/\/assets\/entities-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:main|runtime|session|thread|store|app|index)[^/?#]*\.js(?:[?#]|$)/i,
function(v){return(v&&typeof v==='object'&&Array.isArray(v.label)&&v.label[0]==='web-running-thread-keep-alive')?v:null;}
);}
if(!st.config.bgThreadSync||bg.mounted)return;if(registry&&atom){bg.unsub=registry.subscribe(atom,function(val){bg.syncedCount=_cV(val);bg.state='active';$i();$a();},
{immediate:true}
);bg.mounted=true;bg.state='active';bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
$i();$a();return;}
bg.state='waiting';$a();bg.attempts+=1;if(st.config.bgThreadSync&&!bg.mounted&&bg.attempts<_dr){if(bg.timer)clearTimeout(bg.timer);
bg.timer=setTimeout(_aE,bg.attempts<10?1200:3000);}
}catch(_){bg.state='waiting';$a();}finally{bg.attaching=false;}
}
function _5(){var bg=st.bgSync;if(st.config.bgThreadSync){if(!bg.mounted){bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
_aE();}else{$a();}
}else{if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
if(typeof bg.unsub==='function'){try{bg.unsub();}catch(_){}
}
bg.unsub=null;bg.mounted=false;bg.syncedCount=0;bg.state='disabled';$i();$a();}
}
var _cx=30000;function _6(){if(st.wakeLock.idleTimer){clearTimeout(st.wakeLock.idleTimer);st.wakeLock.idleTimer=null;}
}
async function _a4(){_6();var _gW=st.wakeLock.sentinel;st.wakeLock.sentinel=null;st.wakeLock.active=false;if(_gW&&typeof _gW.release==='function'){
try{await _gW.release();}catch(_){}
}
$a();}
async function _a5(){if(!st.wakeLock.supported||st.wakeLock.sentinel||st.wakeLock.requesting)return;if(typeof document!=='undefined'&&doc.visibilityState==='hidden')return;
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
_a4();return;}
if(mode==='always'){_6();_a5();return;}
var _fy=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(_fy>0){_6();_a5();}else if(st.wakeLock.sentinel){if(!st.wakeLock.idleTimer){
st.wakeLock.idleTimer=setTimeout(function(){st.wakeLock.idleTimer=null;if(st.config.wakeLockMode==='auto'&&Math.max(st.bgSync.syncedCount,st.radar.runningCount)===0){_a4();}
},_cx);}
}
}
function $A(){st.wakeLock.lastRecoveredAt=Date.now();if(st.config.fastReconnect){$Q('foreground');}
if(st.config.bgThreadSync){if(!st.bgSync.mounted){st.bgSync.attempts=0;_aE();}else{$i();}
}
if(st.config.threadRadar){if(!st.radar.attached||st.radar.source!=='entities-visible'){st.radar.attempts=0;_aX();}else{$B();}
}
if(st.config.imagePreload){_bk();_7();}
if(st.config.litongTheme)_2();if(st.config.longPressContextMenu)_a_();if(st.config.quickPhrasesEnabled)_k();if(st.config.codeBlockFold){_bs();_ah();}
$a();}
var _bQ=3;var _cP=3;var _bR=2;var _cd=240;var _f=180;var $g=40;var _b5=12;var _cQ=10;var _eK=40;var _eb=40;var _cy=3500;var _cW=15000;var _cX=12000;var _dC=20000;
var _aT=Object.create(null);function _cz(_ct,_fp){while(_ct.size>_fp){var _go=_ct.values().next().value;if(_go===undefined)break;_ct.delete(_go);}
}
function _as(_ct,url,_fp){_ct.add(url);_cz(_ct,_fp);}
function _ds(){var ip=st.imgPreload;return ip.urlQueue.length+ip.inflightUrls+ip.resolveQueue.length+ip.inflightResolves+ip.hydrateQueue.length+ip.inflightHydrates;}
function _av(url){return typeof url==='string'&&(/^https?:\/\//i.test(url)||/^blob:/i.test(url));}
function _aU($F){var ip=st.imgPreload;if(!st.config.imagePreload||typeof $F!=='string'||!/^https?:\/\//i.test($F))return;if(ip.blobUrls.has($F)||_aT[$F])return;
if(typeof fetch!=='function'||typeof URL==='undefined'||typeof URL.createObjectURL!=='function')return;_aT[$F]=true;fetch($F,{credentials:'include'})
.then(function(res){if(!res||!res.ok)return null;return res.blob();})
.then(function(blob){if(!blob||!blob.size||blob.size>25*1024*1024)return;if(blob.type&&blob.type.indexOf('image/')!==0)return;
if(!st.config.imagePreload||ip.blobUrls.has($F))return;var _cY=URL.createObjectURL(blob);if(!_cY)return;ip.blobUrls.set($F,_cY);ip.blobOrder.push($F);
while(ip.blobOrder.length>_eb){var _eW=ip.blobOrder.shift();var _ew=ip.blobUrls.get(_eW);ip.blobUrls.delete(_eW);if(_ew&&typeof URL.revokeObjectURL==='function'){
try{URL.revokeObjectURL(_ew);}catch(_){}
}
}
$a();})
.catch(function(){})
.finally(function(){delete _aT[$F];});}
function _ec(){var ip=st.imgPreload;ip.blobOrder.length=0;ip.blobUrls.forEach(function(_cY){if(_cY&&typeof URL!=='undefined'&&typeof URL.revokeObjectURL==='function'){
try{URL.revokeObjectURL(_cY);}catch(_){}
}
});ip.blobUrls.clear();}
function _br(img){var ip=st.imgPreload;var src=img.currentSrc||img.src||'';if(_av(src)){_as(ip.loadedUrls,src,_f);ip.seenUrls.add(src);_cz(ip.seenUrls,_f);
if(/^https?:\/\//i.test(src))_aU(src);}
if(!img.dataset.t3Decoded){img.dataset.t3Decoded='1';if(typeof img.decode==='function')img.decode().catch(function(){});}
$a();}
function _bk(){var ip=st.imgPreload;ip.domFlushTimer=null;if(!st.config.imagePreload)return;try{
var _bG=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img, [role="dialog"] img');
if(!_bG||_bG.length===0)_bG=doc.querySelectorAll('img');for(var i=0;i<_bG.length;i++){var img=_bG[i];
if(!img||(img.closest&&(img.closest('[data-slot="sidebar"]')||img.closest('[data-t3-focus-ui]'))))continue;if(img.getAttribute('loading')==='lazy'||img.loading==='lazy'){try{
img.loading='eager';img.setAttribute('loading','eager');}catch(_){}
}
if(img.complete&&img.naturalWidth>0){_br(img);}else if(img.src&&!img.dataset.t3Tracked){img.dataset.t3Tracked='1';(function(target){target.addEventListener('load',function(){
if(st.config.imagePreload)_br(target);},{once:true});})(img);}
}
}catch(_){}
}
function _cZ(){var ip=st.imgPreload;if(!st.config.imagePreload||ip.domFlushTimer)return;ip.domFlushTimer=setTimeout(_bk,120);}
function _cR(){var ip=st.imgPreload;if(ip.observer||typeof MutationObserver==='undefined'||!doc.body)return;ip.observer=new MutationObserver(_cZ);ip.observer.observe(doc.body,{
childList:true,subtree:true,attributes:true,attributeFilter:['src','loading']
});}
function _c0(){var ip=st.imgPreload;if(ip.observer){try{ip.observer.disconnect();}catch(_){}
ip.observer=null;}
if(ip.domFlushTimer){clearTimeout(ip.domFlushTimer);ip.domFlushTimer=null;}
}
async function _a6(){var ip=st.imgPreload;if(st.sharedRegistry&&ip.assetsApi&&ip.sessionStore&&ip.threadStore)return true;if(ip.initPromise)return ip.initPromise;
ip.initPromise=(async function(){try{var _p=await $7($z());var reg=await _x(_p);if(!ip.assetsApi){ip.assetsApi=await $J(_p,/\/assets\/themePalette-[^/?#]+\.js(?:[?#]|$)/i,
/\/assets\/(?:main|ChatMarkdown|ThreadRouteView|ReadOnlyThreadTimeline|utils)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.createUrl==='function'&&typeof v.createUrls==='function')?v:null;}
);}
if(!ip.sessionStore){ip.sessionStore=await $J(_p,/\/assets\/session-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:runtime|themePalette|main|entities)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.preparedConnectionValueAtom==='function'&&typeof v.sessionStateAtom==='function')?v:null;}
);}
if(!ip.threadStore){ip.threadStore=await $J(_p,/\/assets\/(?:entities|runtime|themePalette)[^/?#]*\.js(?:[?#]|$)/i,
/\/assets\/(?:main|ThreadRouteView|ReadOnlyThreadTimeline)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.stateAtom==='function'&&typeof v.threadAtom==='function')?v:null;}
);}
if(!ip.threadsAtom&&st.radar.threadsAtom){ip.threadsAtom=st.radar.threadsAtom;}
if(!ip.threadsAtom&&reg&&reg.nodes instanceof Map){var _4=reg.nodes.values();var $W;while(!($W=_4.next()).done){var node=$W.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(lbl==='visibleThreadShells'||lbl==='threads'){ip.threadsAtom=node.atom;
if(lbl==='visibleThreadShells')break;}
}
}
return Boolean(reg&&(ip.assetsApi||ip.threadStore));}catch(_){return false;}finally{ip.initPromise=null;}
})();return ip.initPromise;}
function _1(url){var ip=st.imgPreload;if(!st.config.imagePreload||!_av(url))return;if(ip.seenUrls.has(url)||ip.loadedUrls.has(url)||ip.failedUrls.has(url)){
if(ip.loadedUrls.has(url)&&!ip.blobUrls.has(url))_aU(url);return;}
_as(ip.seenUrls,url,_f);ip.urlQueue.push(url);_c1();}
function _c1(){var ip=st.imgPreload;while(st.config.imagePreload&&ip.inflightUrls<_cP&&ip.urlQueue.length>0){var url=ip.urlQueue.shift();
if(!url||ip.loadedUrls.has(url)||ip.failedUrls.has(url))continue;ip.inflightUrls+=1;(function($F){var _ce=false;var img=new Image();img.decoding='async';
var _c2=setTimeout(function(){_a7(false);},_dC);function _a7(ok){if(_ce)return;_ce=true;clearTimeout(_c2);ip.inflightUrls=Math.max(0,ip.inflightUrls-1);if(ok){
_as(ip.loadedUrls,$F,_f);if(typeof img.decode==='function')img.decode().catch(function(){});ip.warmRing.push(img);while(ip.warmRing.length>_eK)ip.warmRing.shift();_aU($F);}else{
_as(ip.failedUrls,$F,_f);try{img.src='';}catch(_){}
}
$a();_c1();}
img.addEventListener('load',function(){_a7(true);},{once:true});img.addEventListener('error',function(){_a7(false);},{once:true});img.src=$F;})(url);}
}
function _ed(environmentId){var reg=st.sharedRegistry;var ip=st.imgPreload;if(reg&&ip.sessionStore&&typeof ip.sessionStore.preparedConnectionValueAtom==='function'){try{
var conn=reg.get(ip.sessionStore.preparedConnectionValueAtom(environmentId));if(conn&&conn._tag==='Some'&&conn.value&&typeof conn.value.httpBaseUrl==='string'){
return conn.value.httpBaseUrl;}
}catch(_){}
}
if(reg&&reg.nodes instanceof Map){var _4=reg.nodes.values();var $W;while(!($W=_4.next()).done){var node=$W.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(typeof lbl==='string'&&lbl.indexOf('preparedConnection')!==-1&&lbl.indexOf(environmentId)!==-1){
var v=node._value;var $U=v&&v._tag==='Success'?v.value:v;if($U&&$U._tag==='Some'&&$U.value&&typeof $U.value.httpBaseUrl==='string'){return $U.value.httpBaseUrl;}
}
}
}
return null;}
function _dD(envId,res){if(!res)return'';if(res._tag==='attachment')return envId+'|att|'+res.attachmentId;
if(res._tag==='media-file')return envId+'|mf|'+(res.threadId||'')+'|'+(res.path||'');
if(res._tag==='tool-output-image')return envId+'|toi|'+(res.threadId||'')+'|'+(res.itemId||'')+'|'+String(res.index||0);return envId+'|'+JSON.stringify(res);}
function _q(envId,resource){var ip=st.imgPreload;if(!st.config.imagePreload||!envId||!resource)return;var key=_dD(envId,resource);if(!key||ip.seenResources.has(key))return;
ip.seenResources.add(key);_cz(ip.seenResources,_cd);ip.resolveQueue.push({envId:envId,resource:resource});_bH();}
function _bH(){var ip=st.imgPreload;var reg=st.sharedRegistry;while(st.config.imagePreload&&ip.inflightResolves<_bQ&&ip.resolveQueue.length>0){var job=ip.resolveQueue.shift();
if(!job||!reg||!ip.assetsApi)continue;ip.inflightResolves+=1;(function(_bP){var done=false;var unsub=null;var _hr=setTimeout(_aV,_cW);function _aV(){if(done)return;done=true;
clearTimeout(_hr);if(typeof unsub==='function'){try{unsub();}catch(_){}
}
ip.inflightResolves=Math.max(0,ip.inflightResolves-1);_bH();}
try{var _hs=ip.assetsApi.createUrl({environmentId:_bP.envId,input:{resource:_bP.resource}
});unsub=reg.subscribe(_hs,function(res){if(!res)return;if(res._tag==='Success'&&res.value&&typeof res.value.relativeUrl==='string'){var rel=res.value.relativeUrl;var _a1=null;
if(/^https?:\/\//i.test(rel)){_a1=rel;}else{var _fE=_ed(_bP.envId)||(typeof location==='object'?location.origin:null);if(_fE){try{_a1=new URL(rel,_fE).toString();}catch(_){}
}
}
_aV();if(_a1)_1(_a1);}else if(res._tag==='Failure'){_aV();}
},{immediate:true});}catch(_){_aV();}
})(job);}
}
function _j(rawTarget){if(!rawTarget||typeof rawTarget!=='string')return null;var _bw=rawTarget.trim().replace(/^<|>$/g,'');if(!_bw||/^(?:data:|blob:|#)/i.test(_bw))return null;
try{_bw=decodeURI(_bw);}catch(_){}
if(/^https?:\/\//i.test(_bw))return{kind:'url',value:_bw,hostOnly:false};var _fF=_bw.split('#')[0].split('?')[0];
if(!/\.(?:png|jpe?g|webp|gif|bmp|avif|svg)$/i.test(_fF))return null;var _a=_fF;if(/^file:\/\/\/[a-zA-Z]:[\\/]/.test(_a)){_a=_a.slice('file:///'.length);
}else if(/^file:\/\//i.test(_a)){_a=_a.slice('file://'.length);}
if(!_a)return null;var _h0=_a.charAt(0)==='/'||/^[a-zA-Z]:[\\/]/.test(_a);return{kind:'path',value:_a,hostOnly:!_h0};}
function _V($h,envId,threadId,$l){if(!$h||$l.count>=$g)return;$l.count+=1;if($h.kind==='url'){_1($h.value);}else{var res={_tag:'media-file',threadId:threadId,path:$h.value};
if($h.hostOnly)res.hostOnly=true;_q(envId,res);}
}
function $_(markdown,envId,threadId,$l){if(typeof markdown!=='string')return;var _dj=[];if(markdown.indexOf('![')!==-1){
var _ht=/!\[[^\]]*\]\((?:<([^>]+)>|([^)\s]+))(?:\s+(?:"[^"]*"|'[^']*'))?\)/g;var m;while((m=_ht.exec(markdown))!==null)_dj.push(m[1]||m[2]);}
if(markdown.indexOf('<img')!==-1){var _gp=/<img\b[^>]*\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)')/gi;var hm;while((hm=_gp.exec(markdown))!==null)_dj.push(hm[1]||hm[2]);}
for(var i=_dj.length-1;i>=0&&$l.count<$g;i--){_V(_j(_dj[i]),envId,threadId,$l);}
}
function _dt(att){if(!att||typeof att!=='object'||!att.id)return false;if(att.type==='image')return true;var _f5=String(att.mimeType||'').toLowerCase();
return _f5.indexOf('image/')===0;}
function _bS(attachments,envId,$l){if(!Array.isArray(attachments)||attachments.length===0)return;for(var i=attachments.length-1;i>=0&&$l.count<$g;i--){var att=attachments[i];
if(!_dt(att))continue;$l.count+=1;if(_av(att.previewUrl))_1(att.previewUrl);_q(envId,{_tag:'attachment',attachmentId:att.id});}
}
function _dE(entry){if(!entry||typeof entry!=='object'||entry.type!=='image')return false;var src=entry.source&&typeof entry.source==='object'?entry.source:null;
if(src&&src.type!=='base64')return false;var _f5=String(src?(src.media_type||''):(entry.mimeType||'')).toLowerCase();
return /^image\/(?:png|jpe?g|webp|gif|bmp|avif|svg\+xml)$/i.test(_f5)||_f5.indexOf('image/')===0;}
function _bT(output){if(!output)return[];if(Array.isArray(output))return output;if(typeof output==='object'){if(Array.isArray(output.content))return output.content;
if(output.result&&typeof output.result==='object'){if(Array.isArray(output.result.content))return output.result.content;if(Array.isArray(output.result))return output.result;}
}
return[output];}
function _a8(item){if(!item||typeof item!=='object')return 0;if(item.type!=='dynamic_tool'||item.outputOmitted===true||item.viewedImagePath)return 0;var _gq=_bT(item.output);
var count=0;for(var i=0;i<_gq.length&&count<_b5;i++){if(_dE(_gq[i]))count+=1;}
return count;}
function _y(item,envId,threadId,$l){if(!item||typeof item!=='object'||$l.count>=$g)return;_bS(item.attachments,envId,$l);var _T=item.threadId||threadId;
if(typeof item.viewedImagePath==='string'&&item.viewedImagePath.trim()){_V(_j(item.viewedImagePath),envId,_T,$l);}
if(Array.isArray(item.images)){for(var ii=item.images.length-1;ii>=0&&$l.count<$g;ii--){var vi=item.images[ii];var vp=typeof vi==='string'?vi:(vi&&(vi.path||vi.url||vi.src));
if(vp)_V(_j(vp),envId,_T,$l);}
}
if(typeof item.text==='string')$_(item.text,envId,_T,$l);if(typeof item.markdown==='string')$_(item.markdown,envId,_T,$l);
if(typeof item.proposedPlan==='string')$_(item.proposedPlan,envId,_T,$l);var _eX=_a8(item);for(var ti=0;ti<_eX&&$l.count<$g;ti++){if(!item.id)break;$l.count+=1;
_q(envId,{_tag:'tool-output-image',threadId:_T,itemId:item.id,index:ti});}
}
function $4(_D,envId,threadId){if(!_D||typeof _D!=='object')return 0;var $l={count:0};if(Array.isArray(_D.visibleTurnItems)){
for(var vi=_D.visibleTurnItems.length-1;vi>=0&&$l.count<$g;vi--){var _dV=_D.visibleTurnItems[vi];_y(_dV&&_dV.item?_dV.item:_dV,envId,threadId,$l);}
}
if(Array.isArray(_D.turnItems)){for(var ti=_D.turnItems.length-1;ti>=0&&$l.count<$g;ti--){var _dW=_D.turnItems[ti];_y(_dW&&_dW.item?_dW.item:_dW,envId,threadId,$l);}
}
if(Array.isArray(_D.messages)){for(var mi=_D.messages.length-1;mi>=0&&$l.count<$g;mi--){_y(_D.messages[mi],envId,threadId,$l);}
}
return $l.count;}
function _cf(envId,threadId){var reg=st.sharedRegistry;if(!reg||!(reg.nodes instanceof Map))return null;var key='environment-thread-state:'+envId+'\u0000'+threadId;
var _4=reg.nodes.values();var $W;while(!($W=_4.next()).done){var node=$W.value;var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(lbl===key){
var val=node._value;if(val&&val._tag==='Success')val=val.value;if(val&&val.data&&val.data._tag==='Some'&&val.data.value){return val.data.value;}
}
}
return null;}
function _ap(envId,threadId,versionKey,_d_){var ip=st.imgPreload;if(!st.config.imagePreload||!envId||!threadId)return;var tKey=envId+'\u0000'+threadId;
var _gX=String(versionKey||'1');if(ip.hydratedVersions.get(tKey)===_gX||ip.activeHydrates[tKey])return;for(var i=0;i<ip.hydrateQueue.length;i++){if(ip.hydrateQueue[i].tKey===tKey){
ip.hydrateQueue[i].versionKey=_gX;if(_d_){var moved=ip.hydrateQueue.splice(i,1)[0];ip.hydrateQueue.unshift(moved);}
return;}
}
var job={tKey:tKey,envId:envId,threadId:threadId,versionKey:_gX};if(_d_)ip.hydrateQueue.unshift(job);else ip.hydrateQueue.push(job);$a();_K();}
function _K(){var ip=st.imgPreload;var reg=st.sharedRegistry;while(st.config.imagePreload&&ip.inflightHydrates<_bR&&ip.hydrateQueue.length>0){var job=ip.hydrateQueue.shift();
if(!job)continue;if(ip.hydratedVersions.get(job.tKey)===job.versionKey||ip.activeHydrates[job.tKey])continue;var _dv=_cf(job.envId,job.threadId);if(_dv){
ip.hydratedVersions.set(job.tKey,job.versionKey);$4(_dv,job.envId,job.threadId);continue;}
if(!reg||!ip.threadStore||typeof ip.threadStore.stateAtom!=='function'){continue;}
ip.activeHydrates[job.tKey]=true;ip.inflightHydrates+=1;(function(_bP){var _ce=false;var _bx=null;var unsub=null;function _a7(_fq){if(_ce)return;_ce=true;clearTimeout(_c2);
if(_bx)clearTimeout(_bx);if(typeof unsub==='function'){try{unsub();}catch(_){}
}
delete ip.activeHydrates[_bP.tKey];ip.inflightHydrates=Math.max(0,ip.inflightHydrates-1);if(_fq)ip.hydratedVersions.set(_bP.tKey,_bP.versionKey);$a();_K();}
var _c2=setTimeout(function(){_a7(false);},_cX);try{var stateAtom=ip.threadStore.stateAtom({environmentId:_bP.envId,threadId:_bP.threadId});
unsub=reg.subscribe(stateAtom,function(val){if(!val)return;var raw=val&&val._tag==='Success'?val.value:val;if(raw&&raw.data&&raw.data._tag==='Some'&&raw.data.value){
$4(raw.data.value,_bP.envId,_bP.threadId);if(!_bx){_bx=setTimeout(function(){_a7(true);},350);}
}else if(raw&&raw.error){_a7(false);}
},{immediate:true});}catch(_){_a7(false);}
})(job);}
}
function _a9(){var ip=st.imgPreload;if(!st.config.imagePreload||!st.sharedRegistry)return;var _m=[];var _gY=Object.create(null);
var $8=Array.isArray(st.radar.threads)?st.radar.threads:[];var _fG={completed:0,attention:0,running:1,idle:2};for(var i=0;i<$8.length;i++){var item=$8[i];
if(!item||!item.id||!item.environmentId)continue;var k=item.environmentId+'\u0000'+item.id;_gY[k]=true;_m.push({envId:item.environmentId,threadId:item.id,
priority:_fG[item.bucket]!==undefined?_fG[item.bucket]:2,updatedAt:item.updatedAt||0,versionKey:String(item.completedAtMs||item.runId||item.updatedAt||'1')
});}
if(_m.length===0&&ip.threadsAtom){try{var raw=st.sharedRegistry.get(ip.threadsAtom);var $U=raw&&raw._tag==='Success'?raw.value:raw;var arr=Array.isArray($U)?$U:[];
for(var j=0;j<arr.length;j++){var t=arr[j];if(!t||!t.id||!t.environmentId)continue;if(t.archived===true||t.deleted===true)continue;
if(t.archivedAt!==null&&t.archivedAt!==undefined&&t.archivedAt!=='')continue;var ver=String((t.latestRun&&(t.latestRun.completedAt||t.latestRun.id))||t.updatedAt||'1');_m.push({
envId:String(t.environmentId),threadId:String(t.id),priority:1,updatedAt:Number(t.updatedAt||0)||0,versionKey:ver
});}
}catch(_){}
}
_m.sort(function(a,b){if(a.priority!==b.priority)return a.priority-b.priority;return(b.updatedAt||0)-(a.updatedAt||0);});var top=_m.slice(0,_cQ);for(var n=0;n<top.length;n++){
_ap(top[n].envId,top[n].threadId,top[n].versionKey,false);}
_K();}
function preloadThreadImages(envId,threadId,versionKey,_d_){if(!st.config.imagePreload||!envId||!threadId)return false;_a6().then(function(_f6){
if(!st.config.imagePreload||!_f6)return;_ap(String(envId),String(threadId),String(versionKey||Date.now()),_d_!==false);_K();});return true;}
async function _7(){if(!st.config.imagePreload)return;var _f6=await _a6();var reg=st.sharedRegistry;if(!st.config.imagePreload||!_f6||!reg||!(reg.nodes instanceof Map))return;
var _gr='environment-thread-state:';var _4=reg.nodes.values();var $W;while(!($W=_4.next()).done){var node=$W.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(typeof lbl!=='string'||lbl.indexOf(_gr)!==0)continue;var _gZ=lbl.slice(_gr.length);
var sep=_gZ.indexOf('\u0000');if(sep<=0)continue;var envId=_gZ.slice(0,sep);var threadId=_gZ.slice(sep+1);if(!envId||!threadId)continue;var val=node._value;
if(val&&val._tag==='Success')val=val.value;if(!val||!val.data||val.data._tag!=='Some'||!val.data.value)continue;$4(val.data.value,envId,threadId);}
_a9();}
function _g(){var ip=st.imgPreload;if(st.config.imagePreload){_cR();_bk();if(!ip.initialScanTimer){ip.initialScanTimer=setTimeout(function(){ip.initialScanTimer=null;_7();},700);}
if(!ip.scanTimer){ip.scanTimer=setInterval(_7,_cy);}
}else{_c0();if(ip.initialScanTimer){clearTimeout(ip.initialScanTimer);ip.initialScanTimer=null;}
if(ip.scanTimer){clearInterval(ip.scanTimer);ip.scanTimer=null;}
ip.urlQueue.length=0;ip.resolveQueue.length=0;ip.hydrateQueue.length=0;ip.warmRing.length=0;_ec();}
$a();}
var _hF=['[data-t3-focus-ui="true"]{','--a:rgba(255,255,255,0.94);--b:rgba(15,23,42,0.08);--c:0 22px 54px rgba(15,23,42,0.16),0 2px 10px rgba(15,23,42,0.06);',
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
'.t3f-tact{font-size:11px;font-weight:600;padding:3px 8px;border-radius:999px;flex-shrink:0;background:var(--q);color:var(--r);}',
'.t3f-qp{left:16px;bottom:84px;z-index:2147483635;gap:5px;padding:4px 6px;',
'border-radius:12px;overflow-x:auto;scrollbar-width:none;background:var(--v);border:1px solid var(--b);box-shadow:var(--w);}','.t3f-qp::-webkit-scrollbar{display:none;}',
'.t3f-qptog{flex-shrink:0;border:none;border-radius:8px;padding:4px 8px;font-size:11px;font-weight:600;white-space:nowrap;background:var(--q);color:var(--r);}',
'.t3f-qpchip{flex-shrink:0;border-radius:8px;padding:4px 9px;font-size:11.5px;font-weight:500;white-space:nowrap;background:var(--x);border:1px solid var(--f);color:var(--h);}',
'.t3f-lb{inset:0;z-index:2147483647;background:rgba(2,6,23,0.92);backdrop-filter:blur(12px);',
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
'.t3f-dr{width:min(512px,calc(100vw - 24px));max-height:calc(100vh - 32px);overflow-y:auto;-webkit-overflow-scrolling:touch;border-radius:18px;',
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
'.t3f-list{max-height:260px;overflow-y:auto;margin-bottom:9px;}.t3f-empty{padding:24px 12px;text-align:center;font-size:12px;color:var(--i);}',
'.t3f-rbtn{width:100%;gap:9px;padding:8px 12px;background:transparent;border:none;text-align:left;}',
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
].join('');function $Z(){_f1(_fw,_hF,true);}
function _b(el,_dN){if(el)el.setAttribute('data-t3-dark',_dN?'1':'0');return el;}
function mk(tag,cls,txt,_n){var el=doc.createElement(tag);if(cls)el.setAttribute('class',cls);if(txt!==undefined&&txt!==null)el.textContent=txt;if(_n)_n.appendChild(el);return el;}
function _2(){var _n=doc.head||doc.documentElement;if(!_n)return;var $9=doc.getElementById(_Y);if(!st.config.litongTheme){if($9&&$9.parentNode)$9.parentNode.removeChild($9);
if(st.cssObserver){try{st.cssObserver.disconnect();}catch(_){}
st.cssObserver=null;}
return;}
if(!$9){$9=doc.createElement('style');$9.id=_Y;}
if($9.textContent!==_dR)$9.textContent=_dR;if($9.parentNode!==_n||_n.lastElementChild!==$9){_n.appendChild($9);}
if(!st.cssObserver&&typeof MutationObserver!=='undefined'){st.cssObserver=new MutationObserver(function(){if(!st.config.litongTheme)return;var cur=doc.getElementById(_Y);
var p=doc.head||doc.documentElement;if(!cur||!p||p.lastElementChild===cur)return;var now=Date.now();if(now-st.cssMoveWindowStart>1000){st.cssMoveWindowStart=now;st.cssMoveCount=0;}
if(st.cssMoveCount>=8)return;st.cssMoveCount+=1;p.appendChild(cur);});st.cssObserver.observe(_n,{childList:true});}
}
var _ee=['[data-slot="sidebar"] [data-sidebar-row],','[data-slot="sidebar"] [data-sidebar-row] *:not(input):not(textarea):not([contenteditable="true"]),',
'[data-slot="sidebar"] [role="option"],','[data-slot="sidebar"] [role="option"] *:not(input):not(textarea):not([contenteditable="true"]) {',
'  -webkit-touch-callout: none !important;','  -webkit-user-select: none !important;','  user-select: none !important;','}','[data-slot="sidebar"] input,',
'[data-slot="sidebar"] textarea,','[data-slot="sidebar"] [contenteditable="true"] {','  -webkit-touch-callout: default !important;','  -webkit-user-select: text !important;',
'  user-select: text !important;','}'
].join('\n');function _a_(){_f1(_aO,_ee,st.config.longPressContextMenu);}
function _at(e){return(e&&typeof e.pointerId==='number')?e.pointerId:0;}
function _cg(el){if(!el||el.nodeType!==1)return false;var tag=el.tagName?el.tagName.toUpperCase():'';if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return true;
if(el.isContentEditable)return true;if(typeof el.getAttribute==='function'){var ce=el.getAttribute('contenteditable');if(ce===''||ce==='true'||ce==='plaintext-only')return true;}
return false;}
function _bV(el){if(!el||el.nodeType!==1)return false;if(typeof el.getAttribute==='function'){if(el.getAttribute('data-t3-focus-ui')==='true')return true;
if(el.getAttribute('role')==='menu')return true;}
if(el.classList&&typeof el.classList.contains==='function'&&el.classList.contains('dropdown-glass')){return true;}
return false;}
function _eY(el){var cur=(el&&el.nodeType===3)?el.parentNode:el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('.dropdown-glass, [role="menu"]'))return true;
}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(_bV(cur)&&(!cur.getAttribute||cur.getAttribute('data-t3-focus-ui')!=='true'))return true;cur=cur.parentNode;}
return false;}
function _bl(el){if(!el)return false;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];if(k.indexOf('__reactProps$')===0){var _he=el[k];
if(_he&&typeof _he.onContextMenu==='function')return true;}
}
}catch(_){}
return false;}
function _dX(el){var cur=el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('[data-slot="sidebar"]'))return true;}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(typeof cur.getAttribute==='function'&&cur.getAttribute('data-slot')==='sidebar')return true;cur=cur.parentNode;}
return false;}
function _ch(_gS){var el=_gS;if(el&&el.nodeType===3)el=el.parentNode;if(!el||el.nodeType!==1)return null;var _cA=el;while(_cA&&_cA!==document&&_cA!==doc.documentElement){
if(_cg(_cA)||_bV(_cA))return null;_cA=_cA.parentNode;}
var cur=el;while(cur&&cur!==document&&cur!==doc.body&&cur!==doc.documentElement&&cur.id!=='root'){if(typeof cur.oncontextmenu==='function')return cur;if(_bl(cur))return cur;
if(typeof cur.getAttribute==='function'){if(cur.getAttribute('data-sidebar-row')!==null)return cur;if(cur.getAttribute('role')==='option'&&_dX(cur))return cur;
if(cur.getAttribute('data-thread-item')!==null||cur.getAttribute('data-testid')==='sidebar-project-folder'){if(typeof cur.querySelector==='function'){
var row=cur.querySelector('[data-sidebar-row]');if(row)return row;}
}
}
cur=cur.parentNode;}
return null;}
function _aP(x,y){if(!document||!doc.body||typeof doc.createElement!=='function')return;try{$Z();var _a$=mk('div','t3f-ripple');_a$.setAttribute('data-t3-focus-ui','true');
_a$.style.cssText='left:'+Math.round(x-20)+'px;top:'+Math.round(y-20)+'px;';doc.body.appendChild(_a$);var _ci=function(){_a$.style.transform='scale(1.15)';_a$.style.opacity='0';};
if(typeof requestAnimationFrame==='function')requestAnimationFrame(_ci);else setTimeout(_ci,16);setTimeout(function(){if(_a$.parentNode)_a$.parentNode.removeChild(_a$);},260);
}catch(_){}
}
function $d(){var lp=st.longPress;if(lp.timer){clearTimeout(lp.timer);lp.timer=null;}
lp.pointerId=null;lp.rawTarget=null;lp.target=null;}
function _ba(){var lp=st.longPress;lp.timer=null;if(!st.config.longPressContextMenu||!lp.target||lp.target.isConnected===false){$d();return;}
var target=lp.target;var rawTarget=(lp.rawTarget&&lp.rawTarget.isConnected!==false)?lp.rawTarget:target;var _h1=(lp.pointerId!==null)?lp.pointerId:0;
var _hu=lp.pointerType||'touch';var clientX=lp.lastX;var clientY=lp.lastY;var screenX=lp.screenX;var screenY=lp.screenY;lp.triggered=true;lp.suppressNativeCtxUntil=Date.now()+900;
if(typeof PointerEvent==='function'&&rawTarget&&typeof rawTarget.dispatchEvent==='function'){lp.ignoringSyntheticCancel=true;try{
rawTarget.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,cancelable:true,composed:true,pointerId:_h1,pointerType:_hu,isPrimary:true
}));}catch(_){}finally{lp.ignoringSyntheticCancel=false;}
}
try{var sel=(typeof window.getSelection==='function')?window.getSelection():null;if(sel&&sel.rangeCount>0&&typeof sel.removeAllRanges==='function')sel.removeAllRanges();}catch(_){}
var _dY=false;lp.dispatchingSynthetic=true;try{var _dZ=null;if(typeof MouseEvent==='function'){_dZ=new MouseEvent('contextmenu',{bubbles:true,cancelable:true,composed:true,view:$b,
button:2,buttons:2,clientX:clientX,clientY:clientY,screenX:screenX,screenY:screenY
});}else if(document&&typeof doc.createEvent==='function'){_dZ=doc.createEvent('MouseEvents');_dZ.initMouseEvent('contextmenu',true,true,$b,0,screenX,screenY,clientX,clientY,
false,false,false,false,2,null
);}
if(_dZ&&typeof target.dispatchEvent==='function'){target.dispatchEvent(_dZ);_dY=true;}
}catch(_){}finally{lp.dispatchingSynthetic=false;}
if(_dY){lp.triggerCount+=1;_aP(clientX,clientY);try{if(typeof navigator!=='undefined'&&typeof navigator.vibrate==='function')navigator.vibrate(15);}catch(_){}
$a();}
}
function _by(){var lp=st.longPress;if(lp.installed||typeof window==='undefined'||typeof window.addEventListener!=='function')return;lp.installed=true;
window.addEventListener('pointerdown',function(e){if(!st.config.longPressContextMenu)return;if(e.isPrimary===false){$d();return;}
lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;$d();if(e.pointerType==='mouse')return;
if(typeof e.button==='number'&&e.button!==0)return;var target=_ch(e.target);if(!target)return;lp.pointerId=_at(e);lp.pointerType=e.pointerType||'touch';
lp.rawTarget=(e.target&&e.target.nodeType===3)?e.target.parentNode:e.target;lp.target=target;lp.startX=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:0;
lp.startY=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:0;lp.lastX=lp.startX;lp.lastY=lp.startY;
lp.screenX=(typeof e.screenX==='number'&&Number.isFinite(e.screenX))?e.screenX:lp.startX;lp.screenY=(typeof e.screenY==='number'&&Number.isFinite(e.screenY))?e.screenY:lp.startY;
lp.timer=setTimeout(_ba,_eJ);},true);window.addEventListener('pointermove',function(e){if(!lp.timer||_at(e)!==lp.pointerId)return;
var cx=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:lp.lastX;var cy=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:lp.lastY;lp.lastX=cx;
lp.lastY=cy;if(typeof e.screenX==='number'&&Number.isFinite(e.screenX))lp.screenX=e.screenX;if(typeof e.screenY==='number'&&Number.isFinite(e.screenY))lp.screenY=e.screenY;
if(Math.hypot(cx-lp.startX,cy-lp.startY)>_cT)$d();},true);window.addEventListener('pointerup',function(e){if(lp.pointerId===null||_at(e)!==lp.pointerId)return;if(lp.triggered){
if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$d();},true);window.addEventListener('pointercancel',function(e){if(lp.ignoringSyntheticCancel)return;if(lp.pointerId===null||_at(e)!==lp.pointerId)return;if(lp.triggered){
lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$d();},true);window.addEventListener('touchstart',function(e){if(!st.config.longPressContextMenu)return;if(e.touches&&e.touches.length>1)$d();else if(!lp.triggered){
lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
},{capture:true,passive:true});window.addEventListener('touchend',function(e){if(!st.config.longPressContextMenu)return;if(lp.triggered||Date.now()<lp.suppressTouchEndUntil){
if(e.cancelable!==false&&typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=0;}
},{capture:true,passive:false});window.addEventListener('scroll',function(){if(lp.timer)$d();},{capture:true,passive:true});window.addEventListener('contextmenu',function(e){
if(!lp.dispatchingSynthetic&&(lp.triggered||Date.now()<lp.suppressNativeCtxUntil)){if(typeof e.preventDefault==='function')e.preventDefault();
if(typeof e.stopPropagation==='function')e.stopPropagation();if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();}
},true);['click','mousedown','mouseup'].forEach(function(_gT){window.addEventListener(_gT,function(e){if(Date.now()<lp.suppressClickUntil&&!_eY(e.target)){
if(typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();
if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();if(_gT==='click')lp.suppressClickUntil=0;}
},true);});}
function _z(){var lp=st.longPress;_a_();if(!st.config.longPressContextMenu){$d();lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
$a();}
var _eL=2500;var _bI=2000;var _c3=35;function $0(v){if(typeof v==='number')return Number.isFinite(v)?v:0;if(typeof v==='string'){var _A=v.trim();if(!_A)return 0;
if(/^\d+$/.test(_A)){var num=Number(_A);return Number.isFinite(num)?num:0;}
var $h=Date.parse(_A);return Number.isFinite($h)?$h:0;}
return 0;}
function _c4(raw){if(!raw||typeof raw!=='object')return'';if(raw.latestRun&&typeof raw.latestRun==='object'){return String(raw.latestRun.runId||raw.latestRun.id||'');}
return String(raw.latestRunId||raw.runId||'');}
function _ef(raw,pendingCount){var completedAtMs=0,runStatus='';
function res(b,r,k,ls){return{bucket:b,reason:r||'',attentionKey:k||'',completedAtMs:completedAtMs,latestRunStatus:ls!==undefined?ls:runStatus};}
if(!raw||typeof raw!=='object')return res('idle');var rt=(raw.runtime&&typeof raw.runtime==='object')?raw.runtime:null;var rts=String((rt&&rt.status)||'').toLowerCase();
var _h9=String((rt&&rt.lastErrorClass)||'').toLowerCase();var lt=(raw.latestRun&&typeof raw.latestRun==='object')?raw.latestRun:null;
runStatus=String((lt&&(lt.status||lt.state||lt.phase))||raw.runStatus||raw.status||raw.phase||'').toLowerCase();var runId=_c4(raw);
completedAtMs=Math.max($0(lt&&lt.completedAt),$0(raw.completedAt));var _cj=$0(raw.lastVisitedAt);
var _h_=completedAtMs>0&&runStatus!=='interrupted'&&runStatus!=='cancelled'&&(_cj<=0||completedAtMs>_cj);
var _g0=runStatus==='failed'&&(_cj<=0||completedAtMs<=0||completedAtMs>_cj);var _h$=String(raw.attentionReason||raw.blockedReason||raw.error||'').toLowerCase();
var _ck=Number(pendingCount||raw.pendingRequestCount||raw.pendingApprovalCount||0);if(Array.isArray(raw.pendingRequests))_ck=Math.max(_ck,raw.pendingRequests.length);
if(Array.isArray(raw.pendingApprovals))_ck=Math.max(_ck,raw.pendingApprovals.length);var sub=String(raw.pendingSubagentRequest||'').toLowerCase();
if(raw.hasPendingApprovals===true||sub==='approval'||raw.needsApproval===true||runStatus==='approval'||runStatus==='needs_approval'||_ck>0)return res('attention','approval','approval:'+(runId||_ck||'1'));
if(raw.hasPendingUserInput===true||sub==='user_input'||raw.needsInput===true||runStatus==='input'||runStatus==='needs_input'||(!rt&&!lt&&String(raw.status||'').toLowerCase()==='waiting'))return res('attention','input','input:'+(runId||'1'));
if(Number(raw.pendingGuestMessageCount||0)>0||runStatus==='request')return res('attention','request','request:'+Number(raw.pendingGuestMessageCount||1));
if((rts==='failed'&&_h9==='usage_limit')||runStatus==='limited')return res('attention','limited','limited:'+(runId||'1'));
if(rts==='failed'||raw.hasError===true||_h$==='failed'||(/^(?:failed|error|errored)$/.test(runStatus)&&(_g0||!rt)))return res('attention','failed','failed:'+(runId||completedAtMs||'1'));
if(/^(?:preparing|queued|starting|running|waiting)$/.test(rts)||/^(?:preparing|queued|starting|running|working|waiting_for_children)$/.test(runStatus)||raw.isRunning===true||raw.running===true)
return res('running',(rts==='running'&&raw.blockedOnThreadWait===true)?'waiting':(rts||runStatus||'running'));
if(!raw.hasPendingUserInput&&raw.interactionMode==='plan'&&raw.hasActionableProposedPlan===true)return res('attention','plan','plan:'+(runId||'1'));
if((runStatus==='completed'&&_h_)||(completedAtMs===0&&_cj===0&&/^(?:completed|done|succeeded)$/.test(runStatus))||raw.unread===true||raw.hasUnread===true||Number(raw.unreadCount||0)>0)return res('completed','completed','',runStatus||'completed');
return res('idle');}
function _cl(envId,threadId){if(envId&&threadId)return'/'+encodeURIComponent(envId)+'/'+encodeURIComponent(threadId);if(threadId)return'/'+encodeURIComponent(threadId);return'';}
function _W(val){if(!val)return[];if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;if(!val)return[];if(Array.isArray(val))return val;
if(typeof Symbol!=='undefined'&&Symbol.iterator&&typeof val[Symbol.iterator]==='function'){var _eg=[];try{for(var entry of val){
if(Array.isArray(entry)&&entry.length===2&&entry[1]&&typeof entry[1]==='object')_eg.push(entry[1]);else _eg.push(entry);}
return _eg;}catch(_){}
}
if(val instanceof Map||(typeof val.forEach==='function'&&typeof val.size==='number')){var arr=[];val.forEach(function(item){arr.push(item);});return arr;}
if(typeof val==='object')return Object.keys(val).map(function(k){return val[k];});return[];}
function _eh(val){var set=Object.create(null);if(!val)return set;if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;try{
if(val&&typeof val.forEach==='function')val.forEach(function(k){set[String(k)]=true;});else if(Array.isArray(val)){for(var i=0;i<val.length;i++)set[String(val[i])]=true;}
}catch(_){}
return set;}
function _B(item){if(!item||typeof item!=='object'||typeof item.id!=='string')return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item||'cwd'in item)return true;if((typeof item.title==='string'||typeof item.name==='string')&&
!('projectId'in item)&&!('latestRun'in item)&&!('runtime'in item)&&!('archivedAt'in item)&&!('threadId'in item)&&!('status'in item)&&!('isRunning'in item)
)return true;return false;}
function _cB(item){if(!item||typeof item!=='object')return false;if(_B(item))return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item)return false;var _h2=typeof item.id==='string'||typeof item.threadId==='string';
if(!_h2)return false;return('projectId'in item||'latestRun'in item||'runtime'in item||'hasPendingApprovals'in item||'hasPendingUserInput'in item||'archivedAt'in item||
'lastVisitedAt'in item||'pendingGuestMessageCount'in item||'status'in item||'phase'in item||'isRunning'in item||'unread'in item||'hasUnread'in item||'unreadCount'in item
);}
function _L(registry,atom,result){try{var val=registry.get(atom);var entries=_W(val);if(entries.length===0)return;var _f7=entries[0];if(!result.projectsAtom&&_B(_f7)){
result.projectsAtom=atom;return;}
if(!result.threadsAtom&&_cB(_f7)){result.threadsAtom=atom;if(!result.source)result.source='duck-node';return;}
if(!result.pendingAtom&&val instanceof Map&&entries.length>0&&Array.isArray(_f7)){result.pendingAtom=atom;}
}catch(_){}
}
function _cC($S,result){if(!$S||typeof $S!=='object')return;if('visibleThreadShellsAtom'in $S&&_J($S.visibleThreadShellsAtom)){result.threadsAtom=$S.visibleThreadShellsAtom;
result.source='entities-visible';}else if('threadShellsAtom'in $S&&_J($S.threadShellsAtom)&&result.source!=='entities-visible'){result.threadsAtom=$S.threadShellsAtom;
result.source='entities-all';}
if('projectsAtom'in $S&&_J($S.projectsAtom))result.projectsAtom=$S.projectsAtom;
if('hiddenThreadKeysAtom'in $S&&_J($S.hiddenThreadKeysAtom))result.hiddenKeysAtom=$S.hiddenThreadKeysAtom;}
async function _c5(registry,$3){var _M={threadsAtom:null,projectsAtom:null,hiddenKeysAtom:null,pendingAtom:null,source:''};var _f8=/\/assets\/entities-[^/?#]+\.js(?:[?#]|$)/i;
for(var i=0;i<$3.length;i++){var url=$3[i];if(!_f8.test(url))continue;try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++)_cC(mod[keys[k]],_M);
if(!_M.threadsAtom||!_M.projectsAtom){for(var j=0;j<keys.length;j++){var _dF=mod[keys[j]];if(_J(_dF))_L(registry,_dF,_M);else if(_dF&&typeof _dF==='object'){
var _aW=Object.keys(_dF);for(var s=0;s<_aW.length;s++){if(_J(_dF[_aW[s]]))_L(registry,_dF[_aW[s]],_M);}
}
}
}
}catch(_){}
}
if(_M.threadsAtom&&_M.projectsAtom)return _M;if(registry&&registry.nodes instanceof Map){registry.nodes.forEach(function(_,_fY){if(_J(_fY))_L(registry,_fY,_M);});}
return _M;}
function _b6(){var items=[];try{var _dk=doc.querySelectorAll('a[href]');var _3=Object.create(null);for(var i=0;i<_dk.length;i++){var a=_dk[i];var href=a.getAttribute('href')||'';
var m=href.match(/^\/([^/?#]+)\/([^/?#]+)(?:[?#]|$)/);if(!m)continue;var envId=decodeURIComponent(m[1]);var threadId=decodeURIComponent(m[2]);
if(envId==='assets'||envId==='settings'||envId==='api')continue;var key=envId+':'+threadId;if(_3[key])continue;_3[key]=true;
var title=(a.textContent||'').replace(/\s+/g,' ').trim();if(!title)continue;var cls=(a.className||'')+' '+(a.innerHTML||'');var bucket='idle';var reason='';
if(/animate-spin|spinner|running|text-sky-|bg-sky-/i.test(cls)){bucket='running';reason='running';}
else if(/failed|destructive|error|red-|amber-|approval|waiting/i.test(cls)){bucket='attention';reason=/failed|error|red-/i.test(cls)?'failed':'input';}
items.push({id:threadId,environmentId:envId,title:title.slice(0,80),projectName:'',bucket:bucket,reason:reason,attentionKey:bucket==='attention'?(reason+':dom'):'',
completedAtMs:0,latestRunStatus:'',routePath:'/'+m[1]+'/'+m[2],updatedAt:Date.now()-i*1000,runId:''
});}
}catch(_){}
return items;}
function _C(_S,_ag,$1,_eP){var _aF=Object.create(null);for(var p=0;p<_ag.length;p++){var _D=_ag[p];if(_D&&typeof _D.id==='string'){var _c6=String(_D.title||_D.name||'').trim();
if(_c6){_aF[_D.id]=_c6;if(_D.environmentId)_aF[String(_D.environmentId)+':'+_D.id]=_c6;}
}
}
var _c7=_eh(_eP);var _bm=Object.create(null);if($1 instanceof Map){$1.forEach(function(val,key){var count=Array.isArray(val)?val.length:Number(val||0);
if(key&&count>0)_bm[String(key)]=count;});}else if($1&&typeof $1==='object'){Object.keys($1).forEach(function(key){
var count=Array.isArray($1[key])?$1[key].length:Number($1[key]||0);if(count>0)_bm[String(key)]=count;});}
var _o=[];for(var i=0;i<_S.length;i++){var t=_S[i];if(!t||typeof t!=='object'||_B(t))continue;if(t.archived===true||t.deleted===true)continue;
if(t.archivedAt!==null&&t.archivedAt!==undefined&&t.archivedAt!=='')continue;var id=String(t.id||t.threadId||'');if(!id)continue;var envId=String(t.environmentId||t.envId||'');
if(_c7[envId+'\u0000'+id]||_c7[envId+':'+id]||_c7[id])continue;var _d0=String(t.projectId||'');var title=String(t.title||t.name||'未命名会话').trim();var cls=_ef(t,_bm[id]||0);
var updatedAt=Math.max($0(t.updatedAt),$0(t.lastActivityAt),$0(t.latestUserMessageAt),$0(t.latestRun&&(t.latestRun.completedAt||t.latestRun.startedAt||t.latestRun.requestedAt)),
$0(t.runtime&&t.runtime.updatedAt),$0(t.createdAt),0
);var _g1=String(t.projectName||(_d0&&envId&&_aF[envId+':'+_d0])||(_d0&&_aF[_d0])||''
);_o.push({id:id,environmentId:envId,title:title.slice(0,96),projectName:_g1.slice(0,48),bucket:cls.bucket,reason:cls.reason,attentionKey:cls.attentionKey,
completedAtMs:cls.completedAtMs,latestRunStatus:cls.latestRunStatus,routePath:_cl(envId,id),updatedAt:updatedAt,runId:_c4(t)
});}
var _d1={attention:0,running:1,completed:2,idle:3};_o.sort(function(a,b){var wa=_d1[a.bucket]!==undefined?_d1[a.bucket]:4;var wb=_d1[b.bucket]!==undefined?_d1[b.bucket]:4;
if(wa!==wb)return wa-wb;return(b.updatedAt||0)-(a.updatedAt||0);});var attentionCount=0;var runningCount=0;var completedCount=0;for(var n=0;n<_o.length;n++){
if(_o[n].bucket==='attention')attentionCount+=1;else if(_o[n].bucket==='running')runningCount+=1;else if(_o[n].bucket==='completed')completedCount+=1;}
return{attentionCount:attentionCount,runningCount:runningCount,completedCount:completedCount,totalCount:_o.length,threads:_o.slice(0,40)
};}
function _ei(kind){if(!st.config.radarSound)return;try{var Ctx=$b.AudioContext||$b.webkitAudioContext||(typeof AudioContext!=='undefined'?AudioContext:null);if(!Ctx)return;
var ctx=new Ctx();var now=ctx.currentTime;var _hf=(kind==='failed')?[520,420]:(kind==='attention'?[660,880]:[587,784]);for(var i=0;i<_hf.length;i++){var osc=ctx.createOscillator();
var gain=ctx.createGain();osc.type='sine';osc.frequency.value=_hf[i];var t0=now+i*0.11;gain.gain.setValueAtTime(0.0001,t0);gain.gain.exponentialRampToValueAtTime(0.08,t0+0.02);
gain.gain.exponentialRampToValueAtTime(0.0001,t0+0.14);osc.connect(gain);gain.connect(ctx.destination);osc.start(t0);osc.stop(t0+0.16);}
setTimeout(function(){try{ctx.close();}catch(_){}},600);}catch(_){}
}
function _bJ(){if(st.toast.timer){clearTimeout(st.toast.timer);st.toast.timer=null;}
if(st.toast.el&&st.toast.el.parentNode){st.toast.el.parentNode.removeChild(st.toast.el);}
st.toast.el=null;}
function _cm(_cc){if(!document||!doc.body||typeof doc.createElement!=='function')return;$Z();_bJ();var box=mk('div','t3f-toast');box.setAttribute('data-t3-focus-ui','true');
_b(box,_d());if(_cc.onClick)box.style.cursor='pointer';var dot=mk('span','t3f-dot','',box);dot.style.background=_cc.dotColor||'#3B82F6';var _fH=mk('div','t3f-col','',box);
mk('div','t3f-tt',_cc.title||'',_fH);if(_cc.sub)mk('div','t3f-st',_cc.sub,_fH);if(_cc.actionLabel)mk('span','t3f-tact',_cc.actionLabel,box);if(_cc.onClick){
box.addEventListener('click',function(){var fn=_cc.onClick;_bJ();fn();});}
doc.body.appendChild(box);st.toast.el=box;st.toast.timer=setTimeout(_bJ,_cc.durationMs||4800);}
function _bn(text,_hb){var dot=_hb==='error'?'#EF4444':(_hb==='amber'?'#F59E0B':(_hb==='green'?'#22C55E':'#3B82F6'));_cm({title:text,dotColor:dot,durationMs:2400});}
function _bW(kind,reason){if(reason==='approval')return'待审批';if(reason==='input')return'待输入';if(reason==='plan')return'方案待确认';if(reason==='request')return'有新消息';
if(reason==='limited')return'额度受限';if(kind==='failed'||reason==='failed')return'执行出错';if(kind==='completed')return'已完成';if(reason==='waiting')return'等待中';return'运行中';}
function _ae(item,kind){st.radar.alertCount+=1;var _gs=_bW(kind,item&&item.reason);var dotColor=(kind==='failed')?'#EF4444':(kind==='completed'?'#22C55E':'#F59E0B');_ei(kind);_cm({
dotColor:dotColor,title:'['+_gs+'] '+((item&&item.title)||'会话状态更新'),sub:(item&&item.projectName)?(item.projectName+' · 点击立即切换'):'点击立即切换至此会话',actionLabel:'切换',durationMs:4800,
onClick:function(){if(item&&item.id)_af(item.environmentId||'',item.id);}
});}
function _af(environmentId,threadId){var env=String(environmentId||'').trim();var tid=String(threadId||'').trim();if(!tid)return false;try{
var _g2=doc.querySelectorAll('[data-sidebar-row]');for(var r=0;r<_g2.length;r++){var _gt=_g2[r].getAttribute('data-sidebar-row')||'';if(_gt===tid||_gt.indexOf(tid)!==-1){
_g2[r].click();return true;}
}
var _dk=doc.querySelectorAll('a[href]');for(var i=0;i<_dk.length;i++){var href=_dk[i].getAttribute('href')||'';
if(href.indexOf('/'+tid)!==-1&&(!env||href.indexOf('/'+env+'/')!==-1)){_dk[i].click();return true;}
}
}catch(_){}
var path=_cl(env,tid);try{if(typeof history!=='undefined'&&typeof history.pushState==='function'){history.pushState({},'',path);
if(typeof PopStateEvent==='function')window.dispatchEvent(new PopStateEvent('popstate',{state:{}}));else window.dispatchEvent(new Event('popstate'));setTimeout(function(){
if(location.pathname.indexOf(tid)===-1)location.assign(location.origin+path);},250);return true;}
}catch(_){}
try{location.assign(location.origin+path);}catch(_){}
return true;}
function _b7(threads){if(!threads||threads.length===0)return;var r=st.radar;var now=Date.now();var _d2=Object.create(null);var _bX=!r.seeded;if(_bX){r.seeded=true;r.seededAt=now;}
var _fz=_bX||(now-r.seededAt)<_bI;var _ia=(typeof document==='undefined')?true:(doc.visibilityState!=='hidden');for(var i=0;i<threads.length;i++){var item=threads[i];
var key=(item.environmentId||'')+'::'+item.id;_d2[key]={bucket:item.bucket,reason:item.reason,runId:item.runId||'',
completedAtMs:item.completedAtMs||0,attentionKey:item.attentionKey||''
};if(_fz)continue;var _eZ=r.prevStates[key];var _bY=Boolean(_eZ&&((_eZ.bucket==='running'&&item.bucket==='completed')||
(item.completedAtMs>0&&item.completedAtMs>(_eZ.completedAtMs||0)&&item.latestRunStatus==='completed')
));if(_bY&&st.config.imagePreload){preloadThreadImages(item.environmentId||'',item.id,String(item.completedAtMs||item.runId||now),true);}
if(!st.config.radarAlerts)continue;var _hv=Boolean(_ia&&typeof location==='object'&&location.pathname&&location.pathname.indexOf('/'+item.id)!==-1);if(_hv)continue;if(!_eZ){
if(item.attentionKey)_ae(item,item.reason==='failed'?'failed':'attention');continue;}
if(_bY){_ae(item,'completed');}else if(item.attentionKey&&_eZ.attentionKey!==item.attentionKey){_ae(item,item.reason==='failed'?'failed':'attention');}
}
r.prevStates=_d2;}
function $B(){var r=st.radar;if(!st.config.threadRadar)return;var $K=null;if(st.sharedRegistry&&r.threadsAtom){try{var _S=_W(st.sharedRegistry.get(r.threadsAtom));
var _ag=r.projectsAtom?_W(st.sharedRegistry.get(r.projectsAtom)):[];var _gu=r.hiddenKeysAtom?st.sharedRegistry.get(r.hiddenKeysAtom):null;
var $1=r.pendingAtom?st.sharedRegistry.get(r.pendingAtom):null;if(_S.length>0||r.source==='entities-visible'||r.source==='entities-all'){$K=_C(_S,_ag,$1,_gu);}
}catch(_){}
}
if(!$K){$K=_C(_b6(),[],null,null);}
r.attentionCount=$K.attentionCount;r.runningCount=$K.runningCount;r.completedCount=$K.completedCount;r.totalCount=$K.totalCount;r.threads=$K.threads;_b7($K.threads);$i();var _fI=[
$K.attentionCount,$K.runningCount,$K.completedCount,$K.totalCount,$K.threads.slice(0,8).map(function(x){return x.id+':'+x.bucket+':'+x.reason;}).join('|')
].join('#');if(_fI!==r.lastSnapshotKey){r.lastSnapshotKey=_fI;$a();}else{_X();}
}
function _N(){var r=st.radar;if(r.debounceTimer)return;r.debounceTimer=setTimeout(function(){r.debounceTimer=null;$B();},220);}
async function _aX(){var r=st.radar;if(!st.config.threadRadar||r.attaching)return;if(r.attached&&r.source==='entities-visible')return;r.attaching=true;try{var _p=$z();
var registry=await _x(_p);if(!st.config.threadRadar)return;if(registry){var _au=await _c5(registry,_p);if(_au.threadsAtom&&(!r.attached||_au.threadsAtom!==r.threadsAtom)){
for(var u=0;u<r.unsubs.length;u++){try{r.unsubs[u]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=_au.threadsAtom;r.projectsAtom=_au.projectsAtom;r.hiddenKeysAtom=_au.hiddenKeysAtom;r.pendingAtom=_au.pendingAtom;r.source=_au.source;r.attached=true;
r.attempts=0;try{r.unsubs.push(registry.subscribe(_au.threadsAtom,_N));}catch(_){}
if(_au.projectsAtom){try{r.unsubs.push(registry.subscribe(_au.projectsAtom,_N));}catch(_){}
}
if(_au.pendingAtom){try{r.unsubs.push(registry.subscribe(_au.pendingAtom,_N));}catch(_){}
}
$B();return;}
}
}catch(_){}finally{r.attaching=false;}
r.attempts+=1;$B();if(st.config.threadRadar&&r.attempts<_c3&&(!r.attached||r.source!=='entities-visible')){if(r.retryTimer)clearTimeout(r.retryTimer);
r.retryTimer=setTimeout(_aX,1500);}
}
function _aj(){var r=st.radar;if(st.config.threadRadar){if(!r.pollTimer){r.pollTimer=setInterval(function(){if(st.config.threadRadar)$B();},_eL);}
if(!r.attached||r.source!=='entities-visible'){r.attempts=0;_aX();}else{$B();}
}else{if(r.pollTimer){clearInterval(r.pollTimer);r.pollTimer=null;}
if(r.retryTimer){clearTimeout(r.retryTimer);r.retryTimer=null;}
if(r.debounceTimer){clearTimeout(r.debounceTimer);r.debounceTimer=null;}
for(var i=0;i<r.unsubs.length;i++){try{r.unsubs[i]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=null;r.projectsAtom=null;r.hiddenKeysAtom=null;r.pendingAtom=null;r.attached=false;r.attentionCount=0;r.runningCount=0;r.completedCount=0;r.totalCount=0;
r.threads=[];$i();$a();}
}
function _bb(){var _ex=['[data-testid="composer-editor"]','[data-workspace-area="composer"] [contenteditable="true"]',
'[data-chat-composer-overlay="true"] [contenteditable="true"]','[data-workspace-area="composer"] textarea','[data-chat-composer-overlay="true"] textarea',
'main .ProseMirror[contenteditable="true"]','main [contenteditable="true"][role="textbox"]','main textarea','[contenteditable="true"][role="textbox"]'
];for(var i=0;i<_ex.length;i++){try{var $8=doc.querySelectorAll(_ex[i]);for(var j=0;j<$8.length;j++){var el=$8[j];if(!el||(el.closest&&el.closest('[data-t3-focus-ui]')))continue;
var $t=typeof el.getBoundingClientRect==='function'?el.getBoundingClientRect():null;if(!$t||$t.height===0||($t.width>0&&$t.height>0))return el;}
}catch(_){}
}
var active=doc.activeElement;if(active&&(active.tagName==='TEXTAREA'||active.isContentEditable)&&(!active.closest||!active.closest('[data-t3-focus-ui]'))){return active;}
return null;}
function _cS(el,text){try{el.focus();}catch(_){}
var value=typeof el.value==='string'?el.value:'';var start=typeof el.selectionStart==='number'?el.selectionStart:value.length;
var end=typeof el.selectionEnd==='number'?el.selectionEnd:value.length;var next=value.slice(0,start)+text+value.slice(end);try{
var _hg=el.tagName==='INPUT'?window.HTMLInputElement.prototype:window.HTMLTextAreaElement.prototype;var _e0=_hg?Object.getOwnPropertyDescriptor(_hg,'value'):null;
if(_e0&&typeof _e0.set==='function')_e0.set.call(el,next);else el.value=next;}catch(_){el.value=next;}
try{el.setSelectionRange(start+text.length,start+text.length);}catch(_){}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){try{el.dispatchEvent(new Event('input',{bubbles:true}));}catch(_){}
}
try{el.dispatchEvent(new Event('change',{bubbles:true}));}catch(_){}
return true;}
function _bz(el,text){try{el.focus({preventScroll:true});}catch(_){try{el.focus();}catch(_){}}
var sel=typeof window.getSelection==='function'?window.getSelection():null;if(sel&&typeof doc.createRange==='function'){try{
var _hG=sel.rangeCount>0&&typeof el.contains==='function'&&el.contains(sel.getRangeAt(0).commonAncestorContainer);if(!_hG){var r=doc.createRange();r.selectNodeContents(el);
r.collapse(false);sel.removeAllRanges();sel.addRange(r);}
}catch(_){}
}
var _cD=false;try{if(typeof doc.execCommand==='function')_cD=Boolean(doc.execCommand('insertText',false,text));}catch(_){}
if(!_cD&&typeof DataTransfer==='function'&&typeof ClipboardEvent==='function'){try{var dt=new DataTransfer();dt.setData('text/plain',text);
el.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:dt}));_cD=true;}catch(_){}
}
if(!_cD){try{if(typeof doc.createTextNode==='function'){var _dl=sel&&sel.rangeCount>0?sel.getRangeAt(0):null;var tn=doc.createTextNode(text);if(_dl){_dl.deleteContents();
_dl.insertNode(tn);_dl.setStartAfter(tn);_dl.collapse(true);sel.removeAllRanges();sel.addRange(_dl);}else{el.appendChild(tn);}
}else{el.textContent=(el.textContent||'')+text;}
}catch(_){el.textContent=(el.textContent||'')+text;}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){}
}
return true;}
function _bc(_es){var text=typeof _es==='string'?_es:String(_es||'');if(!text)return false;var el=_bb();if(!el){_bn('未找到当前输入框','amber');return false;}
if(el.tagName==='TEXTAREA'||el.tagName==='INPUT')return _cS(el,text);return _bz(el,text);}
function _k(){var bar=st.phrases.barEl;if(!bar)return;if(!st.config.quickPhrasesEnabled){bar.style.display='none';return;}
var _e1=_bb();if(!_e1){bar.style.display='none';return;}
var _c8=null;try{_c8=doc.querySelector('[data-chat-composer-overlay="true"], [data-workspace-area="composer"]')||_e1;}catch(_){_c8=_e1;}
var $t=(_c8&&typeof _c8.getBoundingClientRect==='function')?_c8.getBoundingClientRect():null;var vw=window.innerWidth||1024;var vh=window.innerHeight||768;
var _bd=st.config.quickPhrasesCollapsed;if($t&&$t.height>0&&$t.width>0){var _g3=Math.max(8,Math.round(vh-$t.top+6));var _gv=Math.max(10,Math.round($t.left+8));
var _ib=Math.max(180,Math.min(vw-_gv-62,Math.round($t.width-16)));bar.style.left=_gv+'px';bar.style.bottom=_g3+'px';bar.style.maxWidth=_bd?'none':(_ib+'px');}else{
bar.style.left='16px';bar.style.bottom='84px';bar.style.maxWidth=_bd?'none':'calc(100vw - 84px)';}
bar.style.display='flex';}
function $G(){if(!st.config.quickPhrasesEnabled||st.phrases.posTimer)return;st.phrases.posTimer=setTimeout(function(){st.phrases.posTimer=null;_k();},80);}
function _E(){var qp=st.phrases;if(!document||!doc.body)return;if(!st.config.quickPhrasesEnabled){if(qp.barEl&&qp.barEl.parentNode)qp.barEl.parentNode.removeChild(qp.barEl);
qp.barEl=null;return;}
$Z();var bar=qp.barEl;if(!bar){bar=mk('div','t3f-qp');bar.id='t3-ipad-quick-phrases';bar.setAttribute('data-t3-focus-ui','true');doc.body.appendChild(bar);qp.barEl=bar;}
_b(bar,_d());var _bd=st.config.quickPhrasesCollapsed;bar.innerHTML='';var _c9=mk('button','t3f-qptog',_bd?'短语 ›':'短语 ‹',bar);_c9.type='button';
_c9.addEventListener('pointerdown',function(e){if(e&&e.preventDefault)e.preventDefault();});_c9.addEventListener('click',function(){
st.config.quickPhrasesCollapsed=!st.config.quickPhrasesCollapsed;$Y(st.config);_E();$a();});if(!_bd){var $8=st.config.quickPhrases||[];for(var i=0;i<$8.length;i++){(function(_gU){
var _ej=mk('button','t3f-qpchip',_gU,bar);_ej.type='button';_ej.addEventListener('pointerdown',function(e){if(e&&e.preventDefault)e.preventDefault();});
_ej.addEventListener('click',function(){_bc(_gU);});})($8[i]);}
}
_k();}
function $s(){var qp=st.phrases;if(st.config.quickPhrasesEnabled){if(!qp.installedListeners&&typeof window!=='undefined'&&typeof window.addEventListener==='function'){
qp.installedListeners=true;window.addEventListener('resize',$G,{passive:true});
if(typeof window.visualViewport!=='undefined'&&window.visualViewport&&typeof window.visualViewport.addEventListener==='function'){
window.visualViewport.addEventListener('resize',$G);window.visualViewport.addEventListener('scroll',$G);}
}
if(!qp.observer&&typeof MutationObserver!=='undefined'&&doc.body){qp.observer=new MutationObserver($G);qp.observer.observe(doc.body,{childList:true,subtree:true});}
_E();}else{if(qp.observer){try{qp.observer.disconnect();}catch(_){}
qp.observer=null;}
if(qp.posTimer){clearTimeout(qp.posTimer);qp.posTimer=null;}
_E();}
}
function _aG(target){if(!target||target.nodeType!==1)return null;if(typeof target.closest==='function'){
if(target.closest('[data-t3-focus-ui]')||target.closest('[data-slot="sidebar"]')||target.closest('pre[data-t3-fold]')||target.closest('nav')||target.closest('header')){return null;
}
}
var img=(target.tagName&&target.tagName.toUpperCase()==='IMG')?target:(target.closest?target.closest('img'):null);if(!img&&target.closest){
var btn=target.closest('button, a, [role="button"]');if(btn&&typeof btn.querySelectorAll==='function'){var _ey=btn.querySelectorAll('img');if(_ey.length===1)img=_ey[0];}
}
if(!img)return null;if(img.closest&&(img.closest('[data-t3-focus-ui]')||img.closest('[data-slot="sidebar"]')||img.closest('nav')||img.closest('header'))){return null;}
var $t=typeof img.getBoundingClientRect==='function'?img.getBoundingClientRect():null;var w=$t?$t.width:0;var h=$t?$t.height:0;var nw=img.naturalWidth||0;
var nh=img.naturalHeight||0;if(w<44&&h<44&&nw<80&&nh<80)return null;return img;}
function $$(_fr){if(!_fr)return'';return st.imgPreload.blobUrls.get(_fr)||_fr;}
function _b8(){var out=[];var _3=Object.create(null);try{var _bG=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img');
if(!_bG||_bG.length===0)_bG=doc.querySelectorAll('img');for(var i=0;i<_bG.length;i++){var im=_aG(_bG[i]);if(!im)continue;var raw=im.currentSrc||im.src||'';
if(!raw||_3[raw])continue;_3[raw]=true;out.push({src:$$(raw),origSrc:raw,alt:String(im.alt||'').trim()});}
}catch(_){}
return out;}
function $w(){var lb=st.lightbox;if(!lb.open)return;if(lb.imgEl){
lb.imgEl.style.transform='translate3d('+Math.round(lb.tx)+'px,'+Math.round(lb.ty)+'px,0) scale('+lb.scale.toFixed(3)+')';}
if(lb.infoEl){lb.infoEl.textContent=(lb.index+1)+' / '+lb.items.length+' · '+Math.round(lb.scale*100)+'%';}
}
function closeLightbox(){var lb=st.lightbox;lb.open=false;if(lb.backdropEl&&lb.backdropEl.parentNode)lb.backdropEl.parentNode.removeChild(lb.backdropEl);lb.backdropEl=null;
lb.imgEl=null;lb.infoEl=null;lb.prevBtn=null;lb.nextBtn=null;lb.items=[];lb.scale=1;lb.tx=0;lb.ty=0;}
function _8(idx){var lb=st.lightbox;if(!st.config.imagePreload||!lb.items||lb.items.length<=1)return;for(var d=-1;d<=1;d+=2){var _ic=(idx+d+lb.items.length)%lb.items.length;
var item=lb.items[_ic];if(item&&item.origSrc)_1(item.origSrc);}
}
function _bK(_gh){var lb=st.lightbox;if(!lb.open||lb.items.length<=1)return;lb.index=(lb.index+_gh+lb.items.length)%lb.items.length;lb.scale=1;lb.tx=0;lb.ty=0;
var cur=lb.items[lb.index];if(lb.imgEl&&cur)lb.imgEl.src=$$(cur.origSrc||cur.src);_8(lb.index);$w();}
function _be(src,alt){if(!src||!document||!doc.body)return false;if(st.lightbox.open)closeLightbox();var items=_b8();var idx=-1;for(var i=0;i<items.length;i++){
if(items[i].origSrc===src||items[i].src===src){idx=i;break;}
}
if(idx===-1){items.unshift({src:$$(src),origSrc:src,alt:alt||''});idx=0;}
var lb=st.lightbox;lb.open=true;lb.items=items;lb.index=idx;lb.scale=1;lb.tx=0;lb.ty=0;$Z();var $u=mk('div','t3f-lb');$u.setAttribute('data-t3-focus-ui','true');
var _gw=mk('div','t3f-lb-top','',$u);var _id=mk('div','t3f-lb-info','',_gw);var _gx=mk('div','t3f-lb-acts','',_gw);function _dG(txt,fn){var b=mk('button','t3f-lb-btn',txt,_gx);
b.type='button';b.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();fn();});return b;}
_dG('重置',function(){lb.scale=1;lb.tx=0;lb.ty=0;$w();});_dG('原图',function(){var _ek=lb.items[lb.index];var _ez=(_ek&&(_ek.origSrc||_ek.src))||'';
if(_ez){try{window.open(_ez,'_blank','noopener');}catch(_){}}
});_dG('✕',closeLightbox);var _bZ=mk('div','t3f-lb-stage','',$u);var imgEl=mk('img','t3f-lb-img','',_bZ);imgEl.src=items[idx].src;imgEl.alt=items[idx].alt||'';_8(idx);
if(items.length>1){var _hh=function(label,_hc,_gh){var nb=mk('button','t3f-lb-nav',label,_bZ);nb.type='button';nb.style[_hc?'left':'right']='12px';
nb.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();_bK(_gh);});return nb;};lb.prevBtn=_hh('‹',true,-1);lb.nextBtn=_hh('›',false,1);}
var $j={mode:'',startDist:1,startScale:1,sx:0,sy:0,stx:0,sty:0,moved:false,lastTap:0};_bZ.addEventListener('touchstart',function(e){if(!e.touches)return;$j.moved=false;
if(e.touches.length===2){$j.mode='pinch';$j.startDist=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
$j.startScale=lb.scale;}else if(e.touches.length===1){$j.mode=lb.scale>1.05?'pan':'swipe';$j.sx=e.touches[0].clientX;$j.sy=e.touches[0].clientY;$j.stx=lb.tx;$j.sty=lb.ty;}
},{passive:true});_bZ.addEventListener('touchmove',function(e){if(!e.touches)return;if($j.mode==='pinch'&&e.touches.length===2){if(e.cancelable!==false)e.preventDefault();
var _f9=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
lb.scale=Math.min(5,Math.max(1,$j.startScale*(_f9/$j.startDist)));if(lb.scale<=1.02){lb.tx=0;lb.ty=0;}
$j.moved=true;$w();}else if(e.touches.length===1){var dx=e.touches[0].clientX-$j.sx;var dy=e.touches[0].clientY-$j.sy;if(Math.hypot(dx,dy)>8)$j.moved=true;if($j.mode==='pan'){
if(e.cancelable!==false)e.preventDefault();lb.tx=Math.max(-600,Math.min(600,$j.stx+dx));lb.ty=Math.max(-600,Math.min(600,$j.sty+dy));$w();}
}
},{passive:false});_bZ.addEventListener('touchend',function(e){if($j.mode==='swipe'&&e.changedTouches&&e.changedTouches.length===1){var dx=e.changedTouches[0].clientX-$j.sx;
var dy=e.changedTouches[0].clientY-$j.sy;if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.4){closeLightbox();return;}
}
if(!$j.moved&&e.touches&&e.touches.length===0){var now=Date.now();if(now-$j.lastTap<280){$j.lastTap=0;if(lb.scale>1.2){lb.scale=1;lb.tx=0;lb.ty=0;}
else{lb.scale=2.5;}
$w();}else{$j.lastTap=now;}
}
$j.mode='';},{passive:true});_bZ.addEventListener('click',function(e){if(e.target===_bZ&&!$j.moved)closeLightbox();});$u.appendChild(_bZ);doc.body.appendChild($u);lb.backdropEl=$u;
lb.imgEl=imgEl;lb.infoEl=_id;$w();return true;}
function _bL(){if(st.lightbox.installed)return;st.lightbox.installed=true;_aR(doc,'click',function(e){if(!st.config.imageLightbox||st.lightbox.open||st.ui.drawerOpen)return;
if(Date.now()<st.longPress.suppressClickUntil)return;var img=_aG(e.target);if(!img)return;var src=img.currentSrc||img.src||'';if(!src)return;pd(e);
if(_cv(e.stopPropagation))e.stopPropagation();if(_cv(e.stopImmediatePropagation))e.stopImmediatePropagation();_be(src,img.alt||'');},true);}
var _eM=['main pre[data-t3-fold="collapsed"] {','  position: relative !important;','  max-height: 240px !important;','  overflow: hidden !important;',
'  padding-bottom: 42px !important;','}','main pre[data-t3-fold="expanded"] {','  position: relative !important;','  padding-bottom: 42px !important;','}',
'main pre[data-t3-fold]::after {','  content: attr(data-t3-fold-label);','  position: absolute;','  left: 0;','  right: 0;','  bottom: 0;','  height: 38px;','  display: flex;',
'  align-items: center;','  justify-content: center;','  font-family: -apple-system, BlinkMacSystemFont, system-ui, sans-serif;','  font-size: 12px;','  font-weight: 600;',
'  cursor: pointer;','  color: #2563EB;','  background: linear-gradient(to bottom, rgba(248,250,252,0.25), rgba(241,245,249,0.96) 42%);',
'  border-top: 1px solid rgba(15,23,42,0.07);','}','html.dark main pre[data-t3-fold]::after {','  color: #93C5FD;',
'  background: linear-gradient(to bottom, rgba(15,23,42,0.2), rgba(15,23,42,0.95) 42%);','  border-top: 1px solid rgba(255,255,255,0.10);','}'
].join('\n');function _bs(){_f1(_a2,_eM,st.config.codeBlockFold);}
function _ah(){st.codeFold.scanTimer=null;try{if(!st.config.codeBlockFold){var _e2=doc.querySelectorAll('[data-t3-fold]');for(var f=0;f<_e2.length;f++){
_e2[f].removeAttribute('data-t3-fold');_e2[f].removeAttribute('data-t3-fold-label');}
return;}
var $X=doc.querySelectorAll('main pre, [data-timeline-row-id] pre, [data-message-id] pre, .prose pre');if(!$X||$X.length===0)$X=doc.querySelectorAll('pre');
for(var i=0;i<$X.length;i++){var pre=$X[i];if(!pre||(pre.closest&&(pre.closest('[data-slot="sidebar"]')||pre.closest('[data-t3-focus-ui]'))))continue;var text=pre.textContent||'';
var _d3=text?text.split('\n').length:0;var sh=pre.scrollHeight||0;if(_d3>=18||sh>360){var mode=pre.getAttribute('data-t3-fold')||'collapsed';
if(!pre.getAttribute('data-t3-fold'))pre.setAttribute('data-t3-fold','collapsed');var lbl=mode==='expanded'
?('▴ 收起长代码（共 '+Math.max(_d3,18)+' 行）')
:('▾ 展开全部代码（共 '+Math.max(_d3,18)+' 行）');if(pre.getAttribute('data-t3-fold-label')!==lbl)pre.setAttribute('data-t3-fold-label',lbl);}
}
}catch(_){}
}
function _cE(){if(!st.config.codeBlockFold||st.codeFold.scanTimer)return;st.codeFold.scanTimer=setTimeout(_ah,200);}
function _c_(){if(st.scroll.btnEl||!doc.body)return;$Z();var btn=mk('button','t3f-scroll');btn.id='t3-ipad-scroll-btn';btn.type='button';
btn.setAttribute('data-t3-focus-ui','true');btn.setAttribute('aria-label','回到底部');
btn.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>';
_b(btn,_d());btn.addEventListener('click',_ak);doc.body.appendChild(btn);st.scroll.btnEl=btn;}
function $M(visible){_c_();st.scroll.visible=Boolean(visible&&st.config.scrollToBottomBtn);if(!st.scroll.btnEl)return;if(st.scroll.visible){_b(st.scroll.btnEl,_d());
st.scroll.btnEl.style.display='flex';}else{st.scroll.btnEl.style.display='none';}
}
function _ak(){var target=st.scroll.container;if(!target||target.isConnected===false){try{var _m=doc.querySelectorAll('main, main div');var $N=null;var _hi=0;
for(var i=0;i<_m.length;i++){var c=_m[i];var sh=c.scrollHeight||0;var ch=c.clientHeight||0;if(sh>ch+200&&(c.clientWidth||0)>=240&&sh>_hi){$N=c;_hi=sh;}
}
target=$N||doc.scrollingElement||doc.documentElement;}catch(_){}
}
if(!target)return false;try{if(typeof target.scrollTo==='function')target.scrollTo({top:target.scrollHeight,behavior:'smooth'});else target.scrollTop=target.scrollHeight;}catch(_){
target.scrollTop=target.scrollHeight;}
$M(false);return true;}
function _aq(){if(!st.scroll.installed&&typeof window!=='undefined'){st.scroll.installed=true;_aR(window,'scroll',function(e){if(!st.config.scrollToBottomBtn)return;
var el=(e&&e.target===document)?(doc.scrollingElement||doc.documentElement):(e?e.target:null);if(!el||el.nodeType!==1)return;var tag=el.tagName?el.tagName.toUpperCase():'';
if(tag==='PRE'||tag==='CODE'||tag==='TEXTAREA')return;
if(el.closest&&(el.closest('[data-t3-focus-ui]')||el.closest('[data-slot="sidebar"]')||el.closest('.dropdown-glass, [role="menu"]')))return;
var sh=el.scrollHeight||0,ch=el.clientHeight||0,cw=el.clientWidth||0;if(sh<=ch+200||(cw>0&&cw<240))return;st.scroll.container=el;var _f9=sh-ch-(el.scrollTop||0);
if(_f9>280)$M(true);else if(_f9<120)$M(false);},{capture:true,passive:true});}
if(!st.codeFold.installed){st.codeFold.installed=true;_aR(doc,'click',function(e){if(!st.config.codeBlockFold||!e.target||!_cv(e.target.closest))return;
var pre=e.target.closest('pre[data-t3-fold]');if(!pre)return;try{var sel=_cv(window.getSelection)?window.getSelection():null;if(sel&&String(sel.toString()||'').length>0)return;
}catch(_){}
var $t=_cv(pre.getBoundingClientRect)?pre.getBoundingClientRect():null;if($t&&$t.height>0&&!(e.clientY>=$t.bottom-52&&e.clientY<=$t.bottom+4))return;
var next=(ga(pre,'data-t3-fold')||'collapsed')==='collapsed'?'expanded':'collapsed';var _d3=pre.textContent?pre.textContent.split('\n').length:18;
pre.setAttribute('data-t3-fold',next);pre.setAttribute('data-t3-fold-label',(next==='expanded'?'▴ 收起长代码（共 ':'▾ 展开全部代码（共 ')+Math.max(_d3,18)+' 行）');
if(next==='collapsed'&&_cv(pre.scrollIntoView)){try{pre.scrollIntoView({block:'nearest'});}catch(_){}
}
},true);}
}
function $D(){_bs();if(st.config.codeBlockFold){if(!st.codeFold.observer&&typeof MutationObserver!=='undefined'&&doc.body){st.codeFold.observer=new MutationObserver(_cE);
st.codeFold.observer.observe(doc.body,{childList:true,subtree:true});}
_ah();}else{if(st.codeFold.observer){try{st.codeFold.observer.disconnect();}catch(_){}
st.codeFold.observer=null;}
if(st.codeFold.scanTimer){clearTimeout(st.codeFold.scanTimer);st.codeFold.scanTimer=null;}
_ah();}
if(!st.config.scrollToBottomBtn)$M(false);}
function _bM(){if(st.shortcutsInstalled||typeof window==='undefined')return;st.shortcutsInstalled=true;_aR(window,'keydown',function(e){if(e.isComposing)return;
if(e.key==='Escape'){if(st.lightbox.open){pd(e);closeLightbox();return;}
if(st.ui.drawerOpen){pd(e);_U();return;}
}
if(st.lightbox.open){if(e.key==='ArrowLeft'){pd(e);_bK(-1);return;}
if(e.key==='ArrowRight'){pd(e);_bK(1);return;}
}
if(!st.config.keyboardShortcuts)return;var code=e.code||'',altOnly=Boolean(e.altKey&&!e.ctrlKey&&!e.metaKey);
if((altOnly&&code==='KeyF')||((e.ctrlKey||e.metaKey)&&e.shiftKey&&!e.altKey&&code==='KeyF'&&!_cg(e.target))){pd(e);$C(true);return;}
if(altOnly&&code==='KeyM'){pd(e);if(st.ui.drawerOpen)_U();else _cL();return;}
if(altOnly&&code==='ArrowDown'){pd(e);_ak();return;}
if(altOnly&&/^Digit[1-5]$/.test(code)){var item=st.radar.threads[Number(code.slice(5))-1];if(item&&item.id){pd(e);_af(item.environmentId||'',item.id);}
}
},true);}
function _bU(){var $P=$b&&$b.WebSocket;if(typeof $P!=='function')return;if($P.__t3FocusWrapped){st.conn.wrapped=true;return;}
function $x(url,_eG){var ws=(arguments.length>=2&&_eG!==undefined)
?new $P(url,_eG)
:new $P(url);var now=Date.now();try{ws.__t3CreatedAt=now;}catch(_){}
var rec={ws:ws,createdAt:now};st.conn.tracked.add(rec);if(ws.readyState===0)st.conn.connectingSockets.add(ws);else if(ws.readyState===1)st.conn.openSockets.add(ws);
if(typeof ws.addEventListener==='function'){ws.addEventListener('open',function(){st.conn.connectingSockets.delete(ws);st.conn.openSockets.add(ws);st.conn.lastInboundAt=Date.now();
st.conn.phase='connected';$a();});ws.addEventListener('message',function(){st.conn.lastInboundAt=Date.now();});var _aV=function(){st.conn.connectingSockets.delete(ws);
st.conn.openSockets.delete(ws);st.conn.tracked.delete(rec);if(st.conn.openSockets.size===0&&st.conn.connectingSockets.size===0&&st.conn.phase==='connected'){st.conn.phase='idle';}
$a();};ws.addEventListener('close',_aV);ws.addEventListener('error',_aV);}
return ws;}
try{$x.prototype=$P.prototype;try{Object.setPrototypeOf($x,$P);}catch(_){}
$x.CONNECTING=typeof $P.CONNECTING==='number'?$P.CONNECTING:0;$x.OPEN=typeof $P.OPEN==='number'?$P.OPEN:1;$x.CLOSING=typeof $P.CLOSING==='number'?$P.CLOSING:2;
$x.CLOSED=typeof $P.CLOSED==='number'?$P.CLOSED:3;$x.__t3FocusWrapped=true;$b.WebSocket=$x;if($b!==window)window.WebSocket=$x;st.conn.wrapped=true;}catch(_){}
}
function _cN(obj){if(!obj||typeof obj!=='object')return false;var _e3=Boolean(obj.retryNow&&(typeof obj.retryNow==='function'||typeof obj.retryNow.run==='function'));
if(_e3&&obj.catalogValueAtom&&typeof obj.stateAtom==='function')return true;if(_e3&&typeof obj.getSnapshot==='function')return true;return false;}
function _bf(fn){if(typeof fn!=='function')return false;try{var src=Function.prototype.toString.call(fn);
return src.length>0&&src.length<480&&src.indexOf('.run(')!==-1&&src.indexOf('.label')!==-1;}catch(_){return false;}
}
function _dw(v){if(!v||typeof v!=='object')return false;if(!v.run&&typeof v!=='function')return false;if(Array.isArray(v.label)){for(var i=0;i<v.label.length;i++){
if(String(v.label[i]||'').toLowerCase().indexOf('retry')!==-1)return true;}
}
return false;}
function _du(v){if(_cN(v))return v;if(v&&typeof v==='object'){var ks=Object.keys(v);for(var i=0;i<ks.length;i++){if(_cN(v[ks[i]]))return v[ks[i]];}
}
return null;}
async function _bo(){var c=st.conn;if(c.catalog&&(c.runAtomCommand||typeof c.catalog.retryNow==='function'))return true;if(c.handlesPromise)return c.handlesPromise;
c.handlesPromise=(async function(){try{var _p=$z();var reg=await _x(_p);if(!c.runAtomCommand||!c.retryAtom){await $J(_p,/\/assets\/utils-[^/?#]+\.js(?:[?#]|$)/i,
/\/assets\/(?:main|index|catalog)[^/?#]*\.js(?:[?#]|$)/i,function(v){if(!c.runAtomCommand&&_bf(v))c.runAtomCommand=v;if(!c.retryAtom&&_dw(v))c.retryAtom=v;
return(c.runAtomCommand&&c.retryAtom)?v:null;}
);}
if(!c.catalog){c.catalog=await $J(_p,/\/assets\/catalog-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:runtime|utils|main|index)[^/?#]*\.js(?:[?#]|$)/i,_du
);}
if(reg&&reg.nodes instanceof Map&&!c.retryAtom){var _4=reg.nodes.keys();var $W;while(!($W=_4.next()).done){if(_dw($W.value)){c.retryAtom=$W.value;break;}
}
}
return Boolean(c.catalog||(c.runAtomCommand&&c.retryAtom));}catch(_){return false;}finally{c.handlesPromise=null;}
})();return c.handlesPromise;}
function _cF(){var c=st.conn;var cat=c.catalog;var out=[];var _3=Object.create(null);function _c$(id,entry){if(!id||typeof id!=='string')return;
if(entry&&typeof entry==='object'&&(entry.enabled===false||(entry.unsupportedReason!==undefined&&entry.unsupportedReason!==null)))return;if(!_3[id]){_3[id]=true;out.push(id);}
}
try{if(cat&&typeof cat.getSnapshot==='function'){var $o=cat.getSnapshot();if($o&&$o._tag==='Success')$o=$o.value;
var _d4=Array.isArray($o)?$o:($o&&Array.isArray($o.environments)?$o.environments:($o&&$o.entries?$o.entries:null));if(Array.isArray(_d4)){for(var s=0;s<_d4.length;s++){
var it=_d4[s];_c$(typeof it==='string'?it:(it&&(it.environmentId||it.id)),it);}
}else if(_d4 instanceof Map){_d4.forEach(function(entry,k){_c$(typeof k==='string'?k:(entry&&entry.environmentId),entry);});}
}
if(out.length===0&&cat&&cat.catalogValueAtom&&st.sharedRegistry&&typeof st.sharedRegistry.get==='function'){var cv=st.sharedRegistry.get(cat.catalogValueAtom);
if(cv&&cv._tag==='Success')cv=cv.value;var src=(cv&&cv.entries)?cv.entries:cv;if(src instanceof Map){
src.forEach(function(entry,k){_c$(typeof k==='string'?k:(entry&&entry.environmentId),entry);});}else if(Array.isArray(src)){for(var a=0;a<src.length;a++){var av=src[a];
_c$(typeof av==='string'?av:(av&&(av.environmentId||av.id)),av);}
}else if(src&&typeof src==='object'){var ks=Object.keys(src);for(var b=0;b<ks.length;b++){if(ks[b]!=='isReady')_c$(ks[b],src[ks[b]]);}
}
}
}catch(_){}
return out;}
function _az(){var c=st.conn;var _bg=0;var _aH=_cF();var reg=st.sharedRegistry||_w();try{if(c.catalog&&c.catalog.retryNow){if(typeof c.catalog.retryNow==='function'){
if(_aH.length>0){for(var i=0;i<_aH.length;i++){c.catalog.retryNow(_aH[i]);_bg+=1;}
}else{c.catalog.retryNow();_bg+=1;}
}else if(c.runAtomCommand&&reg){if(_aH.length>0){for(var j=0;j<_aH.length;j++){c.runAtomCommand(reg,c.catalog.retryNow,_aH[j]);_bg+=1;}
}else{c.runAtomCommand(reg,c.catalog.retryNow);_bg+=1;}
}
}
}catch(_){}
if(_bg===0&&c.runAtomCommand&&reg&&c.retryAtom){try{if(_aH.length>0){for(var k=0;k<_aH.length;k++){c.runAtomCommand(reg,c.retryAtom,_aH[k]);_bg+=1;}
}else{c.runAtomCommand(reg,c.retryAtom);_bg+=1;}
}catch(_){}
}
return _bg;}
function _bh(_fs){var _gy=typeof _fs==='number'?_fs:2500;var now=Date.now();var _gz=0;var $8=[];st.conn.connectingSockets.forEach(function(ws){$8.push(ws);});
for(var i=0;i<$8.length;i++){var ws=$8[i];var createdAt=(ws&&typeof ws.__t3CreatedAt==='number')?ws.__t3CreatedAt:0;if(ws&&ws.readyState===0&&(now-createdAt)>=_gy){
st.conn.connectingSockets.delete(ws);try{ws.close(4000,'t3-focus-stale-connecting');}catch(_){try{ws.close();}catch(_){}}
_gz+=1;}
}
return _gz;}
function _bN(_F,_al,reason){if(st.conn.lastInboundAt>_al){if(st.conn.openSockets.size>0)st.conn.phase='connected';$a();return 0;}
var _g4=0;for(var i=0;i<_F.length;i++){var ws=_F[i];if(ws&&ws.readyState===1&&st.conn.openSockets.has(ws)){st.conn.openSockets.delete(ws);_g4+=1;st.conn.zombieCuts+=1;
try{ws.close(4000,'t3-focus-zombie-cut-'+String(reason||'check'));}catch(_){try{ws.close();}catch(_){}}
}
}
if(_g4>0){st.conn.phase='reconnecting';_az();$a();}
return _g4;}
function $Q(reason){var c=st.conn;var why=String(reason||'manual');if(!st.config.fastReconnect&&why!=='manual')return false;var now=Date.now();
if(why!=='manual'&&(now-c.lastForceAt)<800)return false;c.lastForceAt=now;c.phase='reconnecting';c.detail=why;c.reconnectCount+=1;var _al=c.lastInboundAt;var _F=[];
c.openSockets.forEach(function(ws){if(ws&&ws.readyState===1)_F.push(ws);});_bh(why==='manual'?500:2500);_bo().then(function(){_az();$a();});if(c.zombieTimer){
clearTimeout(c.zombieTimer);c.zombieTimer=null;}
if(_F.length>0){c.zombieTimer=setTimeout(function(){c.zombieTimer=null;_bN(_F,_al,why);},3000);}
$a();return true;}
var $m={claudeAgent:0,codex:1,antigravity:2,cursor:3,commandcode:4,workbuddy:5,grok:6,opencode:7,copilot:8,gemini:9,pi:10,muse:11,http:12
};function _s(atom){if(!atom||typeof atom!=='object')return'';if(Array.isArray(atom.label)&&typeof atom.label[0]==='string')return atom.label[0];
if(typeof atom.label==='string')return atom.label;return'';}
function _aw(raw){var cur=raw;for(var _hj=0;_hj<4;_hj++){if(!cur||typeof cur!=='object')break;if(cur._tag==='Success'&&'value'in cur){cur=cur.value;continue;}
if(cur._tag==='Some'&&'value'in cur){cur=cur.value;continue;}
if(cur._tag==='None'||cur._tag==='Initial'||cur._tag==='Failure')return null;break;}
return cur;}
function $f(reg,atom,_I){var raw=undefined;try{if(reg&&atom)raw=reg.get(atom);}catch(_){}
if(raw===undefined&&_I&&'_value'in _I)raw=_I._value;var val=_aw(raw);if((val===undefined||val===null)&&_I&&'_value'in _I){val=_aw(_I._value);}
return val;}
function $6(raw){if(typeof raw==='number'&&Number.isFinite(raw))return raw;if(typeof raw==='string'&&raw.trim()){var ms=Date.parse(raw.trim());return Number.isFinite(ms)?ms:0;}
return 0;}
function _t(raw){var num=Number(raw);if(!Number.isFinite(num))return 0;return Math.max(0,Math.min(100,Math.round(num)));}
function _bt(driver,$2){if(!Array.isArray($2)||$2.length===0)return[];var _O=$2;if(driver==='cursor'){var _fJ=false;var _gA=false;for(var c=0;c<$2.length;c++){
var wid=$2[c]&&String($2[c].id||'');if(wid==='autoPercentUsed')_fJ=true;if(wid==='apiPercentUsed')_gA=true;}
if(_fJ&&_gA){_O=[];for(var f=0;f<$2.length;f++){if(!$2[f]||String($2[f].id||'')!=='totalPercentUsed'){_O.push($2[f]);}
}
}
}
var out=[];for(var i=0;i<_O.length;i++){var w=_O[i];if(!w||typeof w!=='object')continue;var _fK=typeof w.usedPercent==='number'&&Number.isFinite(w.usedPercent);
var _gB=typeof w.remainingPercent==='number'&&Number.isFinite(w.remainingPercent);if(!_fK&&!_gB)continue;var _hH=_fK?_t(w.usedPercent):_t(100-w.remainingPercent);
var rem=_gB?_t(w.remainingPercent):_t(100-_hH);out.push({id:String(w.id||('win-'+i)),kind:String(w.kind||'other'),label:String(w.label||''),usedPercent:_hH,remainingPercent:rem,
resetsAtMs:$6(w.resetsAt),windowDurationMins:typeof w.windowDurationMins==='number'&&Number.isFinite(w.windowDurationMins)?w.windowDurationMins:0
});}
return out;}
function _r(_aL){var _G=_aL.usageLimits||null;var windows=_G?_bt(_aL.driver,_G.windows):[];var unavailable=_G&&_G.unavailable?_G.unavailable:null;var unavailableReason='';
var unavailableMessage='';if(_G&&_G.needsUsageAccess===true){unavailableReason='needs_usage_access';unavailableMessage='需在 T3 授权读取用量';}else if(unavailable&&unavailable.reason){
unavailableReason=String(unavailable.reason);unavailableMessage=String(unavailable.message||'');}else if(windows.length===0){unavailableReason='no_windows';}
var resetCreditsCount=0;if(_G&&_G.resetCredits&&typeof _G.resetCredits.availableCount==='number'){resetCreditsCount=_G.resetCredits.availableCount;}
return{key:String(_aL.key),driver:String(_aL.driver||''),displayName:String(_aL.displayName||''),accountHint:String(_aL.accountHint||''),plan:String(_aL.plan||''),
sourceKind:String(_aL.sourceKind||'provider'),sourceLabel:String(_aL.sourceLabel||''),checkedAtMs:_G?$6(_G.checkedAt):0,unavailableReason:unavailableReason,
unavailableMessage:unavailableMessage,resetCreditsCount:resetCreditsCount,windows:windows
};}
function $E(raw){var s=String(raw||'').trim();if(!s)return'';var _hw=s.toLowerCase().replace(/[^a-z0-9]/g,'');switch(_hw){case'codex':return'codex';case'claude':case'claudecode':
case'claudeagent':return'claudeAgent';case'antigravity':return'antigravity';case'cursor':return'cursor';case'workbuddy':return'workbuddy';case'commandcode':
case'commandcodeplan':return'commandcode';case'grok':return'grok';case'opencode':return'opencode';case'copilot':return'copilot';case'gemini':case'geminicli':return'gemini';
case'pi':return'pi';case'muse':case'musecode':return'muse';default:return'';}
}
function inferQuotaAccountMeta(qa){var _f_=String((qa&&qa.id)||'').trim();var _fL=String((qa&&qa.label)||'').trim();var driver=$E(qa&&qa.providerInstanceId);if(!driver&&_f_){
var _dx=/^magpie:([a-z0-9_-]+):/i.exec(_f_);if(_dx){driver=$E(_dx[1]);}else{var _dy=/^([a-z0-9_-]+)[:\-]/i.exec(_f_);if(_dy){driver=$E(_dy[1]);}
}
}
var _P=/^([A-Za-z][A-Za-z0-9 ]*?)(?:\s*\(([^()]{1,24})\))?(?:\s*[·•]\s*(.+))?$/.exec(_fL);var _aI=_P?$E(_P[1]):'';if(!driver&&_aI){driver=_aI;}
if(driver&&_P&&(!_aI||_aI===driver)){return{driver:driver,displayName:'',plan:_P[2]?String(_P[2]).trim():'',accountHint:_P[3]?String(_P[3]).trim():''
};}
return{driver:driver||'http',displayName:String(_fL||_f_||'额度账号'),plan:'',accountHint:''
};}
function _h(reg){var q=st.quota;if(!reg||!(reg.nodes instanceof Map))return;var _4=reg.nodes.values();var $W;while(!($W=_4.next()).done){var node=$W.value;var atom=node&&node.atom;
if(!atom)continue;var lbl=_s(atom);if(!lbl)continue;if(lbl==='environment-catalog-value')q.catalogValueAtom=atom;
else if(lbl==='environment-server-configs')q.serverConfigsAtom=atom;else if(lbl==='environment-presentations-with-providers')q.presentationsWithProvidersAtom=atom;
else if(lbl==='web-primary-server-config')q.primaryConfigAtom=atom;else if(lbl==='web-primary-environment-id')q.primaryEnvIdAtom=atom;
else if(lbl==='web-primary-server-state')q.primaryStateAtom=atom;}
}
function _9(v){return Boolean(v&&typeof v==='object'&&v.catalogValueAtom&&typeof v.stateAtom==='function');}
function _bp(mod){if(!mod||typeof mod!=='object')return null;if(_9(mod))return mod;var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(_9(v))return v;
if(v&&typeof v==='object'){var _aW=Object.keys(v);for(var j=0;j<_aW.length;j++){if(_9(v[_aW[j]]))return v[_aW[j]];}
}
}
return null;}
function scanExportsForQuotaConfigFactory(mod){if(!mod||typeof mod!=='object')return null;if(typeof mod.configValueAtom==='function')return mod.configValueAtom;
var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var exp=mod[keys[i]];if(exp&&typeof exp==='object'&&typeof exp.configValueAtom==='function'){return exp.configValueAtom;}
}
return null;}
function _aM(mod){if(!mod||typeof mod!=='object')return null;if(mod.label==='environment-data:server:refresh-providers'&&typeof mod.run==='function')return mod;
var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(!v||typeof v!=='object')continue;
if(v.label==='environment-data:server:refresh-providers'&&typeof v.run==='function')return v;
if(v.refreshProviders&&typeof v.refreshProviders==='object'&&typeof v.refreshProviders.run==='function'){return v.refreshProviders;}
}
return null;}
function _bA(mod){if(!mod||typeof mod!=='object')return null;var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(typeof v!=='function')continue;try{
var src=Function.prototype.toString.call(v);if(_bf(v)||(src.length<320&&src.indexOf('.run(')!==-1&&src.indexOf('.label')!==-1&&/label\s*:/.test(src)&&v.length>=2)){return v;}
}catch(_){}
}
return null;}
function _aN(envId){var reg=st.sharedRegistry;if(!reg||!(reg.nodes instanceof Map))return null;var _g5='environment-data:server:config:'+envId;
var _hx='environment-data:server:config-projection:'+envId;var _da=null;var _4=reg.nodes.values();var $W;while(!($W=_4.next()).done){var node=$W.value;var lbl=_s(node&&node.atom);
if(lbl===_g5)return{node:node,isProjection:false};if(lbl===_hx)_da={node:node,isProjection:true};}
return _da;}
function _ar(){var reg=st.sharedRegistry;var out=Object.create(null);if(!reg||!(reg.nodes instanceof Map))return out;var _eA='environment-data:server:config:';
var _d5='environment-data:server:config-projection:';var _4=reg.nodes.values();var $W;while(!($W=_4.next()).done){var node=$W.value;var lbl=_s(node&&node.atom);if(!lbl)continue;
if(lbl.indexOf(_eA)===0){var _hI=lbl.slice(_eA.length);var _el=$f(reg,node.atom,node);if(_hI&&_el&&typeof _el==='object'){
var _e4=_el.environment&&typeof _el.environment==='object'?_el.environment:null;out[_hI]={config:_el,label:(_e4&&(_e4.label||_e4.hostname))?String(_e4.label||_e4.hostname):''
};}
}else if(lbl.indexOf(_d5)===0){var _g6=lbl.slice(_d5.length);if(!_g6||out[_g6])continue;var _db=$f(reg,node.atom,node);
if(_db&&typeof _db==='object'&&_db.config&&typeof _db.config==='object'){var _e5=_db.config.environment&&typeof _db.config.environment==='object'?_db.config.environment:null;
out[_g6]={config:_db.config,label:(_e5&&(_e5.label||_e5.hostname))?String(_e5.label||_e5.hostname):''
};}
}
}
return out;}
function _cn(envId){var reg=st.sharedRegistry;var q=st.quota;if(!reg)return null;if(typeof q.configAtomFactory==='function'){var val=$f(reg,q.configAtomFactory(envId),null);
if(val&&typeof val==='object')return val;}
if(q.serverConfigsAtom){var _co=$f(reg,q.serverConfigsAtom,null);if(_co instanceof Map&&_co.has(envId)){var $L=_co.get(envId);if($L&&typeof $L==='object')return $L;}
}
if(q.presentationsWithProvidersAtom){var _bC=$f(reg,q.presentationsWithProvidersAtom,null);if(_bC instanceof Map&&_bC.has(envId)){var $X=_bC.get(envId);
if($X&&typeof $X==='object'&&$X.serverConfig&&typeof $X.serverConfig==='object'){return $X.serverConfig;}
}
}
var _M=_aN(envId);if(_M){var raw=$f(reg,_M.node.atom,_M.node);if(_M.isProjection&&raw&&typeof raw==='object'&&raw.config&&typeof raw.config==='object'){return raw.config;}
if(raw&&typeof raw==='object')return raw;}
return null;}
function _aY(envId,cfg){var entries=[];if(!cfg||typeof cfg!=='object')return entries;var providers=Array.isArray(cfg.providers)?cfg.providers:[];
for(var i=0;i<providers.length;i++){var p=providers[i];if(!p||p.enabled===false)continue;var driver=String(p.driver||p.driverKind||'');
var auth=p.auth&&typeof p.auth==='object'?p.auth:{};entries.push(_r({key:envId+':provider:'+String(p.instanceId||driver||i),driver:driver,
displayName:(p.displayName&&String(p.displayName).trim())||'',accountHint:auth.email?String(auth.email):'',plan:auth.label?String(auth.label):'',sourceKind:'provider',
sourceLabel:'',usageLimits:p.usageLimits||null
}));}
var _fM=Array.isArray(cfg.usageLimitSources)?cfg.usageLimitSources:[];for(var _f$=0;_f$<_fM.length;_f$++){var src=_fM[_f$];if(!src||typeof src!=='object')continue;
var _cG=String(src.label||src.kind||'');var _ga=String(src.id||('src-'+_f$));var accounts=Array.isArray(src.accounts)?src.accounts:[];for(var _gb=0;_gb<accounts.length;_gb++){
var acc=accounts[_gb];if(!acc||typeof acc!=='object')continue;var _hy=String(acc.id||'').replace(/\.json$/i,'');entries.push(_r({key:envId+':src:'+_ga+':acc:'+String(acc.id||_gb),
driver:String(acc.driver||''),displayName:acc.email?'':_hy,accountHint:acc.email?String(acc.email):'',plan:acc.plan?String(acc.plan):'',sourceKind:'source_account',sourceLabel:_cG,
usageLimits:acc.usageLimits||null
}));}
var quotaAccounts=Array.isArray(src.quotaAccounts)?src.quotaAccounts:[];for(var _gc=0;_gc<quotaAccounts.length;_gc++){var qa=quotaAccounts[_gc];
if(!qa||typeof qa!=='object')continue;var _dc=inferQuotaAccountMeta(qa);var _hJ=_bt(_dc.driver,qa.windows);entries.push({key:envId+':src:'+_ga+':qa:'+String(qa.id||_gc),
driver:_dc.driver,displayName:_dc.displayName,accountHint:_dc.accountHint,plan:_dc.plan,sourceKind:'quota_account',sourceLabel:_cG,checkedAtMs:$6(src.checkedAt),
unavailableReason:_hJ.length===0?'no_windows':'',unavailableMessage:'',resetCreditsCount:0,windows:_hJ
});}
if(src.error&&accounts.length===0&&quotaAccounts.length===0){entries.push({key:envId+':src:'+_ga+':err',driver:'http',displayName:_cG||'HTTP 额度源',accountHint:'',plan:'',
sourceKind:'source_error',sourceLabel:_cG,checkedAtMs:$6(src.checkedAt),unavailableReason:'source_error',unavailableMessage:String(src.error),resetCreditsCount:0,windows:[]
});}
}
return entries;}
function _Q($o){var _dU=0;var _am=($o&&Array.isArray($o.devices))?$o.devices:[];for(var i=0;i<_am.length;i++){var _dH=(_am[i]&&Array.isArray(_am[i].entries))?_am[i].entries:[];
for(var j=0;j<_dH.length;j++){if(_dH[j]&&Array.isArray(_dH[j].windows)&&_dH[j].windows.length>0)_dU+=1;}
}
return _dU;}
function _aA($o){var count=0;var _am=($o&&Array.isArray($o.devices))?$o.devices:[];for(var i=0;i<_am.length;i++){if(_am[i]&&_am[i].connected)count+=1;}
return count;}
function $v(){var q=st.quota;var reg=st.sharedRegistry;var _i=Object.create(null);function _bi(id,label,phase){if(!_i[id]){_i[id]={environmentId:id,label:label||id,
phase:phase||'idle',connected:false,config:null
};}else{if(label&&_i[id].label===id)_i[id].label=label;if(phase&&_i[id].phase==='idle')_i[id].phase=phase;}
}
var _cp=q.catalogValueAtom||(q.catalog&&q.catalog.catalogValueAtom)||null;var _cq=(reg&&_cp)?$f(reg,_cp,null):null;var _e6=0;if(_cq&&_cq.entries instanceof Map){
_e6=_cq.entries.size;_cq.entries.forEach(function(entry,_hY){if(!entry||entry.enabled===false)return;
var envId=String((entry.environment&&entry.environment.environmentId)||_hY||'');if(!envId)return;var lbl=String((entry.target&&entry.target.label)||envId);
var _dI=(q.catalog&&typeof q.catalog.stateAtom==='function')
?$f(reg,q.catalog.stateAtom(envId),null)
:null;var phase=String((_dI&&_dI.connection&&_dI.connection.phase)||'idle');_bi(envId,lbl,phase);});}
if(reg&&q.serverConfigsAtom){var _co=$f(reg,q.serverConfigsAtom,null);if(_co instanceof Map){_co.forEach(function(_cu,envId){if(!envId||!_cu||typeof _cu!=='object')return;
var _e7=_cu.environment&&typeof _cu.environment==='object'?_cu.environment:null;_bi(String(envId),(_e7&&(_e7.label||_e7.hostname))?String(_e7.label||_e7.hostname):'','connected');
_i[String(envId)].config=_cu;});}
}
if(reg&&q.presentationsWithProvidersAtom){var _bC=$f(reg,q.presentationsWithProvidersAtom,null);if(_bC instanceof Map){_bC.forEach(function($X,envId){
if(!$X||typeof $X!=='object')return;var lbl=($X.entry&&$X.entry.target&&$X.entry.target.label)||
($X.serverConfig&&$X.serverConfig.environment&&($X.serverConfig.environment.label||$X.serverConfig.environment.hostname))||'';
var phase=($X.connection&&$X.connection.phase)||($X.serverConfig?'connected':'idle');_bi(String(envId),lbl?String(lbl):'',String(phase));
if(!_i[String(envId)].config&&$X.serverConfig&&typeof $X.serverConfig==='object'){_i[String(envId)].config=$X.serverConfig;}
});}
}
var _b9=_ar();var _b_=Object.keys(_b9);for(var nk=0;nk<_b_.length;nk++){var _dd=_b_[nk];_bi(_dd,_b9[_dd].label,'connected');if(!_i[_dd].config)_i[_dd].config=_b9[_dd].config;}
if(reg&&q.primaryConfigAtom){var _de=$f(reg,q.primaryConfigAtom,null);if(_de&&typeof _de==='object'){var _hK=(q.primaryEnvIdAtom&&$f(reg,q.primaryEnvIdAtom,null))||
(_de.environment&&_de.environment.environmentId)||'primary';var _e8=String(_hK);var _c6=(_de.environment&&(_de.environment.label||_de.environment.hostname))||'主设备 (本机)';
_bi(_e8,String(_c6),'connected');if(!_i[_e8].config)_i[_e8].config=_de;}
}
var devices=[];var _fN=Object.keys(_i);for(var ek=0;ek<_fN.length;ek++){var item=_i[_fN[ek]];var cfg=item.config||_cn(item.environmentId);
var connected=item.phase==='connected'||Boolean(cfg);devices.push({environmentId:item.environmentId,label:item.label,phase:connected&&item.phase==='idle'?'connected':item.phase,
connected:connected,configLoaded:Boolean(cfg),entries:cfg?_aY(item.environmentId,cfg):[]
});}
devices.sort(function(a,b){if(a.connected!==b.connected)return a.connected?-1:1;return String(a.label||'').localeCompare(String(b.label||''));});
var _g7=reg&&reg.nodes instanceof Map?reg.nodes.size:0;var $o={updatedAtMs:Date.now(),debugInfo:'reg='+_g7+' cat='+_e6+' cfg='+_b_.length,devices:devices
};q.snapshot=$o;return $o;}
function $T(){var q=st.quota;if(q.emitTimer)return;q.emitTimer=setTimeout(function(){q.emitTimer=null;$v();$a();},80);}
function $V(){var q=st.quota;var reg=st.sharedRegistry;if(!reg)return;var _cp=q.catalogValueAtom||(q.catalog&&q.catalog.catalogValueAtom)||null;if(_cp&&!q.catalogUnsub){try{
q.catalogUnsub=reg.subscribe(_cp,function(_cq){var $U=_aw(_cq);if($U&&$U.entries instanceof Map){$U.entries.forEach(function(entry,envId){
var id=String((entry&&entry.environment&&entry.environment.environmentId)||envId||'');if(!id)return;if(q.catalog&&typeof q.catalog.stateAtom==='function'&&!q.stateUnsubs[id]){try{
q.stateUnsubs[id]=reg.subscribe(q.catalog.stateAtom(id),$T);}catch(_){}
}
if(typeof q.configAtomFactory==='function'&&!q.configUnsubs[id]){try{q.configUnsubs[id]=reg.subscribe(q.configAtomFactory(id),$T);}catch(_){}
}
});}
$T();},{immediate:true});}catch(_){}
}
if(q.serverConfigsAtom&&!q.configsMapUnsub){try{q.configsMapUnsub=reg.subscribe(q.serverConfigsAtom,$T);}catch(_){}
}
if(q.presentationsWithProvidersAtom&&!q.presWithProvidersUnsub){try{q.presWithProvidersUnsub=reg.subscribe(q.presentationsWithProvidersAtom,$T);}catch(_){}
}
var _e9=q.primaryStateAtom||q.primaryConfigAtom;if(_e9&&!q.primaryUnsub){try{q.primaryUnsub=reg.subscribe(_e9,$T);}catch(_){}
}
}
async function $q(){var q=st.quota;var _g8=(q.testHooksActive?$r(st.sharedRegistry):$p(st.sharedRegistry))&&Boolean(q.catalog||q.catalogValueAtom)&&
Boolean(q.configAtomFactory||q.serverConfigsAtom||q.presentationsWithProvidersAtom)&&
(q.testHooksActive||Boolean(q.refreshProvidersCmd&&(q.runAtomCommand||st.conn.runAtomCommand)));if(_g8){q.attached=true;$V();$v();return true;}
if(q.attaching)return false;q.attaching=true;q.attempts+=1;try{if(!q.testHooksActive){var reg=_w();if(reg)st.sharedRegistry=$k(st.sharedRegistry,reg);}
if(st.sharedRegistry)_h(st.sharedRegistry);var _em=!$p(st.sharedRegistry)||(!q.catalog&&!q.catalogValueAtom)||
(!q.configAtomFactory&&!q.serverConfigsAtom&&!q.presentationsWithProvidersAtom)||!q.refreshProvidersCmd||!(q.runAtomCommand||st.conn.runAtomCommand);if(!q.testHooksActive&&_em){
var _p=await $7($z());await _x(_p);if(!q.catalog||!q.configAtomFactory||!q.serverConfigsAtom||!q.refreshProvidersCmd||!q.runAtomCommand){
var _h3=/\/assets\/(?:catalog|themePalette|runtime|entities|button)-[^/?#]*\.js(?:[?#]|$)/i;for(var i=0;i<_p.length;i++){if(!_h3.test(_p[i]))continue;try{
var mod=await import(_p[i]);if(!q.catalog){var _hL=_bp(mod);if(_hL)q.catalog=_hL;}
if(!q.configAtomFactory){var _hk=scanExportsForQuotaConfigFactory(mod);if(_hk)q.configAtomFactory=_hk;}
if(!q.refreshProvidersCmd){var _hM=_aM(mod);if(_hM)q.refreshProvidersCmd=_hM;}
if(!q.runAtomCommand){var _gC=_bA(mod);if(_gC)q.runAtomCommand=_gC;}
if(!q.serverConfigsAtom){var ks=Object.keys(mod);for(var k=0;k<ks.length;k++){if(_s(mod[ks[k]])==='environment-server-configs'){q.serverConfigsAtom=mod[ks[k]];break;}
}
}
}catch(_){}
}
}
}
if(st.sharedRegistry){_h(st.sharedRegistry);$V();}
$v();q.attached=Boolean(st.sharedRegistry&&(q.catalog||q.catalogValueAtom||q.serverConfigsAtom||q.presentationsWithProvidersAtom||q.primaryConfigAtom||q.primaryStateAtom)
);if(!q.attached&&!q.testHooksActive&&q.attempts<15&&!q.retryTimer){var _h4=Math.min(10000,1200+q.attempts*800);q.retryTimer=setTimeout(function(){q.retryTimer=null;$q();},_h4);}
$a();return q.attached;}finally{q.attaching=false;}
}
function _bB(_h6,_ft){var q=st.quota;var _g9=_h6?8000:60000;var now=Date.now();if(now-q.lastRemoteRefreshAt<_g9)return 0;
if(!st.sharedRegistry||!q.refreshProvidersCmd||typeof q.refreshProvidersCmd.run!=='function'){return 0;}
var $o=_ft||$v();var _am=Array.isArray($o.devices)?$o.devices:[];var _gD=q.runAtomCommand||st.conn.runAtomCommand;var triggered=0;for(var i=0;i<_am.length;i++){var dev=_am[i];
if(!dev||!dev.connected||!dev.environmentId||dev.environmentId==='primary')continue;try{var $K={environmentId:String(dev.environmentId),input:{limitsOnly:true}};
if(typeof _gD==='function'){Promise.resolve(_gD(st.sharedRegistry,q.refreshProvidersCmd,$K,{reportFailure:false,reportDefect:false
})).catch(function(){});}else{Promise.resolve(q.refreshProvidersCmd.run(st.sharedRegistry,$K)).catch(function(){});}
triggered+=1;}catch(_){}
}
if(triggered>0)q.lastRemoteRefreshAt=now;return triggered;}
async function $5(_fA){var q=st.quota;await $q();$V();var $o=$v();var triggered=_bB(_fA!==false,$o);q.refreshing=Boolean(triggered>0||!q.attached);$a();
if(q.followUpTimer1)clearTimeout(q.followUpTimer1);if(q.followUpTimer2)clearTimeout(q.followUpTimer2);if(q.refreshFlagTimer)clearTimeout(q.refreshFlagTimer);
q.followUpTimer1=setTimeout(function(){q.followUpTimer1=null;$v();$a();},1500);q.followUpTimer2=setTimeout(function(){q.followUpTimer2=null;q.refreshing=false;$v();$a();},3500);
q.refreshFlagTimer=setTimeout(function(){q.refreshFlagTimer=null;if(q.refreshing){q.refreshing=false;$a();}
},2200);return $o;}
function friendlyQuotaDriverName(driver,displayName){var _A=String(displayName||'').trim();var $L;switch(driver){case'claudeAgent':$L='Claude Code';break;
case'codex':$L='Codex';break;case'antigravity':$L='Antigravity';break;case'cursor':$L='Cursor';break;case'workbuddy':$L='WorkBuddy';break;case'commandcode':$L='CommandCode';break;
case'grok':$L='Grok';break;case'opencode':$L='OpenCode';break;case'copilot':$L='Copilot';break;case'gemini':$L='Gemini CLI';break;case'pi':$L='Pi';break;
case'muse':$L='Muse Code';break;case'http':$L=_A||'HTTP 额度源';break;default:$L=_A||String(driver||'Agent');break;}
if(_A&&_A.toLowerCase()!==$L.toLowerCase()&&_A.toLowerCase()!==String(driver||'').toLowerCase()){return _A;}
return $L;}
function friendlyQuotaWindowLabel(kind,_hd,_fu){var _ax=String(_hd||'').trim();var _e_=_ax;var _bO='';if(_ax.slice(-1)===')'){var _en=_ax.lastIndexOf(' (');if(_en>0){
_e_=_ax.slice(0,_en).trim();_bO=_ax.slice(_en);}
}
var $c=_e_.toLowerCase();var $I=null;if((!_bO&&_fu===300)||$c==='5h'||$c==='5 hours'||$c==='5 hour'||$c==='5h limit'||$c==='session'||$c==='session limit'){$I='5小时';
}else if($c==='weekly'||$c==='weekly limit'||$c==='week'||$c==='7d'||$c==='7d limit'||$c==='7 days'||$c==='7 day'){$I='本周';
}else if($c==='monthly'||$c==='monthly limit'||$c==='month'||$c==='30d'||$c==='30 days'){$I='本月';}else if($c==='credits'){$I='点数';}else if($c==='total credits'){$I='总点数';
}else if($c==='extra credits'){$I='额外点数';}else if($c==='image generation'){$I='生图额度';}else if($c==='cursor models'){$I='Cursor 模型';}else if($c==='other models'){$I='其他模型';
}else if($c==='on-demand'||$c==='on demand'){$I='按需额度';}
if($I)return $I+_bO;if(_ax)return _ax;if(kind==='session')return'5小时';if(kind==='weekly')return'本周';if(kind==='monthly')return'本月';return'周期额度';}
function formatQuotaResetCountdown(resetsAtMs,_gi){if(!resetsAtMs||resetsAtMs<=0)return'';var _dJ=resetsAtMs-(_gi||Date.now());if(_dJ<=60000)return'即将重置';
var _b0=Math.floor(_dJ/60000);if(_b0<60)return _b0+'分钟后重置';var _d6=Math.floor(_b0/60);var _hN=_b0%60;if(_d6<24)return _hN===0?(_d6+'小时后重置'):(_d6+'h '+_hN+'m 后重置');
var _hO=Math.floor(_d6/24);var _e$=_d6%24;return _e$===0?(_hO+'天后重置'):(_hO+'天'+_e$+'h后重置');}
function formatQuotaSummaryLine($o,_gi){var _am=($o&&Array.isArray($o.devices))?$o.devices:[];var _gE=_aA($o);var _gF=_Q($o);var _fO=($o&&$o.updatedAtMs)||0;var rel;if(!_fO){
rel='待刷新';}else{var _dJ=Math.max(0,(_gi||Date.now())-_fO);if(_dJ<60000)rel='刚刚更新';else if(_dJ<3600000)rel=Math.floor(_dJ/60000)+'分钟前';else rel=Math.floor(_dJ/3600000)+'小时前';}
return'已连 '+_gE+'/'+_am.length+' 台设备 · '+_gF+' 项实时额度 · '+rel;}
function _bu(entry){var _gd=entry&&Array.isArray(entry.windows)?entry.windows:[];if(_gd.length===0)return-1;var min=101;for(var i=0;i<_gd.length;i++){
if(_gd[i].remainingPercent<min)min=_gd[i].remainingPercent;}
return min>100?-1:min;}
function _dK(entries){return entries.slice().sort(function(a,b){var _hl=a.windows&&a.windows.length>0?1:0;var _hm=b.windows&&b.windows.length>0?1:0;if(_hl!==_hm)return _hm-_hl;
var pa=(a.driver in $m)?$m[a.driver]:99;var pb=(b.driver in $m)?$m[b.driver]:99;if(pa!==pb)return pa-pb;
return String(a.displayName||a.accountHint||a.driver||'').localeCompare(String(b.displayName||b.accountHint||b.driver||''));});}
function mergeQuotasByAgent($o){var _am=($o&&Array.isArray($o.devices))?$o.devices:[];var _dm=Object.create(null);var _b1=[];for(var d=0;d<_am.length;d++){var dev=_am[d];
var _dH=(dev&&Array.isArray(dev.entries))?dev.entries:[];for(var e=0;e<_dH.length;e++){var entry=_dH[e];if(!entry||!Array.isArray(entry.windows)||entry.windows.length===0)continue;
var _df='';if(String(entry.accountHint||'').trim()){_df=String(entry.accountHint).trim().toLowerCase();}else if(String(entry.displayName||'').trim()){
_df=String(entry.displayName).trim().toLowerCase();}else if(entry.sourceKind==='quota_account'){var _gG=String(entry.key||'').toLowerCase();_df=String(entry.plan||'').trim()
?(String(entry.plan).trim().toLowerCase()+'::'+_gG)
:_gG;}else{_df=String(entry.sourceLabel||'').trim().toLowerCase();}
var mergeKey=String(entry.driver||'')+'::'+_df+'::'+String(entry.sourceLabel||'').trim().toLowerCase();if(!_dm[mergeKey]){_dm[mergeKey]=[];_b1.push(mergeKey);}
_dm[mergeKey].push({deviceLabel:dev.label||dev.environmentId,entry:entry});}
}
var $H=[];for(var k=0;k<_b1.length;k++){var $8=_dm[_b1[k]];var _dL=$8[0];var _fa=Object.create(null);var _eB=[];for(var i=0;i<$8.length;i++){
if(($8[i].entry.checkedAtMs||0)>=(_dL.entry.checkedAtMs||0))_dL=$8[i];if($8[i].deviceLabel&&!_fa[$8[i].deviceLabel]){_fa[$8[i].deviceLabel]=true;_eB.push($8[i].deviceLabel);}
}
var rep=_dL.entry;$H.push({mergeKey:_b1[k],driver:rep.driver,title:friendlyQuotaDriverName(rep.driver,rep.displayName),accountHint:rep.accountHint,plan:rep.plan,
sourceLabel:rep.sourceLabel,deviceLabels:_eB,windows:rep.windows.slice(),minRemainingPercent:_bu(rep)
});}
$H.sort(function(a,b){var pa=(a.driver in $m)?$m[a.driver]:99;var pb=(b.driver in $m)?$m[b.driver]:99;if(pa!==pb)return pa-pb;
if(a.minRemainingPercent!==b.minRemainingPercent)return a.minRemainingPercent-b.minRemainingPercent;return String(a.title||'').localeCompare(String(b.title||''));});return $H;}
var _aB={w:34,h:94};var _aC={w:112,h:30};async function $C(_eH){try{if(typeof GM!=='undefined'&&GM&&typeof GM.setFullscreen==='function'){var cur=false;
if(typeof GM.getFullscreenStatus==='function')cur=Boolean(await GM.getFullscreenStatus());else if(st.fullscreenStatus!==null)cur=st.fullscreenStatus;var next=!cur;
await GM.setFullscreen(next);st.fullscreenStatus=next;var msg=next?'已进入 Focus 全屏（长按胶囊或 ⌥F 退出）':'已退出 Focus 全屏';st.ui.statusNotice=msg;
if(_eH&&!st.ui.drawerOpen)_bn(msg,next?'blue':'green');$a();return next;}
st.ui.statusNotice='当前浏览器未暴露 GM.setFullscreen（仅 iPad Focus 浏览器支持）';if(_eH&&!st.ui.drawerOpen)_bn(st.ui.statusNotice,'amber');$a();return null;}catch(e){
st.ui.statusNotice='切换全屏失败：'+String((e&&e.message)||e||'unknown');$a();return null;}
}
function _d(){return Boolean(doc.documentElement&&doc.documentElement.classList&&doc.documentElement.classList.contains('dark'));}
function _u(edge){return(edge==='left'||edge==='right'||edge==='top'||edge==='bottom')?edge:'bottom';}
function _v(){var vw=($b.visualViewport&&$b.visualViewport.width)||$b.innerWidth||1024;var vh=($b.visualViewport&&$b.visualViewport.height)||$b.innerHeight||768;
return{vw:Math.max(240,vw),vh:Math.max(240,vh)};}
function _an(__){var $u=st.ui.fabWrap;if($u&&typeof $u.getBoundingClientRect==='function'){try{var $t=$u.getBoundingClientRect();if($t&&$t.width>0&&$t.height>0){
var _eN=__?($t.height>=$t.width):($t.width>=$t.height);if(_eN)return{w:$t.width,h:$t.height};}
}catch(_){}
}
return __?_aB:_aC;}
function _aJ(edge,fraction,_gj,_gk,vw,vh){var e=_u(edge);var __=(e==='left'||e==='right');
var f=(typeof fraction==='number'&&Number.isFinite(fraction))?Math.min(1,Math.max(0,fraction)):0.92;if(__){var _eo=6;var _bj=16;var _d7=Math.max(_bj,vh-_gk-118);
var x=e==='left'?_eo:Math.max(_eo,vw-_gj-_eo);var y=_bj+f*(_d7-_bj);return{edge:e,orient:'v',fraction:f,x:Math.round(x),y:Math.round(y),w:_gj,h:_gk};}
var _fP=10;var _aD=_fP;var _dn=Math.max(_aD,vw-_gj-_fP);var hx=_aD+f*(_dn-_aD);var hy=e==='top'?14:Math.max(16,vh-_gk-118);
return{edge:e,orient:'h',fraction:f,x:Math.round(hx),y:Math.round(hy),w:_gj,h:_gk};}
function _bq(left,top,_ih,_ii,vw,vh){var _eO=Math.max(80,vh-_ii-118);var _hn=[['left',Math.max(0,left)],['right',Math.max(0,vw-(left+_ih))],['top',Math.max(0,top)],
['bottom',Math.abs(top-_eO)]
];_hn.sort(function(a,b){return a[1]-b[1];});var edge=_hn[0][0];var __=(edge==='left'||edge==='right');var _eC=__?_aB:_aC;var fraction;if(__){var _bj=16;
var _d7=Math.max(_bj,vh-_eC.h-118);fraction=_d7>_bj?((top-_bj)/(_d7-_bj)):0.5;}else{var _aD=10;var _dn=Math.max(_aD,vw-_eC.w-10);fraction=_dn>_aD?((left-_aD)/(_dn-_aD)):0.5;}
return{edge:edge,fraction:Math.min(1,Math.max(0,fraction)),orient:__?'v':'h'
};}
function $y(_ci){var $u=st.ui.fabWrap;if(!$u)return null;var edge=_u(st.config.fabDockEdge);var __=(edge==='left'||edge==='right');var orient=__?'v':'h';
$u.setAttribute('data-t3-orient',orient);$u.setAttribute('class',_ci?'t3f-fab':'t3f-fab drag');var _$=_v();var dim=_an(__);
var _fb=_aJ(edge,st.config.fabDockFraction,dim.w,dim.h,_$.vw,_$.vh);$u.style.left=_fb.x+'px';$u.style.top=_fb.y+'px';$u.style.right='auto';$u.style.bottom='auto';
if(!_ci&&typeof requestAnimationFrame==='function'){requestAnimationFrame(function(){if(st.ui.fabWrap)st.ui.fabWrap.setAttribute('class','t3f-fab');});}else{
$u.setAttribute('class','t3f-fab');}
return _fb;}
function snapFabToPoint(left,top){var _$=_v();var _fQ=_u(st.config.fabDockEdge);var _gH=_an(_fQ==='left'||_fQ==='right');var $o=_bq(left,top,_gH.w,_gH.h,_$.vw,_$.vh);
st.config.fabDockEdge=$o.edge;st.config.fabDockFraction=$o.fraction;$Y(st.config);return $y(true);}
function _aa(val){var n=Number(val||0)||0;if(n<=0)return'0';return n>99?'99+':String(Math.floor(n));}
function _cH(){if(st.ui.fabWrap||!doc.body)return;$Z();var $u=mk('div','t3f-fab');$u.setAttribute('data-t3-focus-ui','true');var _aZ=mk('button','t3f-cap','',$u);_aZ.type='button';
_aZ.setAttribute('data-t3-focus-ui','true');_aZ.setAttribute('aria-label','T3 Code iPad 控制台（长按切全屏）');function _b$(dotColor){var item=mk('span','t3f-cap-item dim','',_aZ);
var dot=mk('span','t3f-cap-dot','',item);dot.style.background=dotColor;var num=mk('span','t3f-cap-num','0',item);return{item:item,num:num};}
var _fc=_b$('#FBBF24');mk('span','t3f-cap-sep','',_aZ);var _fR=_b$('#60A5FA');mk('span','t3f-cap-sep','',_aZ);var _fd=_b$('#34D399');doc.body.appendChild($u);st.ui.fabWrap=$u;
st.ui.capsuleBtn=_aZ;st.ui.attnEl=_fc.item;st.ui.attnNumEl=_fc.num;st.ui.runEl=_fR.item;st.ui.runNumEl=_fR.num;st.ui.compEl=_fd.item;st.ui.compNumEl=_fd.num;var startX=0;
var startY=0;var _dg=0;var _dM=0;var _eR=112;var _eS=30;var _ab=false;var _H=false;var _ac=null;var $R=null;function _b2(){if(_ac){clearTimeout(_ac);_ac=null;}
}
$u.addEventListener('pointerdown',function(e){$R=e.pointerId!==undefined?e.pointerId:1;startX=e.clientX||0;startY=e.clientY||0;var _$=_v();
var _gI=$u.getAttribute('data-t3-orient')==='v';var _gJ=_an(_gI);_eR=_gJ.w;_eS=_gJ.h;var _ep=parseFloat($u.style.left);var _fe=parseFloat($u.style.top);
if(!Number.isFinite(_ep)||!Number.isFinite(_fe)){var _ff=_aJ(st.config.fabDockEdge,st.config.fabDockFraction,_eR,_eS,_$.vw,_$.vh);_ep=_ff.x;_fe=_ff.y;}
_dg=_ep;_dM=_fe;_ab=false;_H=false;_b2();_ac=setTimeout(function(){_ac=null;if(_ab||$R===null)return;_H=true;
var $t=(typeof $u.getBoundingClientRect==='function')?$u.getBoundingClientRect():null;var rx=($t&&$t.width>0)?($t.left+$t.width/2):(_dg+_eR/2);
var ry=($t&&$t.height>0)?($t.top+$t.height/2):(_dM+_eS/2);_aP(rx,ry);try{if(navigator.vibrate)navigator.vibrate(18);}catch(_){}
$C(true);},_fx);try{$u.setPointerCapture(e.pointerId);}catch(_){}
});$u.addEventListener('pointermove',function(e){var pid=e.pointerId!==undefined?e.pointerId:1;if($R!==pid)return;var dx=(e.clientX||0)-startX;var dy=(e.clientY||0)-startY;
if(Math.hypot(dx,dy)>8){_b2();_ab=true;}
if(_ab){var _$=_v();var _g_=Math.min(Math.max(4,_$.vw-_eR-4),Math.max(4,_dg+dx));var _hz=Math.min(Math.max(4,_$.vh-_eS-4),Math.max(4,_dM+dy));
$u.setAttribute('class','t3f-fab drag');$u.style.left=Math.round(_g_)+'px';$u.style.top=Math.round(_hz)+'px';}
});function _hA(e){_b2();var pid=e.pointerId!==undefined?e.pointerId:1;if($R!==null&&$R!==pid)return;$R=null;$u.setAttribute('class','t3f-fab');if(_H){_H=false;_ab=false;return;}
if(_ab){_ab=false;var _fg=parseFloat($u.style.left);var _fS=parseFloat($u.style.top);if(Number.isFinite(_fg)&&Number.isFinite(_fS)){snapFabToPoint(_fg,_fS);}else{$y(true);}
}else{_cL();}
}
$u.addEventListener('pointerup',_hA);$u.addEventListener('pointercancel',function(){_b2();$R=null;_ab=false;_H=false;$y(true);});$y(false);_X();}
function _X(){if(!st.ui.attnNumEl||!st.ui.runNumEl||!st.ui.compNumEl)return;var r=st.radar;var bg=st.bgSync;var _hP=st.config.threadRadar?r.attentionCount:0;
var run=Math.max(st.config.bgThreadSync?bg.syncedCount:0,st.config.threadRadar?r.runningCount:0);var _hQ=st.config.threadRadar?r.completedCount:0;
st.ui.attnNumEl.textContent=_aa(_hP);st.ui.runNumEl.textContent=_aa(run);st.ui.compNumEl.textContent=_aa(_hQ);
if(st.ui.attnEl)st.ui.attnEl.setAttribute('class','t3f-cap-item'+(_hP>0?'':' dim'));if(st.ui.runEl)st.ui.runEl.setAttribute('class','t3f-cap-item'+(run>0?'':' dim'));
if(st.ui.compEl)st.ui.compEl.setAttribute('class','t3f-cap-item'+(_hQ>0?'':' dim'));}
function _U(){st.ui.drawerOpen=false;st.ui.statusNotice='';if(st.ui.backdropEl&&st.ui.backdropEl.parentNode)st.ui.backdropEl.parentNode.removeChild(st.ui.backdropEl);
st.ui.backdropEl=null;st.ui.drawerEl=null;}
function $e(){var _ad=st.ui.drawerEl;if(!_ad)return;$Z();var _dN=_d();_b(st.ui.backdropEl,_dN);_b(_ad,_dN);_ad.innerHTML='';var container=mk('div','t3f-dr-in','',_ad);
var _gK=mk('div','t3f-hd','',container);var _eD=mk('div','t3f-hd-l','',_gK);mk('div','t3f-ht','T3 Code',_eD);mk('span','t3f-tag','iPad v2.2.1',_eD);
var _cI=mk('button','t3f-cls','',_gK);_cI.type='button';_cI.setAttribute('aria-label','关闭');
_cI.innerHTML='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
_cI.addEventListener('click',_U);var _ca=st.radar.attentionCount+st.radar.runningCount+st.radar.completedCount;var _cr=_Q(st.quota.snapshot);
var _g$=mk('div','t3f-tabs','',container);[['radar',_ca>0?('会话雷达 ('+_ca+')'):'会话雷达'],['quota',_cr>0?('设备额度 ('+_cr+')'):'设备额度'],['settings','功能设置']
].forEach(function(_ao){var tb=mk('button','t3f-tab'+(st.ui.activeTab===_ao[0]?' on':''),_ao[1],_g$);tb.type='button';tb.addEventListener('click',function(){st.ui.activeTab=_ao[0];
if(_ao[0]==='quota')$5(false);$e();});});if(st.ui.statusNotice)mk('div','t3f-note',st.ui.statusNotice,container);function $O(label,_fZ,_hC,onClick){
var b=mk('button','t3f-fbtn'+(_hC?' pri':''));b.type='button';if(_fZ)mk('span','t3f-icw','',b).innerHTML=_fZ;mk('span','',label,b);b.addEventListener('click',onClick);return b;}
var _eq=(st.fullscreenStatus===true)?'退出全屏':((st.fullscreenStatus===false)?'Focus 全屏':'切换全屏');
var _fh='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
var _cb='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>';
if(st.ui.activeTab==='radar'){var _gL=mk('div','t3f-fgrid','',container);[['active','活跃 '+_ca],['attention','待处理 '+st.radar.attentionCount],
['running','运行中 '+st.radar.runningCount],['completed','完成 '+st.radar.completedCount],['all','全部 '+st.radar.totalCount]
].forEach(function(_ao){var fb=mk('button','t3f-fpill'+(st.ui.radarFilter===_ao[0]?' on':''),_ao[1],_gL);fb.type='button';fb.addEventListener('click',function(){
st.ui.radarFilter=_ao[0];$e();});});var _dO=mk('div','t3f-list','',container);var _O=st.radar.threads.filter(function(item){var f=st.ui.radarFilter;
if(f==='active')return item.bucket==='attention'||item.bucket==='running'||item.bucket==='completed';if(f==='all')return true;return item.bucket===f;});if(!st.config.threadRadar){
mk('div','t3f-empty','会话雷达已关闭，请在「功能设置」中开启。',_dO);}else if(_O.length===0){mk('div','t3f-empty',st.radar.totalCount>0?'当前筛选暂无会话，可切到「全部」查看。':'暂未检测到会话数据（请确认页面已完成加载）。',_dO);}else{
for(var ti=0;ti<_O.length;ti++){(function(item,_d$,_hD){var _dh=mk('button','t3f-rbtn'+(_hD?' div':''),'',_dO);_dh.type='button';var dotColor=item.bucket==='attention'
?(item.reason==='failed'?'#EF4444':'#F59E0B')
:(item.bucket==='running'?'#3B82F6':(item.bucket==='completed'?'#22C55E':'#94A3B8'));mk('span','t3f-dot','',_dh).style.background=dotColor;var _fT=mk('div','t3f-col','',_dh);
mk('div','t3f-tt',item.title,_fT);var _gM=item.bucket==='idle'?'空闲':_bW(item.reason==='failed'?'failed':item.bucket,item.reason);
mk('div','t3f-st',(item.projectName?(item.projectName+' · '):'')+_gM,_fT);if(_d$<5&&st.config.keyboardShortcuts)mk('span','t3f-hk','⌥'+(_d$+1),_dh);
_dh.addEventListener('click',function(){_U();_af(item.environmentId||'',item.id);});})(_O[ti],st.radar.threads.indexOf(_O[ti]),ti>0);}
}
var _dP=mk('div','t3f-acts','',container);_dP.appendChild($O(_eq,_fh,true,function(){$C(true);}));_dP.appendChild($O('测试提醒','',false,function(){api.testRadarAlert();
st.ui.statusNotice='已发出测试顶部提醒与状态检测';$e();}));_dP.appendChild($O('刷新',_cb,false,function(){$A();$q();}));}else if(st.ui.activeTab==='quota'){
var _b3=st.quota.snapshot||{updatedAtMs:0,debugInfo:'',devices:[]};var _hR=Date.now();var _hS=mk('div','t3f-qtop','',container);
mk('div','t3f-qsum',formatQuotaSummaryLine(_b3,_hR),_hS);var _ho=mk('div','t3f-qctrl','',_hS);var _ie=mk('div','t3f-qseg','',_ho);
[[true,'按设备'],[false,'按 Agent']].forEach(function(_ao){var sb=mk('button','t3f-segb'+(st.config.quotaGroupByDevice===_ao[0]?' on':''),_ao[1],_ie);sb.type='button';
sb.addEventListener('click',function(){st.config.quotaGroupByDevice=_ao[0];$Y(st.config);$e();});});var _fU=mk('button','t3f-eb',st.quota.refreshing?'刷新中...':'刷新',_ho);
_fU.type='button';_fU.addEventListener('click',function(){$5(true);});function _d8(_n,pct){var cls=pct>50?'ok':(pct>=20?'warn':'bad');mk('span','t3f-qpill '+cls,'剩余 '+pct+'%',_n);}
function _aQ(_n,title,_eI,_gV,windows,_dp,_hE){var blk=mk('div','t3f-qblk'+(_hE?' first':''),'',_n);var row=mk('div','t3f-qrow','',blk);var left=mk('div','t3f-col','',row);
mk('div','t3f-tt',title,left);if(_eI.length>0)mk('div','t3f-st',_eI.join(' · '),left);if(_gV>=0)_d8(row,_gV);if(_dp&&_dp.length>0){var _hB=mk('div','t3f-qchips','',blk);
for(var ci=0;ci<_dp.length;ci++){mk('span','t3f-qchip',_dp[ci],_hB);}
}
for(var wi=0;wi<windows.length;wi++){var win=windows[wi];var _hT=mk('div','t3f-qwin','',blk);var _fV=mk('div','t3f-qwl','',_hT);
mk('span','',friendlyQuotaWindowLabel(win.kind,win.label,win.windowDurationMins),_fV);var cd=formatQuotaResetCountdown(win.resetsAtMs,_hR);
mk('span','',win.remainingPercent+'%'+(cd?(' · '+cd):''),_fV);var trk=mk('div','t3f-qtrk','',_hT);var bar=mk('div','t3f-qbar','',trk);
bar.style.width=Math.max(0,Math.min(100,win.remainingPercent))+'%';bar.style.background=win.remainingPercent>50?'#22C55E':(win.remainingPercent>=20?'#F59E0B':'#EF4444');}
}
function _aK(_n,_di){var _dz=friendlyQuotaDriverName(_di.driver,_di.displayName);var msg=_di.unavailableReason==='needs_usage_access'
?(_dz+'：需在电脑端 T3 Code 授权读取用量权限（Usage Access）')
:(_dz+'：读取失败'+(_di.unavailableMessage?('（'+_di.unavailableMessage+'）'):''));mk('div','t3f-qwarn',msg,_n);}
var _ge=Array.isArray(_b3.devices)?_b3.devices:[];if(_ge.length===0){var _eE=mk('div','t3f-card','',container);
mk('div','t3f-empty','暂未读取到设备额度，请确认已在桌面端 T3 Code 登录或配置 HTTP 额度源。',_eE);if(_b3.debugInfo)mk('div','t3f-qmuted','诊断：'+_b3.debugInfo,_eE);}else if(st.config.quotaGroupByDevice){
for(var di=0;di<_ge.length;di++){var dev=_ge[di];var _do=mk('div','t3f-card','',container);var _gf=mk('div','t3f-qhd','',_do);var _if=mk('span','t3f-dot','',_gf);
_if.style.background=dev.connected?'#22C55E':'#94A3B8';var _ig=mk('div','t3f-col','',_gf);mk('div','t3f-tt',dev.label||dev.environmentId,_ig);
mk('span','t3f-tag',dev.connected?'在线':'离线',_gf);var _fW=_dK(Array.isArray(dev.entries)?dev.entries:[]);var _cJ=[];var _ai=[];var _c=[];for(var ei=0;ei<_fW.length;ei++){
var ent=_fW[ei];if(ent.windows&&ent.windows.length>0)_cJ.push(ent);else if(ent.unavailableReason==='source_error'||ent.unavailableReason==='needs_usage_access')_ai.push(ent);
else _c.push(ent);}
if(_cJ.length===0){for(var ni=0;ni<_ai.length;ni++)_aK(_do,_ai[ni]);if(_ai.length===0||_c.length>0){var _cs;if(!dev.connected&&!dev.configLoaded)_cs='设备当前未连接，暂无可展示的额度数据';
else if(!dev.configLoaded)_cs='正在等待该设备同步 Agent 配置…';else if(_c.length>0){var _fi=[];for(var mi=0;mi<_c.length;mi++){
var fn=friendlyQuotaDriverName(_c[mi].driver,_c[mi].displayName);if(_fi.indexOf(fn)===-1)_fi.push(fn);}
_cs='已启用 '+_fi.join(' · ')+'（暂未上报订阅剩余额度）';}else{_cs='该设备暂未配置或上报 Agent 额度';}
mk('div','t3f-qmuted',_cs,_do);}
}else{for(var li=0;li<_cJ.length;li++){var le=_cJ[li];var _hU=friendlyQuotaDriverName(le.driver,le.displayName);var _eT=[];if(le.sourceLabel)_eT.push(le.sourceLabel);
if(le.plan)_eT.push(le.plan);if(le.accountHint)_eT.push(le.accountHint);_aQ(_do,_hU,_eT,_bu(le),le.windows,[],false);}
for(var ni2=0;ni2<_ai.length;ni2++)_aK(_do,_ai[ni2]);if(_c.length>0){var _er=[];for(var mi2=0;mi2<_c.length;mi2++){
var fn2=friendlyQuotaDriverName(_c[mi2].driver,_c[mi2].displayName);if(_er.indexOf(fn2)===-1)_er.push(fn2);}
mk('div','t3f-qmuted','无订阅额度上报：'+_er.join(' · '),_do);}
}
}
}else{var _cK=mergeQuotasByAgent(_b3);if(_cK.length===0){var _gN=mk('div','t3f-card','',container);mk('div','t3f-empty','当前所有在线设备均未上报实时剩余额度。',_gN);
if(_b3.debugInfo)mk('div','t3f-qmuted','诊断：'+_b3.debugInfo,_gN);}else{var _h5=mk('div','t3f-card','',container);for(var ai=0;ai<_cK.length;ai++){var mg=_cK[ai];var _eU=[];
if(mg.sourceLabel)_eU.push(mg.sourceLabel);if(mg.plan)_eU.push(mg.plan);if(mg.accountHint)_eU.push(mg.accountHint);
_aQ(_h5,mg.title,_eU,mg.minRemainingPercent,mg.windows,mg.deviceLabels,ai===0);}
}
}
var _fj=mk('div','t3f-acts','',container);_fj.appendChild($O(_eq,_fh,true,function(){$C(true);}));_fj.appendChild($O(st.quota.refreshing?'刷新中...':'刷新额度',_cb,false,function(){
$5(true);}));}else{var _ha=mk('div','t3f-chips','',container);function _l(text,cls,dotColor){var _ej=mk('span','t3f-chip'+(cls?(' '+cls):''),'',_ha);
mk('span','t3f-cdot','',_ej).style.background=dotColor;mk('span','',text,_ej);}
var _cO=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(!st.config.bgThreadSync&&!st.config.threadRadar)_l('后台同步已关','','#94A3B8');
else if(_cO>0)_l('同步 · '+_cO+' 运行','b','#3B82F6');else if(st.bgSync.mounted||st.radar.attached)_l('雷达/同步就绪','g','#22C55E');else _l('等待挂载','a','#F59E0B');
if(!st.wakeLock.supported)_l('不支持亮屏锁','','#94A3B8');else if(st.config.wakeLockMode==='off')_l('亮屏锁关','','#94A3B8');else if(st.wakeLock.active)_l('亮屏生效','g','#22C55E');
else _l('亮屏待机','','#94A3B8');_l('图片 '+st.imgPreload.loadedUrls.size+' (缓存 '+st.imgPreload.blobUrls.size+')','','#94A3B8');
if(st.conn.openSockets.size>0)_l('WS 就绪 ('+st.conn.openSockets.size+')','g','#22C55E');else if(st.conn.phase==='reconnecting')_l('极速重连中','a','#F59E0B');
else _l('WS 待连接','','#94A3B8');function tog(_ij,title,_e0,_ay,key,div,fn,_fv,_f0){var row=mk('div','t3f-row'+(div?' div':''),'',_ij);var left=mk('div','t3f-col','',row);
mk('div','t3f-rt',title,left);mk('div','t3f-rd',_e0,left);if(_fv&&_f0){var eb=mk('button','t3f-eb',_fv,row);eb.type='button';eb.addEventListener('click',_f0);}
var sw=mk('button','t3f-sw'+(_ay?' on':''),'',row);sw.type='button';sw.setAttribute('role','switch');sw.setAttribute('aria-checked',_ay?'true':'false');
sw.setAttribute('aria-label',title);mk('span','t3f-thm','',sw);sw.addEventListener('click',function(){if(key){st.config[key]=!_ay;$Y(st.config);}
if(fn)fn(!_ay);});}
mk('div','t3f-gh','后台与提醒',container);var _hp=mk('div','t3f-card','',container);[['切会话后台持续加载','切换对话时继续拉取运行结果',st.config.bgThreadSync,'bgThreadSync',_5,'',null],
['唤醒极速重连与假死断开','切回前台/切网时自动跳过退避并清理假死连接',st.config.fastReconnect,'fastReconnect',function(n){if(n)$Q('settings');else $a();},'立即重连',function(){$Q('manual');
st.ui.statusNotice='已触发极速重连与假死检测';$e();}],['多会话雷达与顶部提醒','后台待审批/完成/出错时顶部横幅提示',st.config.threadRadar&&st.config.radarAlerts,'',function(n){
st.config.threadRadar=n;st.config.radarAlerts=n;$Y(st.config);_aj();},'',null],['提醒提示音','状态变化弹出横幅时轻响提示',st.config.radarSound,'radarSound',$a,'',null]
].forEach(function(sp,idx){tog(_hp,sp[0],sp[1],sp[2],sp[3],idx>0,sp[4],sp[5],sp[6]);});var _fX=mk('div','t3f-row div','',_hp);var _fk=mk('div','t3f-col','',_fX);
mk('div','t3f-rt','亮屏防休眠',_fk);mk('div','t3f-rd',st.wakeLock.lastError?('受限: '+st.wakeLock.lastError):'运行自动亮屏，空闲30秒释放',_fk);var _gO=mk('div','t3f-seg','',_fX);
[['auto','自动'],['always','常亮'],['off','关闭']].forEach(function(_ao){var mb=mk('button','t3f-segb'+(st.config.wakeLockMode===_ao[0]?' on':''),_ao[1],_gO);mb.type='button';
mb.addEventListener('click',function(){st.config.wakeLockMode=_ao[0];$Y(st.config);$i();$a();});});mk('div','t3f-gh','触控与阅读',container);var _hq=mk('div','t3f-card','',container);
var _d9=mk('div','t3f-c2','',_hq);[['长按触发右键','侧栏长按 0.46s 菜单','longPressContextMenu',_z],['快捷短语栏','输入栏上方常用胶囊','quickPhrasesEnabled',function(){$s();$a();}],
['图片手势灯箱','双击/双指缩放与下滑关闭','imageLightbox',$a],['聊天图片预加载','后台预解析与缓存图片','imagePreload',_g],['回到底部按钮','上翻历史显示 ↓ 回底','scrollToBottomBtn',function(){$D();$a();}],
['长代码自动折叠','超过 18 行代码点击展开','codeBlockFold',function(){$D();$a();}],['外接键盘快捷键','⌥F全屏 ⌥M面板 ⌥1~5 ⌥↓','keyboardShortcuts',$a],
['Litong 浅色主题','侧栏按状态分色显示卡片','litongTheme',function(){_2();$a();}]
].forEach(function(sp,idx){tog(_d9,sp[0],sp[1],st.config[sp[2]],sp[2],idx>=2,sp[3],idx===1?(st.ui.phraseEditorOpen?'收起':'管理'):'',idx===1?function(){
st.ui.phraseEditorOpen=!st.ui.phraseEditorOpen;$e();}:null);if(idx%2===1&&_d9.lastChild)_d9.lastChild.setAttribute('class',_d9.lastChild.getAttribute('class')+' odd');});
if(st.ui.phraseEditorOpen){var pe=mk('div','t3f-pe','',_hq);var _dp=mk('div','t3f-pwrap','',pe);(st.config.quickPhrases||[]).forEach(function(_h7,_ik){
var pc=mk('span','t3f-pchip','',_dp);mk('span','',_h7,pc);var del=mk('button','t3f-pdel','×',pc);del.type='button';_aR(del,'click',function(){
st.config.quickPhrases.splice(_ik,1);$Y(st.config);$s();$e();});});var _fl=mk('div','t3f-prow','',pe);var inp=mk('input','t3f-inp','',_fl);inp.type='text';
inp.placeholder='新增常用指令...';var _gP=mk('button','t3f-ibtn pri','添加',_fl);_gP.type='button';_aR(_gP,'click',function(){var val=String(inp.value||'').trim().slice(0,80);
if(!val)return;if(st.config.quickPhrases.indexOf(val)===-1)st.config.quickPhrases.push(val);$Y(st.config);$s();$e();});var _gQ=mk('button','t3f-ibtn','默认',_fl);_gQ.type='button';
_aR(_gQ,'click',function(){st.config.quickPhrases=_Z.slice();$Y(st.config);$s();$e();});}
if(st.ui.backupOpen){var _hV=mk('div','t3f-bbox','',container);var bTa=mk('textarea','t3f-ta','',_hV);bTa.value=api.exportConfig();var _hW=mk('div','t3f-brow','',_hV);
_hW.appendChild($O('复制 JSON','',false,function(){try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(bTa.value);}catch(_){}
st.ui.statusNotice='配置 JSON 已尝试复制到剪贴板（也可全选文本框复制）';$e();}));_hW.appendChild($O('应用导入','',true,function(){
st.ui.statusNotice=api.importConfig(bTa.value)?'配置已导入并立即生效':'JSON 格式无效，未修改配置';$e();}));}
var _dQ=mk('div','t3f-acts','',container);_dQ.appendChild($O(_eq,_fh,true,function(){$C(true);}));_dQ.appendChild($O('重新检测',_cb,false,function(){
st.ui.statusNotice='已刷新运行状态、设备额度与预加载队列';$A();$q();}));_dQ.appendChild($O('备份/恢复','',false,function(){st.ui.backupOpen=!st.ui.backupOpen;$e();}));}
mk('div','t3f-hint','提示：拖拽悬浮胶囊贴左右边变竖排、贴上下边变横排 · 长按直接切换全屏 · 侧栏长按打开右键菜单',container);_ad.appendChild(container);}
function _cL(){if(st.ui.drawerOpen||!doc.body)return;$Z();st.ui.drawerOpen=true;var _dN=_d();var _R=mk('div','t3f-bk');_R.setAttribute('data-t3-focus-ui','true');_b(_R,_dN);
_R.style.cssText='z-index:2147483645';_R.addEventListener('click',function(e){if(e.target===_R)_U();});var _ad=mk('div','t3f-dr','',_R);_ad.setAttribute('data-t3-focus-ui','true');
_b(_ad,_dN);doc.body.appendChild(_R);st.ui.backdropEl=_R;st.ui.drawerEl=_ad;$e();var _eF=function(){_R.style.opacity='1';_ad.style.opacity='1';_ad.style.transform='scale(1)';};
if(typeof requestAnimationFrame==='function')requestAnimationFrame(_eF);else setTimeout(_eF,16);}
function $a(){_X();if(st.ui.drawerOpen)$e();}
function _hX(){_bU();$Z();_2();_cH();_by();_bL();_aq();_bM();_z();_5();_aj();_g();$s();$D();$i();setTimeout(function(){$q();},600);_aR(doc,'visibilitychange',function(){
if(doc.visibilityState==='visible'){$A();$q();}else{$d();$i();}
});_aR($b,'pageshow',function(){$A();$q();});_aR($b,'resize',function(){$y(false);});if($b.visualViewport&&typeof $b.visualViewport.addEventListener==='function'){
$b.visualViewport.addEventListener('resize',function(){$y(false);});}
_aR($b,'focus',$i);_aR($b,'online',function(){if(st.config.fastReconnect)$Q('online');$A();$5(false);});_aR(doc,'pointerdown',function(){
if(st.config.wakeLockMode!=='off'&&!st.wakeLock.active)$i();},{passive:true});}
var api={getState:function(){return{config:Object.assign({},st.config,{quickPhrases:(st.config.quickPhrases||[]).slice()}),fab:{dockEdge:_u(st.config.fabDockEdge),
dockFraction:st.config.fabDockFraction,
orientation:(st.ui.fabWrap&&st.ui.fabWrap.getAttribute('data-t3-orient'))||((st.config.fabDockEdge==='left'||st.config.fabDockEdge==='right')?'v':'h')
},bgSync:{mounted:st.bgSync.mounted,syncedCount:st.bgSync.syncedCount,state:st.bgSync.state
},radar:{enabled:st.config.threadRadar,attached:st.radar.attached,source:st.radar.source,attentionCount:st.radar.attentionCount,runningCount:st.radar.runningCount,
completedCount:st.radar.completedCount,totalCount:st.radar.totalCount,alertCount:st.radar.alertCount,threads:st.radar.threads.slice()
},quota:{attached:st.quota.attached,refreshing:st.quota.refreshing,connectedDeviceCount:_aA(st.quota.snapshot),totalLiveQuotas:_Q(st.quota.snapshot),
debugInfo:(st.quota.snapshot&&st.quota.snapshot.debugInfo)||'',devices:((st.quota.snapshot&&st.quota.snapshot.devices)||[]).slice()
},longPress:{enabled:st.config.longPressContextMenu,triggerCount:st.longPress.triggerCount,cssApplied:Boolean(doc.getElementById(_aO))
},wakeLock:{supported:st.wakeLock.supported,active:st.wakeLock.active,lastError:st.wakeLock.lastError,lastRecoveredAt:st.wakeLock.lastRecoveredAt
},imagePreload:{loadedCount:st.imgPreload.loadedUrls.size,pendingCount:_ds(),blobCachedCount:st.imgPreload.blobUrls.size
},lightbox:{open:st.lightbox.open,index:st.lightbox.index,scale:st.lightbox.scale
},scrollBtnVisible:st.scroll.visible,codeFoldCssApplied:Boolean(doc.getElementById(_a2)),litongThemeApplied:Boolean(doc.getElementById(_Y)),fastReconnect:{
enabled:st.config.fastReconnect,wrapped:st.conn.wrapped,openCount:st.conn.openSockets.size,connectingCount:st.conn.connectingSockets.size,phase:st.conn.phase,
reconnectCount:st.conn.reconnectCount,zombieCuts:st.conn.zombieCuts
}
};},setConfig:function(_gl){if(_gl&&typeof _gl==='object'){_bD(st.config,_gl);$Y(st.config);_2();_z();_5();_aj();_g();$s();$D();$i();$y(false);$a();}
return api.getState();},toggleFullscreen:function(toast){return $C(toast);},recheckNow:function(){$A();$q();},refreshQuota:function(){return $5(true);},
preloadThreadImages:preloadThreadImages,openPanel:_cL,closePanel:_U,openThread:_af,insertPhrase:_bc,openLightbox:_be,closeLightbox:closeLightbox,scrollToBottom:_ak,
forceReconnect:$Q,_test:{setConnDeps:function($n){if(!$n||typeof $n!=='object')return;if('catalog'in $n)st.conn.catalog=$n.catalog;
if('runAtomCommand'in $n)st.conn.runAtomCommand=$n.runAtomCommand;if('retryAtom'in $n)st.conn.retryAtom=$n.retryAtom;if('registry'in $n&&$n.registry)st.sharedRegistry=$n.registry;
},setQuotaDeps:function($n){if(!$n||typeof $n!=='object')return;st.quota.testHooksActive=true;if('registry'in $n&&$n.registry)st.sharedRegistry=$n.registry;
if('catalog'in $n)st.quota.catalog=$n.catalog;if('catalogValueAtom'in $n)st.quota.catalogValueAtom=$n.catalogValueAtom;
if('configAtomFactory'in $n)st.quota.configAtomFactory=$n.configAtomFactory;if('serverConfigsAtom'in $n)st.quota.serverConfigsAtom=$n.serverConfigsAtom;
if('presentationsWithProvidersAtom'in $n)st.quota.presentationsWithProvidersAtom=$n.presentationsWithProvidersAtom;
if('refreshProvidersCmd'in $n)st.quota.refreshProvidersCmd=$n.refreshProvidersCmd;if('runAtomCommand'in $n)st.quota.runAtomCommand=$n.runAtomCommand;
if(st.sharedRegistry)_h(st.sharedRegistry);$V();$v();},setImageDeps:function($n){if(!$n||typeof $n!=='object')return;if('registry'in $n&&$n.registry)st.sharedRegistry=$n.registry;
if('assetsApi'in $n)st.imgPreload.assetsApi=$n.assetsApi;if('sessionStore'in $n)st.imgPreload.sessionStore=$n.sessionStore;
if('threadStore'in $n)st.imgPreload.threadStore=$n.threadStore;if('threadsAtom'in $n)st.imgPreload.threadsAtom=$n.threadsAtom;},snapFabToPoint:snapFabToPoint,
getQuotaHelpers:function(){return{inferQuotaAccountMeta:inferQuotaAccountMeta,friendlyQuotaDriverName:friendlyQuotaDriverName,friendlyQuotaWindowLabel:friendlyQuotaWindowLabel,
formatQuotaResetCountdown:formatQuotaResetCountdown,mergeQuotasByAgent:mergeQuotasByAgent,formatQuotaSummaryLine:formatQuotaSummaryLine,
scanExportsForQuotaConfigFactory:scanExportsForQuotaConfigFactory
};}
},testRadarAlert:function(){var target=st.radar.threads[0]||{id:'demo-thread',environmentId:'',title:'测试会话：等待你的审批确认',projectName:'T3 Code',reason:'approval'
};_ae(target,'attention');return true;},exportConfig:function(){return JSON.stringify(st.config,null,2);},importConfig:function(_et){try{
var $h=(typeof _et==='string')?JSON.parse(_et):_et;if(!$h||typeof $h!=='object')return false;api.setConfig($h);return true;}catch(_){return false;}
}
};$b.__t3IpadFocusSuite=api;if($b!==window)window.__t3IpadFocusSuite=api;if(doc.readyState==='loading'){doc.addEventListener('DOMContentLoaded',_hX,{once:true});}else{_hX();}
})();
