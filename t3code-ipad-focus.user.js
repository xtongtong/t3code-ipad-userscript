// ==UserScript==
// @name T3 Code iPad Focus 增强套件
// @name:zh-CN T3 Code iPad Focus 增强套件
// @namespace https://app.t3.codes/
// @version 2.2.3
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
var doc=typeof document!=='undefined'?document:(($c&&$c.document)||null);function _cH(v){return typeof v==='function';}
function _aW(t,ev,fn,o){if(t&&_cH(t.addEventListener))t.addEventListener(ev,fn,o);}
function ga(el,k){return(el&&_cH(el.getAttribute))?el.getAttribute(k):null;}
function pd(e){if(e&&_cH(e.preventDefault))e.preventDefault();}
function _gh(id,css,en){var p=doc&&(doc.head||doc.documentElement);if(!p)return;var ex=doc.getElementById(id);if(!en){if(ex&&ex.parentNode)ex.parentNode.removeChild(ex);return;}
if(!ex){ex=doc.createElement('style');ex.id=id;ex.textContent=css;p.appendChild(ex);}
else if(ex.textContent!==css)ex.textContent=css;}
var _bD='t3_ipad_focus_suite_v1';var _2='t3-ipad-litong-css';var _aT='t3-ipad-longpress-css';var _a8='t3-ipad-codefold-css';var _fN='t3-ipad-ui-css';var _eY=460;var _c6=10;
var _fO=520;var _d5=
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
'!important;\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2) !important;\n}\n';var _3=['继续','先分析原因，先别改代码','跑一下测试并修复报错','用中文简洁总结改动','提交代码并推送'
];var _ep={bgThreadSync:true,fastReconnect:true,threadRadar:true,radarAlerts:true,radarSound:false,longPressContextMenu:true,wakeLockMode:'auto',imagePreload:true,
imageLightbox:true,quickPhrasesEnabled:true,quickPhrasesCollapsed:false,quickPhrases:_3.slice(),scrollToBottomBtn:true,codeBlockFold:true,keyboardShortcuts:true,litongTheme:true,
quotaGroupByDevice:true,fabDockEdge:'bottom',fabDockFraction:0.92,fabBottomPx:128
};function _dO($L){if(!Array.isArray($L))return _3.slice();var out=[];for(var i=0;i<$L.length&&out.length<16;i++){var s=String($L[i]||'').trim().slice(0,80);
if(s&&out.indexOf(s)===-1)out.push(s);}
return out;}
function _bL(target,$h){if(!$h||typeof $h!=='object')return;var _e_=['bgThreadSync','fastReconnect','threadRadar','radarAlerts','radarSound',
'longPressContextMenu','imagePreload','imageLightbox','quickPhrasesEnabled','quickPhrasesCollapsed','scrollToBottomBtn',
'codeBlockFold','keyboardShortcuts','litongTheme','quotaGroupByDevice'
];for(var i=0;i<_e_.length;i++){var k=_e_[i];if(typeof $h[k]==='boolean')target[k]=$h[k];}
if($h.wakeLockMode==='auto'||$h.wakeLockMode==='always'||$h.wakeLockMode==='off'){target.wakeLockMode=$h.wakeLockMode;}
if(Array.isArray($h.quickPhrases)){target.quickPhrases=_dO($h.quickPhrases);}
if($h.fabDockEdge==='left'||$h.fabDockEdge==='right'||$h.fabDockEdge==='top'||$h.fabDockEdge==='bottom'){target.fabDockEdge=$h.fabDockEdge;}
if(typeof $h.fabDockFraction==='number'&&Number.isFinite($h.fabDockFraction)){target.fabDockFraction=Math.min(1,Math.max(0,$h.fabDockFraction));}
if(typeof $h.fabBottomPx==='number'&&Number.isFinite($h.fabBottomPx)){target.fabBottomPx=$h.fabBottomPx;}
}
function _gi(){var $K=Object.assign({},_ep,{quickPhrases:_3.slice()});try{var _gj=(typeof GM_getValue==='function')?GM_getValue(_bD,null):null;
var raw=(typeof _gj==='string'&&_gj)?_gj:((typeof localStorage!=='undefined')?localStorage.getItem(_bD):null
);if(raw)_bL($K,JSON.parse(raw));}catch(_){}
return $K;}
function $3(cfg){var _fS=JSON.stringify(cfg);try{if(typeof localStorage!=='undefined')localStorage.setItem(_bD,_fS);}catch(_){}
try{if(typeof GM_setValue==='function')GM_setValue(_bD,_fS);}catch(_){}
}
var st={config:_gi(),sharedRegistry:null,discoveredChunkUrls:null,bgSync:{mounted:false,syncedCount:0,state:'idle',unsub:null,timer:null,attempts:0,attaching:false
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
},ui:{fabWrap:null,capsuleBtn:null,attnEl:null,runEl:null,compEl:null,attnNumEl:null,runNumEl:null,compNumEl:null,backdropEl:null,drawerEl:null,listEl:null,drawerOpen:false,
activeTab:'radar',radarFilter:'active',phraseEditorOpen:false,backupOpen:false,statusNotice:'',lastRenderKey:'',lastRenderedTab:'',lastRenderedFilter:'',drawerInteracting:false,
drawerScrollLockUntil:0,drawerUnlockTimer:null,pendingDrawerRender:false
}
};var _gk=12000;function _b(v){return Boolean(v&&typeof v==='object'&&('read'in v||'init'in v||'_tag'in v||Array.isArray(v.label)));}
function $r(obj){return Boolean(obj&&typeof obj==='object'&&typeof obj.mount==='function'&&typeof obj.subscribe==='function'&&typeof obj.get==='function'&&obj.nodes instanceof Map
);}
function $p(obj){return $r(obj)&&obj.nodes.size>0;}
function $k(a,b){if(!$r(a))return $r(b)?b:null;if(!$r(b))return a;return b.nodes.size>a.nodes.size?b:a;}
function _cZ(el){if(!el)return null;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];
if(k.indexOf('__reactContainer$')===0||k.indexOf('__reactFiber$')===0){return el[k];}
}
}catch(_){}
return null;}
function _B(){var $R=$p(st.sharedRegistry)?st.sharedRegistry:null;if($R&&$R.nodes.size>=15)return $R;try{if($c&&$p($c.__t3AtomRegistry)){$R=$k($R,$c.__t3AtomRegistry);
if($R&&$R.nodes.size>=15){st.sharedRegistry=$R;return $R;}
}
}catch(_){}
var _gE=doc.getElementById('root')||doc.body;var _eI=_cZ(_gE)||(doc.body&&doc.body!==_gE?_cZ(doc.body):null);if(!_eI)return $R;var _e5=[_eI];var _fT=0;while(_e5.length>0&&_fT<_gk){
var _a6=_e5.pop();_fT+=1;if(!_a6)continue;if(_a6.memoizedProps&&$r(_a6.memoizedProps.value)){$R=$k($R,_a6.memoizedProps.value);if($R&&$R.nodes.size>=15)break;}
var dep=_a6.dependencies&&_a6.dependencies.firstContext;while(dep){var ctx=dep.context;if(ctx){if($r(ctx._currentValue)){$R=$k($R,ctx._currentValue);if($R&&$R.nodes.size>=15)break;
}
if($r(ctx._currentValue2)){$R=$k($R,ctx._currentValue2);if($R&&$R.nodes.size>=15)break;}
}
dep=dep.next;}
if($R&&$R.nodes.size>=15)break;if(_a6.sibling)_e5.push(_a6.sibling);if(_a6.child)_e5.push(_a6.child);}
if($R){st.sharedRegistry=$k(st.sharedRegistry,$R);if($p(st.sharedRegistry)&&$c){try{$c.__t3AtomRegistry=st.sharedRegistry;}catch(_){}
}
return st.sharedRegistry;}
return $R;}
function $z(){var _7=Object.create(null);var out=[];var origin=(typeof location!=='undefined'&&location.origin)||'';var _c7=origin?(origin+'/assets/'):'';function _gF(raw){
if(!raw||typeof raw!=='string')return;try{var _bM=new URL(raw,origin||'https://app.t3.codes').href;if(_c7&&_bM.indexOf(_c7)!==0)return;var _bE=_bM.split('#')[0].split('?')[0];
if(!_bE.endsWith('.js'))return;if(!_7[_bM]){_7[_bM]=true;out.push(_bM);}
}catch(_){}
}
try{if(typeof performance!=='undefined'&&typeof performance.getEntriesByType==='function'){var entries=performance.getEntriesByType('resource')||[];
for(var i=0;i<entries.length;i++){_gF(entries[i]&&entries[i].name);}
}
}catch(_){}
try{var nodes=doc.querySelectorAll('link[rel="modulepreload"][href], script[src]');for(var j=0;j<nodes.length;j++){_gF(nodes[j].getAttribute('href')||nodes[j].getAttribute('src'));
}
}catch(_){}
return out;}
async function $$(_fD){var $K=(_fD||[]).slice();var _7=Object.create(null);var _eJ=false;var _d6=false;var _d7=false;for(var i=0;i<$K.length;i++){_7[$K[i]]=true;
if(/\/assets\/button-[^/?#]+\.js/i.test($K[i]))_eJ=true;if(/\/assets\/catalog-[^/?#]+\.js/i.test($K[i]))_d6=true;if(/\/assets\/themePalette-[^/?#]+\.js/i.test($K[i]))_d7=true;}
if(_eJ&&_d6&&_d7)return $K;if(Array.isArray(st.discoveredChunkUrls)&&st.discoveredChunkUrls.length>0){for(var d=0;d<st.discoveredChunkUrls.length;d++){
if(!_7[st.discoveredChunkUrls[d]]){_7[st.discoveredChunkUrls[d]]=true;$K.push(st.discoveredChunkUrls[d]);}
}
return $K;}
if(typeof fetch!=='function')return $K;var _aH=(typeof location!=='undefined'&&location.origin)||'https://app.t3.codes';var _4=[];for(var e=0;e<$K.length;e++){
if(/\/assets\/(?:index|main)-[^/?#]+\.js/i.test($K[e])){_4.push($K[e]);}
}
var _cI=[];var _aX=Object.create(null);async function _dE(url){if(!url||_aX[url])return;_aX[url]=true;try{var res=await fetch(url,{credentials:'same-origin'});
if(!res||!res.ok)return;var text=await res.text();var re=/(?:\/assets\/|\.\/|\bassets\/)([A-Za-z0-9._-]+\.js)\b/g;var m;while((m=re.exec(text))!==null){
var _dP=new URL('/assets/'+m[1],_aH).href;if(!_7[_dP]){_7[_dP]=true;$K.push(_dP);_cI.push(_dP);}
if(/\/assets\/main-[^/?#]+\.js/i.test(_dP)&&!_aX[_dP]){_4.push(_dP);}
}
}catch(_){}
}
for(var idx=0;idx<_4.length&&idx<4;idx++){await _dE(_4[idx]);}
if(_cI.length>0)st.discoveredChunkUrls=_cI;return $K;}
async function _a9(url,_cb){try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++){var hit=_cb(mod[keys[k]]);if(hit)return hit;}
}catch(_){}
return null;}
async function $N($7,_g8,_gy,_cb){var _aB=Object.create(null);for(var i=0;i<$7.length;i++){var u1=$7[i];if(!_g8.test(u1))continue;_aB[u1]=true;var h1=await _a9(u1,_cb);
if(h1)return h1;}
var _fU=0;for(var j=0;j<$7.length&&_fU<12;j++){var u2=$7[j];if(_aB[u2]||!_gy.test(u2))continue;_aB[u2]=true;_fU+=1;var h2=await _a9(u2,_cb);if(h2)return h2;}
return null;}
async function _C(_u){var reg=_B();if($p(reg))return reg;var $7=await $$(_u||$z());var _j=reg;var _im=/\/assets\/(?:button|utils|runtime)-[^/?#]*\.js(?:[?#]|$)/i;
for(var i=0;i<$7.length;i++){if(!_im.test($7[i]))continue;try{var mod=await import($7[i]);var ks=Object.keys(mod);for(var k=0;k<ks.length;k++){var v=mod[ks[k]];if($r(v)){
_j=$k(_j,v);}else if(v&&typeof v==='object'&&('_currentValue'in v||'_currentValue2'in v)){if($r(v._currentValue))_j=$k(_j,v._currentValue);
if($r(v._currentValue2))_j=$k(_j,v._currentValue2);}
}
if($p(_j)&&_j.nodes.size>=15)break;}catch(_){}
}
if(_j){st.sharedRegistry=$k(st.sharedRegistry,_j);if($p(st.sharedRegistry)&&$c){try{$c.__t3AtomRegistry=st.sharedRegistry;}catch(_){}
}
return st.sharedRegistry;}
return _j;}
var _dF=35;function _bN(registry){if(!registry||!(registry.nodes instanceof Map))return null;var _8=registry.nodes.keys();var $0;while(!($0=_8.next()).done){var atom=$0.value;
if(atom&&typeof atom==='object'&&Array.isArray(atom.label)&&atom.label[0]==='web-running-thread-keep-alive'){return atom;}
}
return null;}
function _c8(_fE){if(!_fE||typeof _fE.forEach!=='function')return 0;var _d8=0;try{_fE.forEach(function(_fF){if(_fF&&typeof _fF.size==='number')_d8+=_fF.size;});}catch(_){}
return _d8;}
async function _aI(){var bg=st.bgSync;if(!st.config.bgThreadSync||bg.mounted||bg.attaching)return;bg.attaching=true;try{var _u=$z();var registry=await _C(_u);
var atom=_bN(registry);if(!atom){atom=await $N(_u,/\/assets\/entities-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:main|runtime|session|thread|store|app|index)[^/?#]*\.js(?:[?#]|$)/i,
function(v){return(v&&typeof v==='object'&&Array.isArray(v.label)&&v.label[0]==='web-running-thread-keep-alive')?v:null;}
);}
if(!st.config.bgThreadSync||bg.mounted)return;if(registry&&atom){bg.unsub=registry.subscribe(atom,function(val){bg.syncedCount=_c8(val);bg.state='active';$i();$a();},
{immediate:true}
);bg.mounted=true;bg.state='active';bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
$i();$a();return;}
bg.state='waiting';$a();bg.attempts+=1;if(st.config.bgThreadSync&&!bg.mounted&&bg.attempts<_dF){if(bg.timer)clearTimeout(bg.timer);
bg.timer=setTimeout(_aI,bg.attempts<10?1200:3000);}
}catch(_){bg.state='waiting';$a();}finally{bg.attaching=false;}
}
function _9(){var bg=st.bgSync;if(st.config.bgThreadSync){if(!bg.mounted){bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
_aI();}else{$a();}
}else{if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
if(typeof bg.unsub==='function'){try{bg.unsub();}catch(_){}
}
bg.unsub=null;bg.mounted=false;bg.syncedCount=0;bg.state='disabled';$i();$a();}
}
var _cJ=30000;function __(){if(st.wakeLock.idleTimer){clearTimeout(st.wakeLock.idleTimer);st.wakeLock.idleTimer=null;}
}
async function _a_(){__();var _hb=st.wakeLock.sentinel;st.wakeLock.sentinel=null;st.wakeLock.active=false;if(_hb&&typeof _hb.release==='function'){
try{await _hb.release();}catch(_){}
}
$a();}
async function _a$(){if(!st.wakeLock.supported||st.wakeLock.sentinel||st.wakeLock.requesting)return;if(typeof document!=='undefined'&&doc.visibilityState==='hidden')return;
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
_a_();return;}
if(mode==='always'){__();_a$();return;}
var _fP=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(_fP>0){__();_a$();}else if(st.wakeLock.sentinel){if(!st.wakeLock.idleTimer){
st.wakeLock.idleTimer=setTimeout(function(){st.wakeLock.idleTimer=null;if(st.config.wakeLockMode==='auto'&&Math.max(st.bgSync.syncedCount,st.radar.runningCount)===0){_a_();}
},_cJ);}
}
}
function $A(){st.wakeLock.lastRecoveredAt=Date.now();if(st.config.fastReconnect){$V('foreground');}
if(st.config.bgThreadSync){if(!st.bgSync.mounted){st.bgSync.attempts=0;_aI();}else{$i();}
}
if(st.config.threadRadar){if(!st.radar.attached||st.radar.source!=='entities-visible'){st.radar.attempts=0;_a2();}else{$B();}
}
if(st.config.imagePreload){_bq();_$();}
if(st.config.litongTheme)_6();if(st.config.longPressContextMenu)_be();if(st.config.quickPhrasesEnabled)_p();if(st.config.codeBlockFold){_bA();_ak();}
$a();}
var _bZ=3;var _c2=3;var _b0=2;var _cn=240;var _k=180;var $g=40;var _cc=12;var _c3=10;var _eZ=40;var _eq=40;var _cK=3500;var _c9=15000;var _c_=12000;var _dQ=20000;
var _aY=Object.create(null);function _cL(_cF,_fG){while(_cF.size>_fG){var _gG=_cF.values().next().value;if(_gG===undefined)break;_cF.delete(_gG);}
}
function _av(_cF,url,_fG){_cF.add(url);_cL(_cF,_fG);}
function _dG(){var ip=st.imgPreload;return ip.urlQueue.length+ip.inflightUrls+ip.resolveQueue.length+ip.inflightResolves+ip.hydrateQueue.length+ip.inflightHydrates;}
function _ay(url){return typeof url==='string'&&(/^https?:\/\//i.test(url)||/^blob:/i.test(url));}
function _aZ($G){var ip=st.imgPreload;if(!st.config.imagePreload||typeof $G!=='string'||!/^https?:\/\//i.test($G))return;if(ip.blobUrls.has($G)||_aY[$G])return;
if(typeof fetch!=='function'||typeof URL==='undefined'||typeof URL.createObjectURL!=='function')return;_aY[$G]=true;fetch($G,{credentials:'include'})
.then(function(res){if(!res||!res.ok)return null;return res.blob();})
.then(function(blob){if(!blob||!blob.size||blob.size>25*1024*1024)return;if(blob.type&&blob.type.indexOf('image/')!==0)return;
if(!st.config.imagePreload||ip.blobUrls.has($G))return;var _c$=URL.createObjectURL(blob);if(!_c$)return;ip.blobUrls.set($G,_c$);ip.blobOrder.push($G);
while(ip.blobOrder.length>_eq){var _e$=ip.blobOrder.shift();var _eK=ip.blobUrls.get(_e$);ip.blobUrls.delete(_e$);if(_eK&&typeof URL.revokeObjectURL==='function'){
try{URL.revokeObjectURL(_eK);}catch(_){}
}
}
$a();})
.catch(function(){})
.finally(function(){delete _aY[$G];});}
function _er(){var ip=st.imgPreload;ip.blobOrder.length=0;ip.blobUrls.forEach(function(_c$){if(_c$&&typeof URL!=='undefined'&&typeof URL.revokeObjectURL==='function'){
try{URL.revokeObjectURL(_c$);}catch(_){}
}
});ip.blobUrls.clear();}
function _by(img){var ip=st.imgPreload;var src=img.currentSrc||img.src||'';if(_ay(src)){_av(ip.loadedUrls,src,_k);ip.seenUrls.add(src);_cL(ip.seenUrls,_k);
if(/^https?:\/\//i.test(src))_aZ(src);}
if(!img.dataset.t3Decoded){img.dataset.t3Decoded='1';if(typeof img.decode==='function')img.decode().catch(function(){});}
$a();}
function _bq(){var ip=st.imgPreload;ip.domFlushTimer=null;if(!st.config.imagePreload)return;try{
var _bO=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img, [role="dialog"] img');
if(!_bO||_bO.length===0)_bO=doc.querySelectorAll('img');for(var i=0;i<_bO.length;i++){var img=_bO[i];
if(!img||(img.closest&&(img.closest('[data-slot="sidebar"]')||img.closest('[data-t3-focus-ui]'))))continue;if(img.getAttribute('loading')==='lazy'||img.loading==='lazy'){try{
img.loading='eager';img.setAttribute('loading','eager');}catch(_){}
}
if(img.complete&&img.naturalWidth>0){_by(img);}else if(img.src&&!img.dataset.t3Tracked){img.dataset.t3Tracked='1';(function(target){target.addEventListener('load',function(){
if(st.config.imagePreload)_by(target);},{once:true});})(img);}
}
}catch(_){}
}
function _da(){var ip=st.imgPreload;if(!st.config.imagePreload||ip.domFlushTimer)return;ip.domFlushTimer=setTimeout(_bq,120);}
function _c4(){var ip=st.imgPreload;if(ip.observer||typeof MutationObserver==='undefined'||!doc.body)return;ip.observer=new MutationObserver(_da);ip.observer.observe(doc.body,{
childList:true,subtree:true,attributes:true,attributeFilter:['src','loading']
});}
function _db(){var ip=st.imgPreload;if(ip.observer){try{ip.observer.disconnect();}catch(_){}
ip.observer=null;}
if(ip.domFlushTimer){clearTimeout(ip.domFlushTimer);ip.domFlushTimer=null;}
}
async function _ba(){var ip=st.imgPreload;if(st.sharedRegistry&&ip.assetsApi&&ip.sessionStore&&ip.threadStore)return true;if(ip.initPromise)return ip.initPromise;
ip.initPromise=(async function(){try{var _u=await $$($z());var reg=await _C(_u);if(!ip.assetsApi){ip.assetsApi=await $N(_u,/\/assets\/themePalette-[^/?#]+\.js(?:[?#]|$)/i,
/\/assets\/(?:main|ChatMarkdown|ThreadRouteView|ReadOnlyThreadTimeline|utils)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.createUrl==='function'&&typeof v.createUrls==='function')?v:null;}
);}
if(!ip.sessionStore){ip.sessionStore=await $N(_u,/\/assets\/session-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:runtime|themePalette|main|entities)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.preparedConnectionValueAtom==='function'&&typeof v.sessionStateAtom==='function')?v:null;}
);}
if(!ip.threadStore){ip.threadStore=await $N(_u,/\/assets\/(?:entities|runtime|themePalette)[^/?#]*\.js(?:[?#]|$)/i,
/\/assets\/(?:main|ThreadRouteView|ReadOnlyThreadTimeline)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.stateAtom==='function'&&typeof v.threadAtom==='function')?v:null;}
);}
if(!ip.threadsAtom&&st.radar.threadsAtom){ip.threadsAtom=st.radar.threadsAtom;}
if(!ip.threadsAtom&&reg&&reg.nodes instanceof Map){var _8=reg.nodes.values();var $0;while(!($0=_8.next()).done){var node=$0.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(lbl==='visibleThreadShells'||lbl==='threads'){ip.threadsAtom=node.atom;
if(lbl==='visibleThreadShells')break;}
}
}
return Boolean(reg&&(ip.assetsApi||ip.threadStore));}catch(_){return false;}finally{ip.initPromise=null;}
})();return ip.initPromise;}
function _5(url){var ip=st.imgPreload;if(!st.config.imagePreload||!_ay(url))return;if(ip.seenUrls.has(url)||ip.loadedUrls.has(url)||ip.failedUrls.has(url)){
if(ip.loadedUrls.has(url)&&!ip.blobUrls.has(url))_aZ(url);return;}
_av(ip.seenUrls,url,_k);ip.urlQueue.push(url);_dc();}
function _dc(){var ip=st.imgPreload;while(st.config.imagePreload&&ip.inflightUrls<_c2&&ip.urlQueue.length>0){var url=ip.urlQueue.shift();
if(!url||ip.loadedUrls.has(url)||ip.failedUrls.has(url))continue;ip.inflightUrls+=1;(function($G){var settled=false;var img=new Image();img.decoding='async';
var _dd=setTimeout(function(){_bb(false);},_dQ);function _bb(ok){if(settled)return;settled=true;clearTimeout(_dd);ip.inflightUrls=Math.max(0,ip.inflightUrls-1);if(ok){
_av(ip.loadedUrls,$G,_k);if(typeof img.decode==='function')img.decode().catch(function(){});ip.warmRing.push(img);while(ip.warmRing.length>_eZ)ip.warmRing.shift();_aZ($G);}else{
_av(ip.failedUrls,$G,_k);try{img.src='';}catch(_){}
}
$a();_dc();}
img.addEventListener('load',function(){_bb(true);},{once:true});img.addEventListener('error',function(){_bb(false);},{once:true});img.src=$G;})(url);}
}
function _es(environmentId){var reg=st.sharedRegistry;var ip=st.imgPreload;if(reg&&ip.sessionStore&&typeof ip.sessionStore.preparedConnectionValueAtom==='function'){try{
var conn=reg.get(ip.sessionStore.preparedConnectionValueAtom(environmentId));if(conn&&conn._tag==='Some'&&conn.value&&typeof conn.value.httpBaseUrl==='string'){
return conn.value.httpBaseUrl;}
}catch(_){}
}
if(reg&&reg.nodes instanceof Map){var _8=reg.nodes.values();var $0;while(!($0=_8.next()).done){var node=$0.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(typeof lbl==='string'&&lbl.indexOf('preparedConnection')!==-1&&lbl.indexOf(environmentId)!==-1){
var v=node._value;var $Y=v&&v._tag==='Success'?v.value:v;if($Y&&$Y._tag==='Some'&&$Y.value&&typeof $Y.value.httpBaseUrl==='string'){return $Y.value.httpBaseUrl;}
}
}
}
return null;}
function _dR(envId,res){if(!res)return'';if(res._tag==='attachment')return envId+'|att|'+res.attachmentId;
if(res._tag==='media-file')return envId+'|mf|'+(res.threadId||'')+'|'+(res.path||'');
if(res._tag==='tool-output-image')return envId+'|toi|'+(res.threadId||'')+'|'+(res.itemId||'')+'|'+String(res.index||0);return envId+'|'+JSON.stringify(res);}
function _v(envId,resource){var ip=st.imgPreload;if(!st.config.imagePreload||!envId||!resource)return;var key=_dR(envId,resource);if(!key||ip.seenResources.has(key))return;
ip.seenResources.add(key);_cL(ip.seenResources,_cn);ip.resolveQueue.push({envId:envId,resource:resource});_bP();}
function _bP(){var ip=st.imgPreload;var reg=st.sharedRegistry;while(st.config.imagePreload&&ip.inflightResolves<_bZ&&ip.resolveQueue.length>0){var job=ip.resolveQueue.shift();
if(!job||!reg||!ip.assetsApi)continue;ip.inflightResolves+=1;(function(_bY){var done=false;var unsub=null;var _hK=setTimeout(_a0,_c9);function _a0(){if(done)return;done=true;
clearTimeout(_hK);if(typeof unsub==='function'){try{unsub();}catch(_){}
}
ip.inflightResolves=Math.max(0,ip.inflightResolves-1);_bP();}
try{var _hL=ip.assetsApi.createUrl({environmentId:_bY.envId,input:{resource:_bY.resource}
});unsub=reg.subscribe(_hL,function(res){if(!res)return;if(res._tag==='Success'&&res.value&&typeof res.value.relativeUrl==='string'){var rel=res.value.relativeUrl;var _a7=null;
if(/^https?:\/\//i.test(rel)){_a7=rel;}else{var _fV=_es(_bY.envId)||(typeof location==='object'?location.origin:null);if(_fV){try{_a7=new URL(rel,_fV).toString();}catch(_){}
}
}
_a0();if(_a7)_5(_a7);}else if(res._tag==='Failure'){_a0();}
},{immediate:true});}catch(_){_a0();}
})(job);}
}
function _o(rawTarget){if(!rawTarget||typeof rawTarget!=='string')return null;var _bE=rawTarget.trim().replace(/^<|>$/g,'');if(!_bE||/^(?:data:|blob:|#)/i.test(_bE))return null;
try{_bE=decodeURI(_bE);}catch(_){}
if(/^https?:\/\//i.test(_bE))return{kind:'url',value:_bE,hostOnly:false};var _fW=_bE.split('#')[0].split('?')[0];
if(!/\.(?:png|jpe?g|webp|gif|bmp|avif|svg)$/i.test(_fW))return null;var _g=_fW;if(/^file:\/\/\/[a-zA-Z]:[\\/]/.test(_g)){_g=_g.slice('file:///'.length);
}else if(/^file:\/\//i.test(_g)){_g=_g.slice('file://'.length);}
if(!_g)return null;var _in=_g.charAt(0)==='/'||/^[a-zA-Z]:[\\/]/.test(_g);return{kind:'path',value:_g,hostOnly:!_in};}
function _Z($h,envId,threadId,$l){if(!$h||$l.count>=$g)return;$l.count+=1;if($h.kind==='url'){_5($h.value);}else{var res={_tag:'media-file',threadId:threadId,path:$h.value};
if($h.hostOnly)res.hostOnly=true;_v(envId,res);}
}
function _c(markdown,envId,threadId,$l){if(typeof markdown!=='string')return;var _dw=[];if(markdown.indexOf('![')!==-1){
var _hM=/!\[[^\]]*\]\((?:<([^>]+)>|([^)\s]+))(?:\s+(?:"[^"]*"|'[^']*'))?\)/g;var m;while((m=_hM.exec(markdown))!==null)_dw.push(m[1]||m[2]);}
if(markdown.indexOf('<img')!==-1){var _gH=/<img\b[^>]*\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)')/gi;var hm;while((hm=_gH.exec(markdown))!==null)_dw.push(hm[1]||hm[2]);}
for(var i=_dw.length-1;i>=0&&$l.count<$g;i--){_Z(_o(_dw[i]),envId,threadId,$l);}
}
function _dH(att){if(!att||typeof att!=='object'||!att.id)return false;if(att.type==='image')return true;var _gl=String(att.mimeType||'').toLowerCase();
return _gl.indexOf('image/')===0;}
function _b1(attachments,envId,$l){if(!Array.isArray(attachments)||attachments.length===0)return;for(var i=attachments.length-1;i>=0&&$l.count<$g;i--){var att=attachments[i];
if(!_dH(att))continue;$l.count+=1;if(_ay(att.previewUrl))_5(att.previewUrl);_v(envId,{_tag:'attachment',attachmentId:att.id});}
}
function _dS(entry){if(!entry||typeof entry!=='object'||entry.type!=='image')return false;var src=entry.source&&typeof entry.source==='object'?entry.source:null;
if(src&&src.type!=='base64')return false;var _gl=String(src?(src.media_type||''):(entry.mimeType||'')).toLowerCase();
return /^image\/(?:png|jpe?g|webp|gif|bmp|avif|svg\+xml)$/i.test(_gl)||_gl.indexOf('image/')===0;}
function _b2(output){if(!output)return[];if(Array.isArray(output))return output;if(typeof output==='object'){if(Array.isArray(output.content))return output.content;
if(output.result&&typeof output.result==='object'){if(Array.isArray(output.result.content))return output.result.content;if(Array.isArray(output.result))return output.result;}
}
return[output];}
function _bc(item){if(!item||typeof item!=='object')return 0;if(item.type!=='dynamic_tool'||item.outputOmitted===true||item.viewedImagePath)return 0;var _gI=_b2(item.output);
var count=0;for(var i=0;i<_gI.length&&count<_cc;i++){if(_dS(_gI[i]))count+=1;}
return count;}
function _D(item,envId,threadId,$l){if(!item||typeof item!=='object'||$l.count>=$g)return;_b1(item.attachments,envId,$l);var _X=item.threadId||threadId;
if(typeof item.viewedImagePath==='string'&&item.viewedImagePath.trim()){_Z(_o(item.viewedImagePath),envId,_X,$l);}
if(Array.isArray(item.images)){for(var ii=item.images.length-1;ii>=0&&$l.count<$g;ii--){var vi=item.images[ii];var vp=typeof vi==='string'?vi:(vi&&(vi.path||vi.url||vi.src));
if(vp)_Z(_o(vp),envId,_X,$l);}
}
if(typeof item.text==='string')_c(item.text,envId,_X,$l);if(typeof item.markdown==='string')_c(item.markdown,envId,_X,$l);
if(typeof item.proposedPlan==='string')_c(item.proposedPlan,envId,_X,$l);var _fa=_bc(item);for(var ti=0;ti<_fa&&$l.count<$g;ti++){if(!item.id)break;$l.count+=1;
_v(envId,{_tag:'tool-output-image',threadId:_X,itemId:item.id,index:ti});}
}
function $8(_I,envId,threadId){if(!_I||typeof _I!=='object')return 0;var $l={count:0};if(Array.isArray(_I.visibleTurnItems)){
for(var vi=_I.visibleTurnItems.length-1;vi>=0&&$l.count<$g;vi--){var _d9=_I.visibleTurnItems[vi];_D(_d9&&_d9.item?_d9.item:_d9,envId,threadId,$l);}
}
if(Array.isArray(_I.turnItems)){for(var ti=_I.turnItems.length-1;ti>=0&&$l.count<$g;ti--){var _d_=_I.turnItems[ti];_D(_d_&&_d_.item?_d_.item:_d_,envId,threadId,$l);}
}
if(Array.isArray(_I.messages)){for(var mi=_I.messages.length-1;mi>=0&&$l.count<$g;mi--){_D(_I.messages[mi],envId,threadId,$l);}
}
return $l.count;}
function _co(envId,threadId){var reg=st.sharedRegistry;if(!reg||!(reg.nodes instanceof Map))return null;var key='environment-thread-state:'+envId+'\u0000'+threadId;
var _8=reg.nodes.values();var $0;while(!($0=_8.next()).done){var node=$0.value;var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(lbl===key){
var val=node._value;if(val&&val._tag==='Success')val=val.value;if(val&&val.data&&val.data._tag==='Some'&&val.data.value){return val.data.value;}
}
}
return null;}
function _as(envId,threadId,versionKey,_en){var ip=st.imgPreload;if(!st.config.imagePreload||!envId||!threadId)return;var tKey=envId+'\u0000'+threadId;
var _hc=String(versionKey||'1');if(ip.hydratedVersions.get(tKey)===_hc||ip.activeHydrates[tKey])return;for(var i=0;i<ip.hydrateQueue.length;i++){if(ip.hydrateQueue[i].tKey===tKey){
ip.hydrateQueue[i].versionKey=_hc;if(_en){var moved=ip.hydrateQueue.splice(i,1)[0];ip.hydrateQueue.unshift(moved);}
return;}
}
var job={tKey:tKey,envId:envId,threadId:threadId,versionKey:_hc};if(_en)ip.hydrateQueue.unshift(job);else ip.hydrateQueue.push(job);$a();_P();}
function _P(){var ip=st.imgPreload;var reg=st.sharedRegistry;while(st.config.imagePreload&&ip.inflightHydrates<_b0&&ip.hydrateQueue.length>0){var job=ip.hydrateQueue.shift();
if(!job)continue;if(ip.hydratedVersions.get(job.tKey)===job.versionKey||ip.activeHydrates[job.tKey])continue;var _dJ=_co(job.envId,job.threadId);if(_dJ){
ip.hydratedVersions.set(job.tKey,job.versionKey);$8(_dJ,job.envId,job.threadId);continue;}
if(!reg||!ip.threadStore||typeof ip.threadStore.stateAtom!=='function'){continue;}
ip.activeHydrates[job.tKey]=true;ip.inflightHydrates+=1;(function(_bY){var settled=false;var _bF=null;var unsub=null;function _bb(_fH){if(settled)return;settled=true;
clearTimeout(_dd);if(_bF)clearTimeout(_bF);if(typeof unsub==='function'){try{unsub();}catch(_){}
}
delete ip.activeHydrates[_bY.tKey];ip.inflightHydrates=Math.max(0,ip.inflightHydrates-1);if(_fH)ip.hydratedVersions.set(_bY.tKey,_bY.versionKey);$a();_P();}
var _dd=setTimeout(function(){_bb(false);},_c_);try{var stateAtom=ip.threadStore.stateAtom({environmentId:_bY.envId,threadId:_bY.threadId});
unsub=reg.subscribe(stateAtom,function(val){if(!val)return;var raw=val&&val._tag==='Success'?val.value:val;if(raw&&raw.data&&raw.data._tag==='Some'&&raw.data.value){
$8(raw.data.value,_bY.envId,_bY.threadId);if(!_bF){_bF=setTimeout(function(){_bb(true);},350);}
}else if(raw&&raw.error){_bb(false);}
},{immediate:true});}catch(_){_bb(false);}
})(job);}
}
function _bd(){var ip=st.imgPreload;if(!st.config.imagePreload||!st.sharedRegistry)return;var _r=[];var _hd=Object.create(null);
var $L=Array.isArray(st.radar.threads)?st.radar.threads:[];var _fX={completed:0,attention:0,running:1,idle:2};for(var i=0;i<$L.length;i++){var item=$L[i];
if(!item||!item.id||!item.environmentId)continue;var k=item.environmentId+'\u0000'+item.id;_hd[k]=true;_r.push({envId:item.environmentId,threadId:item.id,
priority:_fX[item.bucket]!==undefined?_fX[item.bucket]:2,updatedAt:item.updatedAt||0,versionKey:String(item.completedAtMs||item.runId||item.updatedAt||'1')
});}
if(_r.length===0&&ip.threadsAtom){try{var raw=st.sharedRegistry.get(ip.threadsAtom);var $Y=raw&&raw._tag==='Success'?raw.value:raw;var arr=Array.isArray($Y)?$Y:[];
for(var j=0;j<arr.length;j++){var t=arr[j];if(!t||!t.id||!t.environmentId)continue;if(t.archived===true||t.deleted===true)continue;
if(t.archivedAt!==null&&t.archivedAt!==undefined&&t.archivedAt!=='')continue;var ver=String((t.latestRun&&(t.latestRun.completedAt||t.latestRun.id))||t.updatedAt||'1');_r.push({
envId:String(t.environmentId),threadId:String(t.id),priority:1,updatedAt:Number(t.updatedAt||0)||0,versionKey:ver
});}
}catch(_){}
}
_r.sort(function(a,b){if(a.priority!==b.priority)return a.priority-b.priority;return(b.updatedAt||0)-(a.updatedAt||0);});var top=_r.slice(0,_c3);for(var n=0;n<top.length;n++){
_as(top[n].envId,top[n].threadId,top[n].versionKey,false);}
_P();}
function preloadThreadImages(envId,threadId,versionKey,_en){if(!st.config.imagePreload||!envId||!threadId)return false;_ba().then(function(_gm){
if(!st.config.imagePreload||!_gm)return;_as(String(envId),String(threadId),String(versionKey||Date.now()),_en!==false);_P();});return true;}
async function _$(){if(!st.config.imagePreload)return;var _gm=await _ba();var reg=st.sharedRegistry;if(!st.config.imagePreload||!_gm||!reg||!(reg.nodes instanceof Map))return;
var _gJ='environment-thread-state:';var _8=reg.nodes.values();var $0;while(!($0=_8.next()).done){var node=$0.value;
var lbl=node&&node.atom&&Array.isArray(node.atom.label)?node.atom.label[0]:'';if(typeof lbl!=='string'||lbl.indexOf(_gJ)!==0)continue;var _he=lbl.slice(_gJ.length);
var sep=_he.indexOf('\u0000');if(sep<=0)continue;var envId=_he.slice(0,sep);var threadId=_he.slice(sep+1);if(!envId||!threadId)continue;var val=node._value;
if(val&&val._tag==='Success')val=val.value;if(!val||!val.data||val.data._tag!=='Some'||!val.data.value)continue;$8(val.data.value,envId,threadId);}
_bd();}
function _l(){var ip=st.imgPreload;if(st.config.imagePreload){_c4();_bq();if(!ip.initialScanTimer){ip.initialScanTimer=setTimeout(function(){ip.initialScanTimer=null;_$();},700);}
if(!ip.scanTimer){ip.scanTimer=setInterval(_$,_cK);}
}else{_db();if(ip.initialScanTimer){clearTimeout(ip.initialScanTimer);ip.initialScanTimer=null;}
if(ip.scanTimer){clearInterval(ip.scanTimer);ip.scanTimer=null;}
ip.urlQueue.length=0;ip.resolveQueue.length=0;ip.hydrateQueue.length=0;ip.warmRing.length=0;_er();}
$a();}
var _hZ=['[data-t3-focus-ui="true"]{','--a:rgba(255,255,255,0.94);--b:rgba(15,23,42,0.08);--c:0 22px 54px rgba(15,23,42,0.16),0 2px 10px rgba(15,23,42,0.06);',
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
'.t3f-rstat.run{background:rgba(59,130,246,0.12);color:var(--r);}.t3f-rstat.ok{background:rgba(34,197,94,0.12);color:#15803D;}[data-t3-dark="1"] .t3f-rstat.ok{color:#86EFAC;}',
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
].join('');function $4(){_gh(_fN,_hZ,true);}
function _h(el,_d1){if(el)el.setAttribute('data-t3-dark',_d1?'1':'0');return el;}
function mk(tag,cls,txt,_s){var el=doc.createElement(tag);if(cls)el.setAttribute('class',cls);if(txt!==undefined&&txt!==null)el.textContent=txt;if(_s)_s.appendChild(el);return el;}
function _6(){var _s=doc.head||doc.documentElement;if(!_s)return;var _a=doc.getElementById(_2);if(!st.config.litongTheme){if(_a&&_a.parentNode)_a.parentNode.removeChild(_a);
if(st.cssObserver){try{st.cssObserver.disconnect();}catch(_){}
st.cssObserver=null;}
return;}
if(!_a){_a=doc.createElement('style');_a.id=_2;}
if(_a.textContent!==_d5)_a.textContent=_d5;if(_a.parentNode!==_s||_s.lastElementChild!==_a){_s.appendChild(_a);}
if(!st.cssObserver&&typeof MutationObserver!=='undefined'){st.cssObserver=new MutationObserver(function(){if(!st.config.litongTheme)return;var cur=doc.getElementById(_2);
var p=doc.head||doc.documentElement;if(!cur||!p||p.lastElementChild===cur)return;var now=Date.now();if(now-st.cssMoveWindowStart>1000){st.cssMoveWindowStart=now;st.cssMoveCount=0;}
if(st.cssMoveCount>=8)return;st.cssMoveCount+=1;p.appendChild(cur);});st.cssObserver.observe(_s,{childList:true});}
}
var _et=['[data-slot="sidebar"] [data-sidebar-row],','[data-slot="sidebar"] [data-sidebar-row] *:not(input):not(textarea):not([contenteditable="true"]),',
'[data-slot="sidebar"] [role="option"],','[data-slot="sidebar"] [role="option"] *:not(input):not(textarea):not([contenteditable="true"]) {',
'  -webkit-touch-callout: none !important;','  -webkit-user-select: none !important;','  user-select: none !important;','}','[data-slot="sidebar"] input,',
'[data-slot="sidebar"] textarea,','[data-slot="sidebar"] [contenteditable="true"] {','  -webkit-touch-callout: default !important;','  -webkit-user-select: text !important;',
'  user-select: text !important;','}'
].join('\n');function _be(){_gh(_aT,_et,st.config.longPressContextMenu);}
function _aw(e){return(e&&typeof e.pointerId==='number')?e.pointerId:0;}
function _cp(el){if(!el||el.nodeType!==1)return false;var tag=el.tagName?el.tagName.toUpperCase():'';if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return true;
if(el.isContentEditable)return true;if(typeof el.getAttribute==='function'){var ce=el.getAttribute('contenteditable');if(ce===''||ce==='true'||ce==='plaintext-only')return true;}
return false;}
function _b4(el){if(!el||el.nodeType!==1)return false;if(typeof el.getAttribute==='function'){if(el.getAttribute('data-t3-focus-ui')==='true')return true;
if(el.getAttribute('role')==='menu')return true;}
if(el.classList&&typeof el.classList.contains==='function'&&el.classList.contains('dropdown-glass')){return true;}
return false;}
function _fb(el){var cur=(el&&el.nodeType===3)?el.parentNode:el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('.dropdown-glass, [role="menu"]'))return true;
}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(_b4(cur)&&(!cur.getAttribute||cur.getAttribute('data-t3-focus-ui')!=='true'))return true;cur=cur.parentNode;}
return false;}
function _br(el){if(!el)return false;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];if(k.indexOf('__reactProps$')===0){var _hx=el[k];
if(_hx&&typeof _hx.onContextMenu==='function')return true;}
}
}catch(_){}
return false;}
function _d$(el){var cur=el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('[data-slot="sidebar"]'))return true;}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(typeof cur.getAttribute==='function'&&cur.getAttribute('data-slot')==='sidebar')return true;cur=cur.parentNode;}
return false;}
function _cq(_g9){var el=_g9;if(el&&el.nodeType===3)el=el.parentNode;if(!el||el.nodeType!==1)return null;var _cM=el;while(_cM&&_cM!==document&&_cM!==doc.documentElement){
if(_cp(_cM)||_b4(_cM))return null;_cM=_cM.parentNode;}
var cur=el;while(cur&&cur!==document&&cur!==doc.body&&cur!==doc.documentElement&&cur.id!=='root'){if(typeof cur.oncontextmenu==='function')return cur;if(_br(cur))return cur;
if(typeof cur.getAttribute==='function'){if(cur.getAttribute('data-sidebar-row')!==null)return cur;if(cur.getAttribute('role')==='option'&&_d$(cur))return cur;
if(cur.getAttribute('data-thread-item')!==null||cur.getAttribute('data-testid')==='sidebar-project-folder'){if(typeof cur.querySelector==='function'){
var row=cur.querySelector('[data-sidebar-row]');if(row)return row;}
}
}
cur=cur.parentNode;}
return null;}
function _aU(x,y){if(!document||!doc.body||typeof doc.createElement!=='function')return;try{$4();var _bf=mk('div','t3f-ripple');_bf.setAttribute('data-t3-focus-ui','true');
_bf.style.cssText='left:'+Math.round(x-20)+'px;top:'+Math.round(y-20)+'px;';doc.body.appendChild(_bf);var _cr=function(){_bf.style.transform='scale(1.15)';_bf.style.opacity='0';};
if(typeof requestAnimationFrame==='function')requestAnimationFrame(_cr);else setTimeout(_cr,16);setTimeout(function(){if(_bf.parentNode)_bf.parentNode.removeChild(_bf);},260);
}catch(_){}
}
function $e(){var lp=st.longPress;if(lp.timer){clearTimeout(lp.timer);lp.timer=null;}
lp.pointerId=null;lp.rawTarget=null;lp.target=null;}
function _bg(){var lp=st.longPress;lp.timer=null;if(!st.config.longPressContextMenu||!lp.target||lp.target.isConnected===false){$e();return;}
var target=lp.target;var rawTarget=(lp.rawTarget&&lp.rawTarget.isConnected!==false)?lp.rawTarget:target;var _io=(lp.pointerId!==null)?lp.pointerId:0;
var _hN=lp.pointerType||'touch';var clientX=lp.lastX;var clientY=lp.lastY;var screenX=lp.screenX;var screenY=lp.screenY;lp.triggered=true;lp.suppressNativeCtxUntil=Date.now()+900;
if(typeof PointerEvent==='function'&&rawTarget&&typeof rawTarget.dispatchEvent==='function'){lp.ignoringSyntheticCancel=true;try{
rawTarget.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,cancelable:true,composed:true,pointerId:_io,pointerType:_hN,isPrimary:true
}));}catch(_){}finally{lp.ignoringSyntheticCancel=false;}
}
try{var sel=(typeof window.getSelection==='function')?window.getSelection():null;if(sel&&sel.rangeCount>0&&typeof sel.removeAllRanges==='function')sel.removeAllRanges();}catch(_){}
var _ea=false;lp.dispatchingSynthetic=true;try{var _eb=null;if(typeof MouseEvent==='function'){_eb=new MouseEvent('contextmenu',{bubbles:true,cancelable:true,composed:true,view:$c,
button:2,buttons:2,clientX:clientX,clientY:clientY,screenX:screenX,screenY:screenY
});}else if(document&&typeof doc.createEvent==='function'){_eb=doc.createEvent('MouseEvents');_eb.initMouseEvent('contextmenu',true,true,$c,0,screenX,screenY,clientX,clientY,
false,false,false,false,2,null
);}
if(_eb&&typeof target.dispatchEvent==='function'){target.dispatchEvent(_eb);_ea=true;}
}catch(_){}finally{lp.dispatchingSynthetic=false;}
if(_ea){lp.triggerCount+=1;_aU(clientX,clientY);try{if(typeof navigator!=='undefined'&&typeof navigator.vibrate==='function')navigator.vibrate(15);}catch(_){}
$a();}
}
function _bG(){var lp=st.longPress;if(lp.installed||typeof window==='undefined'||typeof window.addEventListener!=='function')return;lp.installed=true;
window.addEventListener('pointerdown',function(e){if(!st.config.longPressContextMenu)return;if(e.isPrimary===false){$e();return;}
lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;$e();if(e.pointerType==='mouse')return;
if(typeof e.button==='number'&&e.button!==0)return;var target=_cq(e.target);if(!target)return;lp.pointerId=_aw(e);lp.pointerType=e.pointerType||'touch';
lp.rawTarget=(e.target&&e.target.nodeType===3)?e.target.parentNode:e.target;lp.target=target;lp.startX=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:0;
lp.startY=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:0;lp.lastX=lp.startX;lp.lastY=lp.startY;
lp.screenX=(typeof e.screenX==='number'&&Number.isFinite(e.screenX))?e.screenX:lp.startX;lp.screenY=(typeof e.screenY==='number'&&Number.isFinite(e.screenY))?e.screenY:lp.startY;
lp.timer=setTimeout(_bg,_eY);},true);window.addEventListener('pointermove',function(e){if(!lp.timer||_aw(e)!==lp.pointerId)return;
var cx=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:lp.lastX;var cy=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:lp.lastY;lp.lastX=cx;
lp.lastY=cy;if(typeof e.screenX==='number'&&Number.isFinite(e.screenX))lp.screenX=e.screenX;if(typeof e.screenY==='number'&&Number.isFinite(e.screenY))lp.screenY=e.screenY;
if(Math.hypot(cx-lp.startX,cy-lp.startY)>_c6)$e();},true);window.addEventListener('pointerup',function(e){if(lp.pointerId===null||_aw(e)!==lp.pointerId)return;if(lp.triggered){
if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$e();},true);window.addEventListener('pointercancel',function(e){if(lp.ignoringSyntheticCancel)return;if(lp.pointerId===null||_aw(e)!==lp.pointerId)return;if(lp.triggered){
lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$e();},true);window.addEventListener('touchstart',function(e){if(!st.config.longPressContextMenu)return;if(e.touches&&e.touches.length>1)$e();else if(!lp.triggered){
lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
},{capture:true,passive:true});window.addEventListener('touchend',function(e){if(!st.config.longPressContextMenu)return;if(lp.triggered||Date.now()<lp.suppressTouchEndUntil){
if(e.cancelable!==false&&typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=0;}
},{capture:true,passive:false});window.addEventListener('scroll',function(){if(lp.timer)$e();},{capture:true,passive:true});window.addEventListener('contextmenu',function(e){
if(!lp.dispatchingSynthetic&&(lp.triggered||Date.now()<lp.suppressNativeCtxUntil)){if(typeof e.preventDefault==='function')e.preventDefault();
if(typeof e.stopPropagation==='function')e.stopPropagation();if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();}
},true);['click','mousedown','mouseup'].forEach(function(_g_){window.addEventListener(_g_,function(e){if(Date.now()<lp.suppressClickUntil&&!_fb(e.target)){
if(typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();
if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();if(_g_==='click')lp.suppressClickUntil=0;}
},true);});}
function _E(){var lp=st.longPress;_be();if(!st.config.longPressContextMenu){$e();lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
$a();}
var _e0=2500;var _bQ=2000;var _de=35;function $S(v){if(typeof v==='number')return Number.isFinite(v)?v:0;if(typeof v==='string'){var _F=v.trim();if(!_F)return 0;
if(/^\d+$/.test(_F)){var num=Number(_F);return Number.isFinite(num)?num:0;}
var $h=Date.parse(_F);return Number.isFinite($h)?$h:0;}
return 0;}
function _df(raw){if(!raw||typeof raw!=='object')return'';if(raw.latestRun&&typeof raw.latestRun==='object'){return String(raw.latestRun.runId||raw.latestRun.id||'');}
return String(raw.latestRunId||raw.runId||'');}
function _eu(raw,pendingCount){var completedAtMs=0,runStatus='';
function res(b,r,k,ls){return{bucket:b,reason:r||'',attentionKey:k||'',completedAtMs:completedAtMs,latestRunStatus:ls!==undefined?ls:runStatus};}
if(!raw||typeof raw!=='object')return res('idle');var rt=(raw.runtime&&typeof raw.runtime==='object')?raw.runtime:null;var rts=String((rt&&rt.status)||'').toLowerCase();
var _iu=String((rt&&rt.lastErrorClass)||'').toLowerCase();var lt=(raw.latestRun&&typeof raw.latestRun==='object')?raw.latestRun:null;
runStatus=String((lt&&(lt.status||lt.state||lt.phase))||raw.runStatus||raw.status||raw.phase||'').toLowerCase();var runId=_df(raw);
completedAtMs=Math.max($S(lt&&lt.completedAt),$S(raw.completedAt));var _cs=$S(raw.lastVisitedAt);
var _iv=Boolean(completedAtMs>0&&runStatus!=='interrupted'&&runStatus!=='cancelled'&&_cs>0&&completedAtMs>_cs);
var _hf=runStatus==='failed'&&(_cs<=0||completedAtMs<=0||completedAtMs>_cs);var _iw=String(raw.attentionReason||raw.blockedReason||raw.error||'').toLowerCase();
var _ct=Number(pendingCount||raw.pendingRequestCount||raw.pendingApprovalCount||0);if(Array.isArray(raw.pendingRequests))_ct=Math.max(_ct,raw.pendingRequests.length);
if(Array.isArray(raw.pendingApprovals))_ct=Math.max(_ct,raw.pendingApprovals.length);var sub=String(raw.pendingSubagentRequest||'').toLowerCase();
if(raw.hasPendingApprovals===true||sub==='approval'||raw.needsApproval===true||runStatus==='approval'||runStatus==='needs_approval'||_ct>0)return res('attention','approval','approval:'+(runId||_ct||'1'));
if(raw.hasPendingUserInput===true||sub==='user_input'||raw.needsInput===true||runStatus==='input'||runStatus==='needs_input'||(!rt&&!lt&&String(raw.status||'').toLowerCase()==='waiting'))return res('attention','input','input:'+(runId||'1'));
if(Number(raw.pendingGuestMessageCount||0)>0||runStatus==='request')return res('attention','request','request:'+Number(raw.pendingGuestMessageCount||1));
if((rts==='failed'&&_iu==='usage_limit')||runStatus==='limited')return res('attention','limited','limited:'+(runId||'1'));
if(rts==='failed'||raw.hasError===true||_iw==='failed'||(/^(?:failed|error|errored)$/.test(runStatus)&&(_hf||!rt)))return res('attention','failed','failed:'+(runId||completedAtMs||'1'));
if(/^(?:preparing|queued|starting|running|waiting)$/.test(rts)||/^(?:preparing|queued|starting|running|working|waiting_for_children)$/.test(runStatus)||raw.isRunning===true||raw.running===true||raw.remoteWorking===true)
return res('running',(rts==='running'&&raw.blockedOnThreadWait===true)?'waiting':(rts||runStatus||'running'));
if(!raw.hasPendingUserInput&&raw.interactionMode==='plan'&&raw.hasActionableProposedPlan===true)return res('attention','plan','plan:'+(runId||'1'));
if((runStatus==='completed'&&_iv)||(!rt&&!lt&&completedAtMs===0&&_cs===0&&/^(?:completed|done|succeeded)$/.test(runStatus))||raw.unread===true||raw.hasUnread===true||Number(raw.unreadCount||0)>0)return res('completed','completed','',runStatus||'completed');
return res('idle');}
function _cu(envId,threadId){if(envId&&threadId)return'/'+encodeURIComponent(envId)+'/'+encodeURIComponent(threadId);if(threadId)return'/'+encodeURIComponent(threadId);return'';}
function _0(val){if(!val)return[];if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;if(!val)return[];if(Array.isArray(val))return val;
if(typeof Symbol!=='undefined'&&Symbol.iterator&&typeof val[Symbol.iterator]==='function'){var _ev=[];try{for(var entry of val){
if(Array.isArray(entry)&&entry.length===2&&entry[1]&&typeof entry[1]==='object')_ev.push(entry[1]);else _ev.push(entry);}
return _ev;}catch(_){}
}
if(val instanceof Map||(typeof val.forEach==='function'&&typeof val.size==='number')){var arr=[];val.forEach(function(item){arr.push(item);});return arr;}
if(typeof val==='object')return Object.keys(val).map(function(k){return val[k];});return[];}
function _cv(val){var set=Object.create(null);if(!val)return set;if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;try{
if(val&&typeof val.forEach==='function')val.forEach(function(k){set[String(k)]=true;});else if(Array.isArray(val)){for(var i=0;i<val.length;i++)set[String(val[i])]=true;}
}catch(_){}
return set;}
function _G(item){if(!item||typeof item!=='object'||typeof item.id!=='string')return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item||'cwd'in item)return true;if((typeof item.title==='string'||typeof item.name==='string')&&
!('projectId'in item)&&!('latestRun'in item)&&!('runtime'in item)&&!('archivedAt'in item)&&!('threadId'in item)&&!('status'in item)&&!('isRunning'in item)
)return true;return false;}
function _cN(item){if(!item||typeof item!=='object')return false;if(_G(item))return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item)return false;var _ip=typeof item.id==='string'||typeof item.threadId==='string';
if(!_ip)return false;return('projectId'in item||'latestRun'in item||'runtime'in item||'hasPendingApprovals'in item||'hasPendingUserInput'in item||'archivedAt'in item||
'lastVisitedAt'in item||'pendingGuestMessageCount'in item||'status'in item||'phase'in item||'isRunning'in item||'unread'in item||'hasUnread'in item||'unreadCount'in item
);}
function _Q(registry,atom,result){try{var val=registry.get(atom);var entries=_0(val);if(entries.length===0)return;var _gn=entries[0];if(!result.projectsAtom&&_G(_gn)){
result.projectsAtom=atom;return;}
if(!result.threadsAtom&&_cN(_gn)){result.threadsAtom=atom;if(!result.source)result.source='duck-node';return;}
if(!result.pendingAtom&&val instanceof Map&&entries.length>0&&Array.isArray(_gn)){result.pendingAtom=atom;}
}catch(_){}
}
function _cO($H,result){if(!$H||typeof $H!=='object')return;if('visibleThreadShellsAtom'in $H&&_b($H.visibleThreadShellsAtom)){result.threadsAtom=$H.visibleThreadShellsAtom;
result.source='entities-visible';}else if('threadShellsAtom'in $H&&_b($H.threadShellsAtom)&&result.source!=='entities-visible'){result.threadsAtom=$H.threadShellsAtom;
result.source='entities-all';}
if('projectsAtom'in $H&&_b($H.projectsAtom))result.projectsAtom=$H.projectsAtom;
if('hiddenThreadKeysAtom'in $H&&_b($H.hiddenThreadKeysAtom))result.hiddenKeysAtom=$H.hiddenThreadKeysAtom;
if('delegatedUnderParentAtom'in $H&&_b($H.delegatedUnderParentAtom))result.delegatedAtom=$H.delegatedUnderParentAtom;}
async function _dg(registry,$7){var $D={threadsAtom:null,projectsAtom:null,hiddenKeysAtom:null,delegatedAtom:null,pendingAtom:null,source:''};
if(registry&&registry.nodes instanceof Map){registry.nodes.forEach(function(_,_N){if(!_b(_N))return;var lbl=Array.isArray(_N.label)?String(_N.label[0]||''):'';
if(lbl==='environment-visible-thread-shell-list'||lbl==='visibleThreadShells'){$D.threadsAtom=_N;$D.source='entities-visible';
}else if((lbl==='environment-thread-shell-list'||lbl==='threadShells')&&$D.source!=='entities-visible'){$D.threadsAtom=_N;$D.source='entities-all';
}else if(lbl==='environment-hidden-thread-keys'){$D.hiddenKeysAtom=_N;}else if(lbl==='environment-delegated-under-parent'){$D.delegatedAtom=_N;
}else if(lbl==='projects'&&!$D.projectsAtom){$D.projectsAtom=_N;}
});}
if($D.threadsAtom&&$D.projectsAtom&&$D.source==='entities-visible')return $D;var _go=/\/assets\/(?:entities|runtime)-[^/?#]+\.js(?:[?#]|$)/i;for(var i=0;i<$7.length;i++){
var url=$7[i];if(!_go.test(url))continue;try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++)_cO(mod[keys[k]],$D);
if(!$D.threadsAtom||!$D.projectsAtom){for(var j=0;j<keys.length;j++){var _dT=mod[keys[j]];if(_b(_dT))_Q(registry,_dT,$D);else if(_dT&&typeof _dT==='object'){
var _a1=Object.keys(_dT);for(var s=0;s<_a1.length;s++){if(_b(_dT[_a1[s]]))_Q(registry,_dT[_a1[s]],$D);}
}
}
}
}catch(_){}
}
if($D.threadsAtom&&$D.projectsAtom)return $D;if(registry&&registry.nodes instanceof Map){registry.nodes.forEach(function(_,_N){if(_b(_N))_Q(registry,_N,$D);});}
return $D;}
function _cd(){var items=[];try{var _dx=doc.querySelectorAll('a[href]');var _7=Object.create(null);for(var i=0;i<_dx.length;i++){var a=_dx[i];var href=a.getAttribute('href')||'';
var m=href.match(/^\/([^/?#]+)\/([^/?#]+)(?:[?#]|$)/);if(!m)continue;var envId=decodeURIComponent(m[1]);var threadId=decodeURIComponent(m[2]);
if(envId==='assets'||envId==='settings'||envId==='api')continue;var key=envId+':'+threadId;if(_7[key])continue;_7[key]=true;
var title=(a.textContent||'').replace(/\s+/g,' ').trim();if(!title)continue;var cls=(a.className||'')+' '+(a.innerHTML||'');var bucket='idle';var reason='';
if(/animate-spin|spinner|running|text-sky-|bg-sky-/i.test(cls)){bucket='running';reason='running';}
else if(/failed|destructive|error|red-|amber-|approval|waiting/i.test(cls)){bucket='attention';reason=/failed|error|red-/i.test(cls)?'failed':'input';}
items.push({id:threadId,environmentId:envId,title:title.slice(0,80),projectName:'',bucket:bucket,reason:reason,attentionKey:bucket==='attention'?(reason+':dom'):'',
completedAtMs:0,latestRunStatus:'',routePath:'/'+m[1]+'/'+m[2],updatedAt:Date.now()-i*1000,runId:''
});}
}catch(_){}
return items;}
function _H(_W,_aj,$5,_e4,_d4){var _aJ=Object.create(null);for(var p=0;p<_aj.length;p++){var _I=_aj[p];if(_I&&typeof _I.id==='string'){var _dh=String(_I.title||_I.name||'').trim();
if(_dh){_aJ[_I.id]=_dh;if(_I.environmentId)_aJ[String(_I.environmentId)+':'+_I.id]=_dh;}
}
}
var _di=_cv(_e4);var _bR=_cv(_d4);var _bs=Object.create(null);if($5 instanceof Map){$5.forEach(function(val,key){var count=Array.isArray(val)?val.length:Number(val||0);
if(key&&count>0)_bs[String(key)]=count;});}else if($5&&typeof $5==='object'){Object.keys($5).forEach(function(key){
var count=Array.isArray($5[key])?$5[key].length:Number($5[key]||0);if(count>0)_bs[String(key)]=count;});}
var _ec=Date.now();var _t=[];for(var i=0;i<_W.length;i++){var t=_W[i];if(!t||typeof t!=='object'||_G(t))continue;if(t.archived===true||t.deleted===true)continue;
if(t.archivedAt!==null&&t.archivedAt!==undefined&&t.archivedAt!=='')continue;if(t.deletedAt!==null&&t.deletedAt!==undefined&&t.deletedAt!=='')continue;
if(t.settledOverride==='settled'||t.settled===true)continue;if(t.snoozedUntil&&$S(t.snoozedUntil)>_ec)continue;var id=String(t.id||t.threadId||'');if(!id)continue;
var envId=String(t.environmentId||t.envId||'');if(_di[envId+'\u0000'+id]||_di[envId+':'+id]||_di[id])continue;if(_bR[envId+'\u0000'+id]||_bR[envId+':'+id]||_bR[id])continue;
var _ed=String(t.projectId||'');var title=String(t.title||t.name||'未命名会话').trim();var cls=_eu(t,_bs[id]||0);var updatedAt=Math.max(
$S(t.updatedAt),$S(t.lastActivityAt),$S(t.latestUserMessageAt),$S(t.latestRun&&(t.latestRun.completedAt||t.latestRun.startedAt||t.latestRun.requestedAt)),
$S(t.runtime&&t.runtime.updatedAt),$S(t.createdAt),0
);var _hg=String(t.projectName||(_ed&&envId&&_aJ[envId+':'+_ed])||(_ed&&_aJ[_ed])||''
);_t.push({id:id,environmentId:envId,title:title.slice(0,96),projectName:_hg.slice(0,48),bucket:cls.bucket,reason:cls.reason,attentionKey:cls.attentionKey,
completedAtMs:cls.completedAtMs,latestRunStatus:cls.latestRunStatus,routePath:_cu(envId,id),updatedAt:updatedAt,runId:_df(t)
});}
var _ee={attention:0,running:1,completed:2,idle:3};_t.sort(function(a,b){var wa=_ee[a.bucket]!==undefined?_ee[a.bucket]:4;var wb=_ee[b.bucket]!==undefined?_ee[b.bucket]:4;
if(wa!==wb)return wa-wb;return(b.updatedAt||0)-(a.updatedAt||0);});var attentionCount=0;var runningCount=0;var completedCount=0;for(var n=0;n<_t.length;n++){
if(_t[n].bucket==='attention')attentionCount+=1;else if(_t[n].bucket==='running')runningCount+=1;else if(_t[n].bucket==='completed')completedCount+=1;}
return{attentionCount:attentionCount,runningCount:runningCount,completedCount:completedCount,totalCount:_t.length,threads:_t.slice(0,40)
};}
function _ew(kind){if(!st.config.radarSound)return;try{var Ctx=$c.AudioContext||$c.webkitAudioContext||(typeof AudioContext!=='undefined'?AudioContext:null);if(!Ctx)return;
var ctx=new Ctx();var now=ctx.currentTime;var _hy=(kind==='failed')?[520,420]:(kind==='attention'?[660,880]:[587,784]);for(var i=0;i<_hy.length;i++){var osc=ctx.createOscillator();
var gain=ctx.createGain();osc.type='sine';osc.frequency.value=_hy[i];var t0=now+i*0.11;gain.gain.setValueAtTime(0.0001,t0);gain.gain.exponentialRampToValueAtTime(0.08,t0+0.02);
gain.gain.exponentialRampToValueAtTime(0.0001,t0+0.14);osc.connect(gain);gain.connect(ctx.destination);osc.start(t0);osc.stop(t0+0.16);}
setTimeout(function(){try{ctx.close();}catch(_){}},600);}catch(_){}
}
function _bS(){if(st.toast.timer){clearTimeout(st.toast.timer);st.toast.timer=null;}
if(st.toast.el&&st.toast.el.parentNode){st.toast.el.parentNode.removeChild(st.toast.el);}
st.toast.el=null;}
function _cw(_cm){if(!document||!doc.body||typeof doc.createElement!=='function')return;$4();_bS();var box=mk('div','t3f-toast');box.setAttribute('data-t3-focus-ui','true');
_h(box,$2());if(_cm.onClick)box.style.cursor='pointer';var dot=mk('span','t3f-dot','',box);dot.style.background=_cm.dotColor||'#3B82F6';var _fY=mk('div','t3f-col','',box);
mk('div','t3f-tt',_cm.title||'',_fY);if(_cm.sub)mk('div','t3f-st',_cm.sub,_fY);if(_cm.actionLabel)mk('span','t3f-tact',_cm.actionLabel,box);if(_cm.onClick){
box.addEventListener('click',function(){var fn=_cm.onClick;_bS();fn();});}
doc.body.appendChild(box);st.toast.el=box;st.toast.timer=setTimeout(_bS,_cm.durationMs||4800);}
function _bt(text,_hu){var dot=_hu==='error'?'#EF4444':(_hu==='amber'?'#F59E0B':(_hu==='green'?'#22C55E':'#3B82F6'));_cw({title:text,dotColor:dot,durationMs:2400});}
function _b5(kind,reason){if(reason==='approval')return'待审批';if(reason==='input')return'待输入';if(reason==='plan')return'方案待确认';if(reason==='request')return'有新消息';
if(reason==='limited')return'额度受限';if(kind==='failed'||reason==='failed')return'执行出错';if(kind==='completed')return'已完成';if(reason==='waiting')return'等待中';return'运行中';}
function _bz(name){var s=String(name||'').trim();if(!s)return false;if(/^(no\s*project|无项目)$/i.test(s))return false;return true;}
function _ah(item,kind){st.radar.alertCount+=1;var _eL=_b5(kind,item&&item.reason);var dotColor=(kind==='failed')?'#EF4444':(kind==='completed'?'#22C55E':'#F59E0B');
var _cx=item&&_bz(item.projectName);var _gp=_cx
?('['+_eL+'] '+String(item.projectName).trim())
:('['+_eL+'] '+((item&&item.title)||'会话状态更新'));var _hh=_cx
?(((item&&item.title)?(item.title+' · '):'')+'点击立即切换')
:'点击立即切换至此会话';_ew(kind);_cw({dotColor:dotColor,title:_gp,sub:_hh,actionLabel:'切换',durationMs:4800,onClick:function(){if(item&&item.id)_ai(item.environmentId||'',item.id);}
});}
function _ai(environmentId,threadId){var env=String(environmentId||'').trim();var tid=String(threadId||'').trim();if(!tid)return false;try{
var _hi=doc.querySelectorAll('[data-sidebar-row]');for(var r=0;r<_hi.length;r++){var _gK=_hi[r].getAttribute('data-sidebar-row')||'';if(_gK===tid||_gK.indexOf(tid)!==-1){
_hi[r].click();return true;}
}
var _dx=doc.querySelectorAll('a[href]');for(var i=0;i<_dx.length;i++){var href=_dx[i].getAttribute('href')||'';
if(href.indexOf('/'+tid)!==-1&&(!env||href.indexOf('/'+env+'/')!==-1)){_dx[i].click();return true;}
}
}catch(_){}
var path=_cu(env,tid);try{if(typeof history!=='undefined'&&typeof history.pushState==='function'){history.pushState({},'',path);
if(typeof PopStateEvent==='function')window.dispatchEvent(new PopStateEvent('popstate',{state:{}}));else window.dispatchEvent(new Event('popstate'));setTimeout(function(){
if(location.pathname.indexOf(tid)===-1)location.assign(location.origin+path);},250);return true;}
}catch(_){}
try{location.assign(location.origin+path);}catch(_){}
return true;}
function _ce(threads){if(!threads||threads.length===0)return;var r=st.radar;var now=Date.now();var _ef=Object.create(null);var _b6=!r.seeded;if(_b6){r.seeded=true;r.seededAt=now;}
var _fQ=_b6||(now-r.seededAt)<_bQ;var _ix=(typeof document==='undefined')?true:(doc.visibilityState!=='hidden');for(var i=0;i<threads.length;i++){var item=threads[i];
var key=(item.environmentId||'')+'::'+item.id;_ef[key]={bucket:item.bucket,reason:item.reason,runId:item.runId||'',
completedAtMs:item.completedAtMs||0,attentionKey:item.attentionKey||''
};if(_fQ)continue;var _fc=r.prevStates[key];var _b7=Boolean(_fc&&(
(_fc.bucket==='running'&&(item.bucket==='completed'||(item.bucket==='idle'&&item.latestRunStatus==='completed')))||
(item.completedAtMs>0&&item.completedAtMs>(_fc.completedAtMs||0)&&item.latestRunStatus==='completed')
));if(_b7&&st.config.imagePreload){preloadThreadImages(item.environmentId||'',item.id,String(item.completedAtMs||item.runId||now),true);}
if(!st.config.radarAlerts)continue;var _hO=Boolean(_ix&&typeof location==='object'&&location.pathname&&location.pathname.indexOf('/'+item.id)!==-1);if(_hO)continue;if(!_fc){
if(item.attentionKey)_ah(item,item.reason==='failed'?'failed':'attention');continue;}
if(_b7){_ah(item,'completed');}else if(item.attentionKey&&_fc.attentionKey!==item.attentionKey){_ah(item,item.reason==='failed'?'failed':'attention');}
}
r.prevStates=_ef;}
function $B(){var r=st.radar;if(!st.config.threadRadar)return;var $O=null;if(st.sharedRegistry&&r.threadsAtom){try{var _W=_0(st.sharedRegistry.get(r.threadsAtom));
var _aj=r.projectsAtom?_0(st.sharedRegistry.get(r.projectsAtom)):[];var _gL=r.hiddenKeysAtom?st.sharedRegistry.get(r.hiddenKeysAtom):null;
var _fd=r.delegatedAtom?st.sharedRegistry.get(r.delegatedAtom):null;var $5=r.pendingAtom?st.sharedRegistry.get(r.pendingAtom):null;
if(_W.length>0||r.source==='entities-visible'||r.source==='entities-all'){$O=_H(_W,_aj,$5,_gL,_fd);}
}catch(_){}
}
if(!$O){$O=_H(_cd(),[],null,null);}
r.attentionCount=$O.attentionCount;r.runningCount=$O.runningCount;r.completedCount=$O.completedCount;r.totalCount=$O.totalCount;r.threads=$O.threads;_ce($O.threads);$i();var _fZ=[
$O.attentionCount,$O.runningCount,$O.completedCount,$O.totalCount,$O.threads.slice(0,8).map(function(x){return x.id+':'+x.bucket+':'+x.reason;}).join('|')
].join('#');if(_fZ!==r.lastSnapshotKey){r.lastSnapshotKey=_fZ;$a();}else{_1();}
}
function _d(){var r=st.radar;if(r.debounceTimer)return;r.debounceTimer=setTimeout(function(){r.debounceTimer=null;$B();},220);}
async function _a2(){var r=st.radar;if(!st.config.threadRadar||r.attaching)return;if(r.attached&&r.source==='entities-visible')return;r.attaching=true;try{var _u=$z();
var registry=await _C(_u);if(!st.config.threadRadar)return;if(registry){var _R=await _dg(registry,_u);if(_R.threadsAtom&&(!r.attached||_R.threadsAtom!==r.threadsAtom)){
for(var u=0;u<r.unsubs.length;u++){try{r.unsubs[u]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=_R.threadsAtom;r.projectsAtom=_R.projectsAtom;r.hiddenKeysAtom=_R.hiddenKeysAtom;r.delegatedAtom=_R.delegatedAtom;r.pendingAtom=_R.pendingAtom;
r.source=_R.source;r.attached=true;r.attempts=0;try{r.unsubs.push(registry.subscribe(_R.threadsAtom,_d));}catch(_){}
if(_R.projectsAtom){try{r.unsubs.push(registry.subscribe(_R.projectsAtom,_d));}catch(_){}
}
if(_R.delegatedAtom){try{r.unsubs.push(registry.subscribe(_R.delegatedAtom,_d));}catch(_){}
}
if(_R.pendingAtom){try{r.unsubs.push(registry.subscribe(_R.pendingAtom,_d));}catch(_){}
}
$B();return;}
}
}catch(_){}finally{r.attaching=false;}
r.attempts+=1;$B();if(st.config.threadRadar&&r.attempts<_de&&(!r.attached||r.source!=='entities-visible')){if(r.retryTimer)clearTimeout(r.retryTimer);
r.retryTimer=setTimeout(_a2,1500);}
}
function _am(){var r=st.radar;if(st.config.threadRadar){if(!r.pollTimer){r.pollTimer=setInterval(function(){if(st.config.threadRadar)$B();},_e0);}
if(!r.attached||r.source!=='entities-visible'){r.attempts=0;_a2();}else{$B();}
}else{if(r.pollTimer){clearInterval(r.pollTimer);r.pollTimer=null;}
if(r.retryTimer){clearTimeout(r.retryTimer);r.retryTimer=null;}
if(r.debounceTimer){clearTimeout(r.debounceTimer);r.debounceTimer=null;}
for(var i=0;i<r.unsubs.length;i++){try{r.unsubs[i]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=null;r.projectsAtom=null;r.hiddenKeysAtom=null;r.delegatedAtom=null;r.pendingAtom=null;r.attached=false;r.attentionCount=0;r.runningCount=0;
r.completedCount=0;r.totalCount=0;r.threads=[];$i();$a();}
}
function _bh(){var _eM=['[data-testid="composer-editor"]','[data-workspace-area="composer"] [contenteditable="true"]',
'[data-chat-composer-overlay="true"] [contenteditable="true"]','[data-workspace-area="composer"] textarea','[data-chat-composer-overlay="true"] textarea',
'main .ProseMirror[contenteditable="true"]','main [contenteditable="true"][role="textbox"]','main textarea','[contenteditable="true"][role="textbox"]'
];for(var i=0;i<_eM.length;i++){try{var $L=doc.querySelectorAll(_eM[i]);for(var j=0;j<$L.length;j++){var el=$L[j];if(!el||(el.closest&&el.closest('[data-t3-focus-ui]')))continue;
var $t=typeof el.getBoundingClientRect==='function'?el.getBoundingClientRect():null;if(!$t||$t.height===0||($t.width>0&&$t.height>0))return el;}
}catch(_){}
}
var active=doc.activeElement;if(active&&(active.tagName==='TEXTAREA'||active.isContentEditable)&&(!active.closest||!active.closest('[data-t3-focus-ui]'))){return active;}
return null;}
function _c5(el,text){try{el.focus();}catch(_){}
var value=typeof el.value==='string'?el.value:'';var start=typeof el.selectionStart==='number'?el.selectionStart:value.length;
var end=typeof el.selectionEnd==='number'?el.selectionEnd:value.length;var next=value.slice(0,start)+text+value.slice(end);try{
var _hz=el.tagName==='INPUT'?window.HTMLInputElement.prototype:window.HTMLTextAreaElement.prototype;var _fe=_hz?Object.getOwnPropertyDescriptor(_hz,'value'):null;
if(_fe&&typeof _fe.set==='function')_fe.set.call(el,next);else el.value=next;}catch(_){el.value=next;}
try{el.setSelectionRange(start+text.length,start+text.length);}catch(_){}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){try{el.dispatchEvent(new Event('input',{bubbles:true}));}catch(_){}
}
try{el.dispatchEvent(new Event('change',{bubbles:true}));}catch(_){}
return true;}
function _bH(el,text){try{el.focus({preventScroll:true});}catch(_){try{el.focus();}catch(_){}}
var sel=typeof window.getSelection==='function'?window.getSelection():null;if(sel&&typeof doc.createRange==='function'){try{
var _h0=sel.rangeCount>0&&typeof el.contains==='function'&&el.contains(sel.getRangeAt(0).commonAncestorContainer);if(!_h0){var r=doc.createRange();r.selectNodeContents(el);
r.collapse(false);sel.removeAllRanges();sel.addRange(r);}
}catch(_){}
}
var _cP=false;try{if(typeof doc.execCommand==='function')_cP=Boolean(doc.execCommand('insertText',false,text));}catch(_){}
if(!_cP&&typeof DataTransfer==='function'&&typeof ClipboardEvent==='function'){try{var dt=new DataTransfer();dt.setData('text/plain',text);
el.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:dt}));_cP=true;}catch(_){}
}
if(!_cP){try{if(typeof doc.createTextNode==='function'){var _dy=sel&&sel.rangeCount>0?sel.getRangeAt(0):null;var tn=doc.createTextNode(text);if(_dy){_dy.deleteContents();
_dy.insertNode(tn);_dy.setStartAfter(tn);_dy.collapse(true);sel.removeAllRanges();sel.addRange(_dy);}else{el.appendChild(tn);}
}else{el.textContent=(el.textContent||'')+text;}
}catch(_){el.textContent=(el.textContent||'')+text;}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){}
}
return true;}
function _bi(_eG){var text=typeof _eG==='string'?_eG:String(_eG||'');if(!text)return false;var el=_bh();if(!el){_bt('未找到当前输入框','amber');return false;}
if(el.tagName==='TEXTAREA'||el.tagName==='INPUT')return _c5(el,text);return _bH(el,text);}
function _p(){var bar=st.phrases.barEl;if(!bar)return;if(!st.config.quickPhrasesEnabled){bar.style.display='none';return;}
var _ff=_bh();if(!_ff){bar.style.display='none';return;}
var _dj=null;try{_dj=doc.querySelector('[data-chat-composer-overlay="true"], [data-workspace-area="composer"]')||_ff;}catch(_){_dj=_ff;}
var $t=(_dj&&typeof _dj.getBoundingClientRect==='function')?_dj.getBoundingClientRect():null;var vw=window.innerWidth||1024;var vh=window.innerHeight||768;
var _bj=st.config.quickPhrasesCollapsed;if($t&&$t.height>0&&$t.width>0){var _hj=Math.max(8,Math.round(vh-$t.top+6));var _gM=Math.max(10,Math.round($t.left+8));
var _iy=Math.max(180,Math.min(vw-_gM-62,Math.round($t.width-16)));bar.style.left=_gM+'px';bar.style.bottom=_hj+'px';bar.style.maxWidth=_bj?'none':(_iy+'px');}else{
bar.style.left='16px';bar.style.bottom='84px';bar.style.maxWidth=_bj?'none':'calc(100vw - 84px)';}
bar.style.display='flex';}
function $I(){if(!st.config.quickPhrasesEnabled||st.phrases.posTimer)return;st.phrases.posTimer=setTimeout(function(){st.phrases.posTimer=null;_p();},80);}
function _J(){var qp=st.phrases;if(!document||!doc.body)return;if(!st.config.quickPhrasesEnabled){if(qp.barEl&&qp.barEl.parentNode)qp.barEl.parentNode.removeChild(qp.barEl);
qp.barEl=null;return;}
$4();var bar=qp.barEl;if(!bar){bar=mk('div','t3f-qp');bar.id='t3-ipad-quick-phrases';bar.setAttribute('data-t3-focus-ui','true');doc.body.appendChild(bar);qp.barEl=bar;}
_h(bar,$2());var _bj=st.config.quickPhrasesCollapsed;bar.innerHTML='';var _dk=mk('button','t3f-qptog',_bj?'短语 ›':'短语 ‹',bar);_dk.type='button';
_dk.addEventListener('pointerdown',function(e){if(e&&e.preventDefault)e.preventDefault();});_dk.addEventListener('click',function(){
st.config.quickPhrasesCollapsed=!st.config.quickPhrasesCollapsed;$3(st.config);_J();$a();});if(!_bj){var $L=st.config.quickPhrases||[];for(var i=0;i<$L.length;i++){(function(_g$){
var _ex=mk('button','t3f-qpchip',_g$,bar);_ex.type='button';_ex.addEventListener('pointerdown',function(e){if(e&&e.preventDefault)e.preventDefault();});
_ex.addEventListener('click',function(){_bi(_g$);});})($L[i]);}
}
_p();}
function $s(){var qp=st.phrases;if(st.config.quickPhrasesEnabled){if(!qp.installedListeners&&typeof window!=='undefined'&&typeof window.addEventListener==='function'){
qp.installedListeners=true;window.addEventListener('resize',$I,{passive:true});
if(typeof window.visualViewport!=='undefined'&&window.visualViewport&&typeof window.visualViewport.addEventListener==='function'){
window.visualViewport.addEventListener('resize',$I);window.visualViewport.addEventListener('scroll',$I);}
}
if(!qp.observer&&typeof MutationObserver!=='undefined'&&doc.body){qp.observer=new MutationObserver($I);qp.observer.observe(doc.body,{childList:true,subtree:true});}
_J();}else{if(qp.observer){try{qp.observer.disconnect();}catch(_){}
qp.observer=null;}
if(qp.posTimer){clearTimeout(qp.posTimer);qp.posTimer=null;}
_J();}
}
function _aK(target){if(!target||target.nodeType!==1)return null;if(typeof target.closest==='function'){
if(target.closest('[data-t3-focus-ui]')||target.closest('[data-slot="sidebar"]')||target.closest('pre[data-t3-fold]')||target.closest('nav')||target.closest('header')){return null;
}
}
var img=(target.tagName&&target.tagName.toUpperCase()==='IMG')?target:(target.closest?target.closest('img'):null);if(!img&&target.closest){
var btn=target.closest('button, a, [role="button"]');if(btn&&typeof btn.querySelectorAll==='function'){var _eN=btn.querySelectorAll('img');if(_eN.length===1)img=_eN[0];}
}
if(!img)return null;if(img.closest&&(img.closest('[data-t3-focus-ui]')||img.closest('[data-slot="sidebar"]')||img.closest('nav')||img.closest('header'))){return null;}
var $t=typeof img.getBoundingClientRect==='function'?img.getBoundingClientRect():null;var w=$t?$t.width:0;var h=$t?$t.height:0;var nw=img.naturalWidth||0;
var nh=img.naturalHeight||0;if(w<44&&h<44&&nw<80&&nh<80)return null;return img;}
function _e(_fI){if(!_fI)return'';return st.imgPreload.blobUrls.get(_fI)||_fI;}
function _cf(){var out=[];var _7=Object.create(null);try{var _bO=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img');
if(!_bO||_bO.length===0)_bO=doc.querySelectorAll('img');for(var i=0;i<_bO.length;i++){var im=_aK(_bO[i]);if(!im)continue;var raw=im.currentSrc||im.src||'';
if(!raw||_7[raw])continue;_7[raw]=true;out.push({src:_e(raw),origSrc:raw,alt:String(im.alt||'').trim()});}
}catch(_){}
return out;}
function $w(){var lb=st.lightbox;if(!lb.open)return;if(lb.imgEl){
lb.imgEl.style.transform='translate3d('+Math.round(lb.tx)+'px,'+Math.round(lb.ty)+'px,0) scale('+lb.scale.toFixed(3)+')';}
if(lb.infoEl){lb.infoEl.textContent=(lb.index+1)+' / '+lb.items.length+' · '+Math.round(lb.scale*100)+'%';}
}
function closeLightbox(){var lb=st.lightbox;lb.open=false;if(lb.backdropEl&&lb.backdropEl.parentNode)lb.backdropEl.parentNode.removeChild(lb.backdropEl);lb.backdropEl=null;
lb.imgEl=null;lb.infoEl=null;lb.prevBtn=null;lb.nextBtn=null;lb.items=[];lb.scale=1;lb.tx=0;lb.ty=0;}
function _aa(idx){var lb=st.lightbox;if(!st.config.imagePreload||!lb.items||lb.items.length<=1)return;for(var d=-1;d<=1;d+=2){var _iz=(idx+d+lb.items.length)%lb.items.length;
var item=lb.items[_iz];if(item&&item.origSrc)_5(item.origSrc);}
}
function _bT(_gz){var lb=st.lightbox;if(!lb.open||lb.items.length<=1)return;lb.index=(lb.index+_gz+lb.items.length)%lb.items.length;lb.scale=1;lb.tx=0;lb.ty=0;
var cur=lb.items[lb.index];if(lb.imgEl&&cur)lb.imgEl.src=_e(cur.origSrc||cur.src);_aa(lb.index);$w();}
function _bk(src,alt){if(!src||!document||!doc.body)return false;if(st.lightbox.open)closeLightbox();var items=_cf();var idx=-1;for(var i=0;i<items.length;i++){
if(items[i].origSrc===src||items[i].src===src){idx=i;break;}
}
if(idx===-1){items.unshift({src:_e(src),origSrc:src,alt:alt||''});idx=0;}
var lb=st.lightbox;lb.open=true;lb.items=items;lb.index=idx;lb.scale=1;lb.tx=0;lb.ty=0;$4();var $u=mk('div','t3f-lb');$u.setAttribute('data-t3-focus-ui','true');
var _gN=mk('div','t3f-lb-top','',$u);var _iA=mk('div','t3f-lb-info','',_gN);var _gO=mk('div','t3f-lb-acts','',_gN);function _dU(txt,fn){var b=mk('button','t3f-lb-btn',txt,_gO);
b.type='button';b.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();fn();});return b;}
_dU('重置',function(){lb.scale=1;lb.tx=0;lb.ty=0;$w();});_dU('原图',function(){var _ey=lb.items[lb.index];var _eO=(_ey&&(_ey.origSrc||_ey.src))||'';
if(_eO){try{window.open(_eO,'_blank','noopener');}catch(_){}}
});_dU('✕',closeLightbox);var _b8=mk('div','t3f-lb-stage','',$u);var imgEl=mk('img','t3f-lb-img','',_b8);imgEl.src=items[idx].src;imgEl.alt=items[idx].alt||'';_aa(idx);
if(items.length>1){var _hA=function(label,_hv,_gz){var nb=mk('button','t3f-lb-nav',label,_b8);nb.type='button';nb.style[_hv?'left':'right']='12px';
nb.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();_bT(_gz);});return nb;};lb.prevBtn=_hA('‹',true,-1);lb.nextBtn=_hA('›',false,1);}
var $j={mode:'',startDist:1,startScale:1,sx:0,sy:0,stx:0,sty:0,moved:false,lastTap:0};_b8.addEventListener('touchstart',function(e){if(!e.touches)return;$j.moved=false;
if(e.touches.length===2){$j.mode='pinch';$j.startDist=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
$j.startScale=lb.scale;}else if(e.touches.length===1){$j.mode=lb.scale>1.05?'pan':'swipe';$j.sx=e.touches[0].clientX;$j.sy=e.touches[0].clientY;$j.stx=lb.tx;$j.sty=lb.ty;}
},{passive:true});_b8.addEventListener('touchmove',function(e){if(!e.touches)return;if($j.mode==='pinch'&&e.touches.length===2){if(e.cancelable!==false)e.preventDefault();
var _gq=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
lb.scale=Math.min(5,Math.max(1,$j.startScale*(_gq/$j.startDist)));if(lb.scale<=1.02){lb.tx=0;lb.ty=0;}
$j.moved=true;$w();}else if(e.touches.length===1){var dx=e.touches[0].clientX-$j.sx;var dy=e.touches[0].clientY-$j.sy;if(Math.hypot(dx,dy)>8)$j.moved=true;if($j.mode==='pan'){
if(e.cancelable!==false)e.preventDefault();lb.tx=Math.max(-600,Math.min(600,$j.stx+dx));lb.ty=Math.max(-600,Math.min(600,$j.sty+dy));$w();}
}
},{passive:false});_b8.addEventListener('touchend',function(e){if($j.mode==='swipe'&&e.changedTouches&&e.changedTouches.length===1){var dx=e.changedTouches[0].clientX-$j.sx;
var dy=e.changedTouches[0].clientY-$j.sy;if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.4){closeLightbox();return;}
}
if(!$j.moved&&e.touches&&e.touches.length===0){var now=Date.now();if(now-$j.lastTap<280){$j.lastTap=0;if(lb.scale>1.2){lb.scale=1;lb.tx=0;lb.ty=0;}
else{lb.scale=2.5;}
$w();}else{$j.lastTap=now;}
}
$j.mode='';},{passive:true});_b8.addEventListener('click',function(e){if(e.target===_b8&&!$j.moved)closeLightbox();});$u.appendChild(_b8);doc.body.appendChild($u);lb.backdropEl=$u;
lb.imgEl=imgEl;lb.infoEl=_iA;$w();return true;}
function _bU(){if(st.lightbox.installed)return;st.lightbox.installed=true;_aW(doc,'click',function(e){if(!st.config.imageLightbox||st.lightbox.open||st.ui.drawerOpen)return;
if(Date.now()<st.longPress.suppressClickUntil)return;var img=_aK(e.target);if(!img)return;var src=img.currentSrc||img.src||'';if(!src)return;pd(e);
if(_cH(e.stopPropagation))e.stopPropagation();if(_cH(e.stopImmediatePropagation))e.stopImmediatePropagation();_bk(src,img.alt||'');},true);}
var _e1=['main pre[data-t3-fold="collapsed"] {','  position: relative !important;','  max-height: 240px !important;','  overflow: hidden !important;',
'  padding-bottom: 42px !important;','}','main pre[data-t3-fold="expanded"] {','  position: relative !important;','  padding-bottom: 42px !important;','}',
'main pre[data-t3-fold]::after {','  content: attr(data-t3-fold-label);','  position: absolute;','  left: 0;','  right: 0;','  bottom: 0;','  height: 38px;','  display: flex;',
'  align-items: center;','  justify-content: center;','  font-family: -apple-system, BlinkMacSystemFont, system-ui, sans-serif;','  font-size: 12px;','  font-weight: 600;',
'  cursor: pointer;','  color: #2563EB;','  background: linear-gradient(to bottom, rgba(248,250,252,0.25), rgba(241,245,249,0.96) 42%);',
'  border-top: 1px solid rgba(15,23,42,0.07);','}','html.dark main pre[data-t3-fold]::after {','  color: #93C5FD;',
'  background: linear-gradient(to bottom, rgba(15,23,42,0.2), rgba(15,23,42,0.95) 42%);','  border-top: 1px solid rgba(255,255,255,0.10);','}'
].join('\n');function _bA(){_gh(_a8,_e1,st.config.codeBlockFold);}
function _ak(){st.codeFold.scanTimer=null;try{if(!st.config.codeBlockFold){var _fg=doc.querySelectorAll('[data-t3-fold]');for(var f=0;f<_fg.length;f++){
_fg[f].removeAttribute('data-t3-fold');_fg[f].removeAttribute('data-t3-fold-label');}
return;}
var $1=doc.querySelectorAll('main pre, [data-timeline-row-id] pre, [data-message-id] pre, .prose pre');if(!$1||$1.length===0)$1=doc.querySelectorAll('pre');
for(var i=0;i<$1.length;i++){var pre=$1[i];if(!pre||(pre.closest&&(pre.closest('[data-slot="sidebar"]')||pre.closest('[data-t3-focus-ui]'))))continue;var text=pre.textContent||'';
var _eg=text?text.split('\n').length:0;var sh=pre.scrollHeight||0;if(_eg>=18||sh>360){var mode=pre.getAttribute('data-t3-fold')||'collapsed';
if(!pre.getAttribute('data-t3-fold'))pre.setAttribute('data-t3-fold','collapsed');var lbl=mode==='expanded'
?('▴ 收起长代码（共 '+Math.max(_eg,18)+' 行）')
:('▾ 展开全部代码（共 '+Math.max(_eg,18)+' 行）');if(pre.getAttribute('data-t3-fold-label')!==lbl)pre.setAttribute('data-t3-fold-label',lbl);}
}
}catch(_){}
}
function _cQ(){if(!st.config.codeBlockFold||st.codeFold.scanTimer)return;st.codeFold.scanTimer=setTimeout(_ak,200);}
function _dl(){if(st.scroll.btnEl||!doc.body)return;$4();var btn=mk('button','t3f-scroll');btn.id='t3-ipad-scroll-btn';btn.type='button';
btn.setAttribute('data-t3-focus-ui','true');btn.setAttribute('aria-label','回到底部');
btn.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>';
_h(btn,$2());btn.addEventListener('click',_an);doc.body.appendChild(btn);st.scroll.btnEl=btn;}
function $Q(visible){_dl();st.scroll.visible=Boolean(visible&&st.config.scrollToBottomBtn);if(!st.scroll.btnEl)return;if(st.scroll.visible){_h(st.scroll.btnEl,$2());
st.scroll.btnEl.style.display='flex';}else{st.scroll.btnEl.style.display='none';}
}
function _an(){var target=st.scroll.container;if(!target||target.isConnected===false){try{var _r=doc.querySelectorAll('main, main div');var $R=null;var _hB=0;
for(var i=0;i<_r.length;i++){var c=_r[i];var sh=c.scrollHeight||0;var ch=c.clientHeight||0;if(sh>ch+200&&(c.clientWidth||0)>=240&&sh>_hB){$R=c;_hB=sh;}
}
target=$R||doc.scrollingElement||doc.documentElement;}catch(_){}
}
if(!target)return false;try{if(typeof target.scrollTo==='function')target.scrollTo({top:target.scrollHeight,behavior:'smooth'});else target.scrollTop=target.scrollHeight;}catch(_){
target.scrollTop=target.scrollHeight;}
$Q(false);return true;}
function _at(){if(!st.scroll.installed&&typeof window!=='undefined'){st.scroll.installed=true;_aW(window,'scroll',function(e){if(!st.config.scrollToBottomBtn)return;
var el=(e&&e.target===document)?(doc.scrollingElement||doc.documentElement):(e?e.target:null);if(!el||el.nodeType!==1)return;var tag=el.tagName?el.tagName.toUpperCase():'';
if(tag==='PRE'||tag==='CODE'||tag==='TEXTAREA')return;
if(el.closest&&(el.closest('[data-t3-focus-ui]')||el.closest('[data-slot="sidebar"]')||el.closest('.dropdown-glass, [role="menu"]')))return;
var sh=el.scrollHeight||0,ch=el.clientHeight||0,cw=el.clientWidth||0;if(sh<=ch+200||(cw>0&&cw<240))return;st.scroll.container=el;var _gq=sh-ch-(el.scrollTop||0);
if(_gq>280)$Q(true);else if(_gq<120)$Q(false);},{capture:true,passive:true});}
if(!st.codeFold.installed){st.codeFold.installed=true;_aW(doc,'click',function(e){if(!st.config.codeBlockFold||!e.target||!_cH(e.target.closest))return;
var pre=e.target.closest('pre[data-t3-fold]');if(!pre)return;try{var sel=_cH(window.getSelection)?window.getSelection():null;if(sel&&String(sel.toString()||'').length>0)return;
}catch(_){}
var $t=_cH(pre.getBoundingClientRect)?pre.getBoundingClientRect():null;if($t&&$t.height>0&&!(e.clientY>=$t.bottom-52&&e.clientY<=$t.bottom+4))return;
var next=(ga(pre,'data-t3-fold')||'collapsed')==='collapsed'?'expanded':'collapsed';var _eg=pre.textContent?pre.textContent.split('\n').length:18;
pre.setAttribute('data-t3-fold',next);pre.setAttribute('data-t3-fold-label',(next==='expanded'?'▴ 收起长代码（共 ':'▾ 展开全部代码（共 ')+Math.max(_eg,18)+' 行）');
if(next==='collapsed'&&_cH(pre.scrollIntoView)){try{pre.scrollIntoView({block:'nearest'});}catch(_){}
}
},true);}
}
function $E(){_bA();if(st.config.codeBlockFold){if(!st.codeFold.observer&&typeof MutationObserver!=='undefined'&&doc.body){st.codeFold.observer=new MutationObserver(_cQ);
st.codeFold.observer.observe(doc.body,{childList:true,subtree:true});}
_ak();}else{if(st.codeFold.observer){try{st.codeFold.observer.disconnect();}catch(_){}
st.codeFold.observer=null;}
if(st.codeFold.scanTimer){clearTimeout(st.codeFold.scanTimer);st.codeFold.scanTimer=null;}
_ak();}
if(!st.config.scrollToBottomBtn)$Q(false);}
function _bV(){if(st.shortcutsInstalled||typeof window==='undefined')return;st.shortcutsInstalled=true;_aW(window,'keydown',function(e){if(e.isComposing)return;
if(e.key==='Escape'){if(st.lightbox.open){pd(e);closeLightbox();return;}
if(st.ui.drawerOpen){pd(e);_Y();return;}
}
if(st.lightbox.open){if(e.key==='ArrowLeft'){pd(e);_bT(-1);return;}
if(e.key==='ArrowRight'){pd(e);_bT(1);return;}
}
if(!st.config.keyboardShortcuts)return;var code=e.code||'',altOnly=Boolean(e.altKey&&!e.ctrlKey&&!e.metaKey);
if((altOnly&&code==='KeyF')||((e.ctrlKey||e.metaKey)&&e.shiftKey&&!e.altKey&&code==='KeyF'&&!_cp(e.target))){pd(e);$C(true);return;}
if(altOnly&&code==='KeyM'){pd(e);if(st.ui.drawerOpen)_Y();else _cY();return;}
if(altOnly&&code==='ArrowDown'){pd(e);_an();return;}
if(altOnly&&/^Digit[1-5]$/.test(code)){var item=st.radar.threads[Number(code.slice(5))-1];if(item&&item.id){pd(e);_ai(item.environmentId||'',item.id);}
}
},true);}
function _b3(){var $U=$c&&$c.WebSocket;if(typeof $U!=='function')return;if($U.__t3FocusWrapped){st.conn.wrapped=true;return;}
function $x(url,_eV){var ws=(arguments.length>=2&&_eV!==undefined)
?new $U(url,_eV)
:new $U(url);var now=Date.now();try{ws.__t3CreatedAt=now;}catch(_){}
var rec={ws:ws,createdAt:now};st.conn.tracked.add(rec);if(ws.readyState===0)st.conn.connectingSockets.add(ws);else if(ws.readyState===1)st.conn.openSockets.add(ws);
if(typeof ws.addEventListener==='function'){ws.addEventListener('open',function(){st.conn.connectingSockets.delete(ws);st.conn.openSockets.add(ws);st.conn.lastInboundAt=Date.now();
st.conn.phase='connected';$a();});ws.addEventListener('message',function(){st.conn.lastInboundAt=Date.now();});var _a0=function(){st.conn.connectingSockets.delete(ws);
st.conn.openSockets.delete(ws);st.conn.tracked.delete(rec);if(st.conn.openSockets.size===0&&st.conn.connectingSockets.size===0&&st.conn.phase==='connected'){st.conn.phase='idle';}
$a();};ws.addEventListener('close',_a0);ws.addEventListener('error',_a0);}
return ws;}
try{$x.prototype=$U.prototype;try{Object.setPrototypeOf($x,$U);}catch(_){}
$x.CONNECTING=typeof $U.CONNECTING==='number'?$U.CONNECTING:0;$x.OPEN=typeof $U.OPEN==='number'?$U.OPEN:1;$x.CLOSING=typeof $U.CLOSING==='number'?$U.CLOSING:2;
$x.CLOSED=typeof $U.CLOSED==='number'?$U.CLOSED:3;$x.__t3FocusWrapped=true;$c.WebSocket=$x;if($c!==window)window.WebSocket=$x;st.conn.wrapped=true;}catch(_){}
}
function _c0(obj){if(!obj||typeof obj!=='object')return false;var _fh=Boolean(obj.retryNow&&(typeof obj.retryNow==='function'||typeof obj.retryNow.run==='function'));
if(_fh&&obj.catalogValueAtom&&typeof obj.stateAtom==='function')return true;if(_fh&&typeof obj.getSnapshot==='function')return true;return false;}
function _bl(fn){if(typeof fn!=='function')return false;try{var src=Function.prototype.toString.call(fn);
return src.length>0&&src.length<480&&src.indexOf('.run(')!==-1&&src.indexOf('.label')!==-1;}catch(_){return false;}
}
function _dK(v){if(!v||typeof v!=='object')return false;if(!v.run&&typeof v!=='function')return false;if(Array.isArray(v.label)){for(var i=0;i<v.label.length;i++){
if(String(v.label[i]||'').toLowerCase().indexOf('retry')!==-1)return true;}
}
return false;}
function _dI(v){if(_c0(v))return v;if(v&&typeof v==='object'){var ks=Object.keys(v);for(var i=0;i<ks.length;i++){if(_c0(v[ks[i]]))return v[ks[i]];}
}
return null;}
async function _bu(){var c=st.conn;if(c.catalog&&(c.runAtomCommand||typeof c.catalog.retryNow==='function'))return true;if(c.handlesPromise)return c.handlesPromise;
c.handlesPromise=(async function(){try{var _u=$z();var reg=await _C(_u);if(!c.runAtomCommand||!c.retryAtom){await $N(_u,/\/assets\/utils-[^/?#]+\.js(?:[?#]|$)/i,
/\/assets\/(?:main|index|catalog)[^/?#]*\.js(?:[?#]|$)/i,function(v){if(!c.runAtomCommand&&_bl(v))c.runAtomCommand=v;if(!c.retryAtom&&_dK(v))c.retryAtom=v;
return(c.runAtomCommand&&c.retryAtom)?v:null;}
);}
if(!c.catalog){c.catalog=await $N(_u,/\/assets\/catalog-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:runtime|utils|main|index)[^/?#]*\.js(?:[?#]|$)/i,_dI
);}
if(reg&&reg.nodes instanceof Map&&!c.retryAtom){var _8=reg.nodes.keys();var $0;while(!($0=_8.next()).done){if(_dK($0.value)){c.retryAtom=$0.value;break;}
}
}
return Boolean(c.catalog||(c.runAtomCommand&&c.retryAtom));}catch(_){return false;}finally{c.handlesPromise=null;}
})();return c.handlesPromise;}
function _cR(){var c=st.conn;var cat=c.catalog;var out=[];var _7=Object.create(null);function _dm(id,entry){if(!id||typeof id!=='string')return;
if(entry&&typeof entry==='object'&&(entry.enabled===false||(entry.unsupportedReason!==undefined&&entry.unsupportedReason!==null)))return;if(!_7[id]){_7[id]=true;out.push(id);}
}
try{if(cat&&typeof cat.getSnapshot==='function'){var $o=cat.getSnapshot();if($o&&$o._tag==='Success')$o=$o.value;
var _eh=Array.isArray($o)?$o:($o&&Array.isArray($o.environments)?$o.environments:($o&&$o.entries?$o.entries:null));if(Array.isArray(_eh)){for(var s=0;s<_eh.length;s++){
var it=_eh[s];_dm(typeof it==='string'?it:(it&&(it.environmentId||it.id)),it);}
}else if(_eh instanceof Map){_eh.forEach(function(entry,k){_dm(typeof k==='string'?k:(entry&&entry.environmentId),entry);});}
}
if(out.length===0&&cat&&cat.catalogValueAtom&&st.sharedRegistry&&typeof st.sharedRegistry.get==='function'){var cv=st.sharedRegistry.get(cat.catalogValueAtom);
if(cv&&cv._tag==='Success')cv=cv.value;var src=(cv&&cv.entries)?cv.entries:cv;if(src instanceof Map){
src.forEach(function(entry,k){_dm(typeof k==='string'?k:(entry&&entry.environmentId),entry);});}else if(Array.isArray(src)){for(var a=0;a<src.length;a++){var av=src[a];
_dm(typeof av==='string'?av:(av&&(av.environmentId||av.id)),av);}
}else if(src&&typeof src==='object'){var ks=Object.keys(src);for(var b=0;b<ks.length;b++){if(ks[b]!=='isReady')_dm(ks[b],src[ks[b]]);}
}
}
}catch(_){}
return out;}
function _aC(){var c=st.conn;var _bm=0;var _aL=_cR();var reg=st.sharedRegistry||_B();try{if(c.catalog&&c.catalog.retryNow){if(typeof c.catalog.retryNow==='function'){
if(_aL.length>0){for(var i=0;i<_aL.length;i++){c.catalog.retryNow(_aL[i]);_bm+=1;}
}else{c.catalog.retryNow();_bm+=1;}
}else if(c.runAtomCommand&&reg){if(_aL.length>0){for(var j=0;j<_aL.length;j++){c.runAtomCommand(reg,c.catalog.retryNow,_aL[j]);_bm+=1;}
}else{c.runAtomCommand(reg,c.catalog.retryNow);_bm+=1;}
}
}
}catch(_){}
if(_bm===0&&c.runAtomCommand&&reg&&c.retryAtom){try{if(_aL.length>0){for(var k=0;k<_aL.length;k++){c.runAtomCommand(reg,c.retryAtom,_aL[k]);_bm+=1;}
}else{c.runAtomCommand(reg,c.retryAtom);_bm+=1;}
}catch(_){}
}
return _bm;}
function _bn(_fJ){var _gP=typeof _fJ==='number'?_fJ:2500;var now=Date.now();var _gQ=0;var $L=[];st.conn.connectingSockets.forEach(function(ws){$L.push(ws);});
for(var i=0;i<$L.length;i++){var ws=$L[i];var createdAt=(ws&&typeof ws.__t3CreatedAt==='number')?ws.__t3CreatedAt:0;if(ws&&ws.readyState===0&&(now-createdAt)>=_gP){
st.conn.connectingSockets.delete(ws);try{ws.close(4000,'t3-focus-stale-connecting');}catch(_){try{ws.close();}catch(_){}}
_gQ+=1;}
}
return _gQ;}
function _bW(_K,_ao,reason){if(st.conn.lastInboundAt>_ao){if(st.conn.openSockets.size>0)st.conn.phase='connected';$a();return 0;}
var _hk=0;for(var i=0;i<_K.length;i++){var ws=_K[i];if(ws&&ws.readyState===1&&st.conn.openSockets.has(ws)){st.conn.openSockets.delete(ws);_hk+=1;st.conn.zombieCuts+=1;
try{ws.close(4000,'t3-focus-zombie-cut-'+String(reason||'check'));}catch(_){try{ws.close();}catch(_){}}
}
}
if(_hk>0){st.conn.phase='reconnecting';_aC();$a();}
return _hk;}
function $V(reason){var c=st.conn;var why=String(reason||'manual');if(!st.config.fastReconnect&&why!=='manual')return false;var now=Date.now();
if(why!=='manual'&&(now-c.lastForceAt)<800)return false;c.lastForceAt=now;c.phase='reconnecting';c.detail=why;c.reconnectCount+=1;var _ao=c.lastInboundAt;var _K=[];
c.openSockets.forEach(function(ws){if(ws&&ws.readyState===1)_K.push(ws);});_bn(why==='manual'?500:2500);_bu().then(function(){_aC();$a();});if(c.zombieTimer){
clearTimeout(c.zombieTimer);c.zombieTimer=null;}
if(_K.length>0){c.zombieTimer=setTimeout(function(){c.zombieTimer=null;_bW(_K,_ao,why);},3000);}
$a();return true;}
var $m={claudeAgent:0,codex:1,antigravity:2,cursor:3,commandcode:4,workbuddy:5,grok:6,opencode:7,copilot:8,gemini:9,pi:10,muse:11,http:12
};function _x(atom){if(!atom||typeof atom!=='object')return'';if(Array.isArray(atom.label)&&typeof atom.label[0]==='string')return atom.label[0];
if(typeof atom.label==='string')return atom.label;return'';}
function _az(raw){var cur=raw;for(var _hC=0;_hC<4;_hC++){if(!cur||typeof cur!=='object')break;if(cur._tag==='Success'&&'value'in cur){cur=cur.value;continue;}
if(cur._tag==='Some'&&'value'in cur){cur=cur.value;continue;}
if(cur._tag==='None'||cur._tag==='Initial'||cur._tag==='Failure')return null;break;}
return cur;}
function $f(reg,atom,_O){var raw=undefined;try{if(reg&&atom)raw=reg.get(atom);}catch(_){}
if(raw===undefined&&_O&&'_value'in _O)raw=_O._value;var val=_az(raw);if((val===undefined||val===null)&&_O&&'_value'in _O){val=_az(_O._value);}
return val;}
function $_(raw){if(typeof raw==='number'&&Number.isFinite(raw))return raw;if(typeof raw==='string'&&raw.trim()){var ms=Date.parse(raw.trim());return Number.isFinite(ms)?ms:0;}
return 0;}
function _y(raw){var num=Number(raw);if(!Number.isFinite(num))return 0;return Math.max(0,Math.min(100,Math.round(num)));}
function _bB(driver,$6){if(!Array.isArray($6)||$6.length===0)return[];var _S=$6;if(driver==='cursor'){var _f0=false;var _gR=false;for(var c=0;c<$6.length;c++){
var wid=$6[c]&&String($6[c].id||'');if(wid==='autoPercentUsed')_f0=true;if(wid==='apiPercentUsed')_gR=true;}
if(_f0&&_gR){_S=[];for(var f=0;f<$6.length;f++){if(!$6[f]||String($6[f].id||'')!=='totalPercentUsed'){_S.push($6[f]);}
}
}
}
var out=[];for(var i=0;i<_S.length;i++){var w=_S[i];if(!w||typeof w!=='object')continue;var _f1=typeof w.usedPercent==='number'&&Number.isFinite(w.usedPercent);
var _gS=typeof w.remainingPercent==='number'&&Number.isFinite(w.remainingPercent);if(!_f1&&!_gS)continue;var _h1=_f1?_y(w.usedPercent):_y(100-w.remainingPercent);
var rem=_gS?_y(w.remainingPercent):_y(100-_h1);out.push({id:String(w.id||('win-'+i)),kind:String(w.kind||'other'),label:String(w.label||''),usedPercent:_h1,remainingPercent:rem,
resetsAtMs:$_(w.resetsAt),windowDurationMins:typeof w.windowDurationMins==='number'&&Number.isFinite(w.windowDurationMins)?w.windowDurationMins:0
});}
return out;}
function _w(_aQ){var _L=_aQ.usageLimits||null;var windows=_L?_bB(_aQ.driver,_L.windows):[];var unavailable=_L&&_L.unavailable?_L.unavailable:null;var unavailableReason='';
var unavailableMessage='';if(_L&&_L.needsUsageAccess===true){unavailableReason='needs_usage_access';unavailableMessage='需在 T3 授权读取用量';}else if(unavailable&&unavailable.reason){
unavailableReason=String(unavailable.reason);unavailableMessage=String(unavailable.message||'');}else if(windows.length===0){unavailableReason='no_windows';}
var resetCreditsCount=0;if(_L&&_L.resetCredits&&typeof _L.resetCredits.availableCount==='number'){resetCreditsCount=_L.resetCredits.availableCount;}
return{key:String(_aQ.key),driver:String(_aQ.driver||''),displayName:String(_aQ.displayName||''),accountHint:String(_aQ.accountHint||''),plan:String(_aQ.plan||''),
sourceKind:String(_aQ.sourceKind||'provider'),sourceLabel:String(_aQ.sourceLabel||''),checkedAtMs:_L?$_(_L.checkedAt):0,unavailableReason:unavailableReason,
unavailableMessage:unavailableMessage,resetCreditsCount:resetCreditsCount,windows:windows
};}
function $F(raw){var s=String(raw||'').trim();if(!s)return'';var _hP=s.toLowerCase().replace(/[^a-z0-9]/g,'');switch(_hP){case'codex':return'codex';case'claude':case'claudecode':
case'claudeagent':return'claudeAgent';case'antigravity':return'antigravity';case'cursor':return'cursor';case'workbuddy':return'workbuddy';case'commandcode':
case'commandcodeplan':return'commandcode';case'grok':return'grok';case'opencode':return'opencode';case'copilot':return'copilot';case'gemini':case'geminicli':return'gemini';
case'pi':return'pi';case'muse':case'musecode':return'muse';default:return'';}
}
function inferQuotaAccountMeta(qa){var _gr=String((qa&&qa.id)||'').trim();var _f2=String((qa&&qa.label)||'').trim();var driver=$F(qa&&qa.providerInstanceId);if(!driver&&_gr){
var _dL=/^magpie:([a-z0-9_-]+):/i.exec(_gr);if(_dL){driver=$F(_dL[1]);}else{var _dM=/^([a-z0-9_-]+)[:\-]/i.exec(_gr);if(_dM){driver=$F(_dM[1]);}
}
}
var _T=/^([A-Za-z][A-Za-z0-9 ]*?)(?:\s*\(([^()]{1,24})\))?(?:\s*[·•]\s*(.+))?$/.exec(_f2);var _aM=_T?$F(_T[1]):'';if(!driver&&_aM){driver=_aM;}
if(driver&&_T&&(!_aM||_aM===driver)){return{driver:driver,displayName:'',plan:_T[2]?String(_T[2]).trim():'',accountHint:_T[3]?String(_T[3]).trim():''
};}
return{driver:driver||'http',displayName:String(_f2||_gr||'额度账号'),plan:'',accountHint:''
};}
function _m(reg){var q=st.quota;if(!reg||!(reg.nodes instanceof Map))return;var _8=reg.nodes.values();var $0;while(!($0=_8.next()).done){var node=$0.value;var atom=node&&node.atom;
if(!atom)continue;var lbl=_x(atom);if(!lbl)continue;if(lbl==='environment-catalog-value')q.catalogValueAtom=atom;
else if(lbl==='environment-server-configs')q.serverConfigsAtom=atom;else if(lbl==='environment-presentations-with-providers')q.presentationsWithProvidersAtom=atom;
else if(lbl==='web-primary-server-config')q.primaryConfigAtom=atom;else if(lbl==='web-primary-environment-id')q.primaryEnvIdAtom=atom;
else if(lbl==='web-primary-server-state')q.primaryStateAtom=atom;}
}
function _ab(v){return Boolean(v&&typeof v==='object'&&v.catalogValueAtom&&typeof v.stateAtom==='function');}
function _bv(mod){if(!mod||typeof mod!=='object')return null;if(_ab(mod))return mod;var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(_ab(v))return v;
if(v&&typeof v==='object'){var _a1=Object.keys(v);for(var j=0;j<_a1.length;j++){if(_ab(v[_a1[j]]))return v[_a1[j]];}
}
}
return null;}
function scanExportsForQuotaConfigFactory(mod){if(!mod||typeof mod!=='object')return null;if(typeof mod.configValueAtom==='function')return mod.configValueAtom;
var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var exp=mod[keys[i]];if(exp&&typeof exp==='object'&&typeof exp.configValueAtom==='function'){return exp.configValueAtom;}
}
return null;}
function _aR(mod){if(!mod||typeof mod!=='object')return null;if(mod.label==='environment-data:server:refresh-providers'&&typeof mod.run==='function')return mod;
var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(!v||typeof v!=='object')continue;
if(v.label==='environment-data:server:refresh-providers'&&typeof v.run==='function')return v;
if(v.refreshProviders&&typeof v.refreshProviders==='object'&&typeof v.refreshProviders.run==='function'){return v.refreshProviders;}
}
return null;}
function _bI(mod){if(!mod||typeof mod!=='object')return null;var keys=Object.keys(mod);for(var i=0;i<keys.length;i++){var v=mod[keys[i]];if(typeof v!=='function')continue;try{
var src=Function.prototype.toString.call(v);if(_bl(v)||(src.length<320&&src.indexOf('.run(')!==-1&&src.indexOf('.label')!==-1&&/label\s*:/.test(src)&&v.length>=2)){return v;}
}catch(_){}
}
return null;}
function _aS(envId){var reg=st.sharedRegistry;if(!reg||!(reg.nodes instanceof Map))return null;var _hl='environment-data:server:config:'+envId;
var _hQ='environment-data:server:config-projection:'+envId;var _dn=null;var _8=reg.nodes.values();var $0;while(!($0=_8.next()).done){var node=$0.value;var lbl=_x(node&&node.atom);
if(lbl===_hl)return{node:node,isProjection:false};if(lbl===_hQ)_dn={node:node,isProjection:true};}
return _dn;}
function _au(){var reg=st.sharedRegistry;var out=Object.create(null);if(!reg||!(reg.nodes instanceof Map))return out;var _eP='environment-data:server:config:';
var _ei='environment-data:server:config-projection:';var _8=reg.nodes.values();var $0;while(!($0=_8.next()).done){var node=$0.value;var lbl=_x(node&&node.atom);if(!lbl)continue;
if(lbl.indexOf(_eP)===0){var _h2=lbl.slice(_eP.length);var _ez=$f(reg,node.atom,node);if(_h2&&_ez&&typeof _ez==='object'){
var _fi=_ez.environment&&typeof _ez.environment==='object'?_ez.environment:null;out[_h2]={config:_ez,label:(_fi&&(_fi.label||_fi.hostname))?String(_fi.label||_fi.hostname):''
};}
}else if(lbl.indexOf(_ei)===0){var _hm=lbl.slice(_ei.length);if(!_hm||out[_hm])continue;var _do=$f(reg,node.atom,node);
if(_do&&typeof _do==='object'&&_do.config&&typeof _do.config==='object'){var _fj=_do.config.environment&&typeof _do.config.environment==='object'?_do.config.environment:null;
out[_hm]={config:_do.config,label:(_fj&&(_fj.label||_fj.hostname))?String(_fj.label||_fj.hostname):''
};}
}
}
return out;}
function _cy(envId){var reg=st.sharedRegistry;var q=st.quota;if(!reg)return null;if(typeof q.configAtomFactory==='function'){var val=$f(reg,q.configAtomFactory(envId),null);
if(val&&typeof val==='object')return val;}
if(q.serverConfigsAtom){var _cz=$f(reg,q.serverConfigsAtom,null);if(_cz instanceof Map&&_cz.has(envId)){var $P=_cz.get(envId);if($P&&typeof $P==='object')return $P;}
}
if(q.presentationsWithProvidersAtom){var _bK=$f(reg,q.presentationsWithProvidersAtom,null);if(_bK instanceof Map&&_bK.has(envId)){var $1=_bK.get(envId);
if($1&&typeof $1==='object'&&$1.serverConfig&&typeof $1.serverConfig==='object'){return $1.serverConfig;}
}
}
var $D=_aS(envId);if($D){var raw=$f(reg,$D.node.atom,$D.node);if($D.isProjection&&raw&&typeof raw==='object'&&raw.config&&typeof raw.config==='object'){return raw.config;}
if(raw&&typeof raw==='object')return raw;}
return null;}
function _a3(envId,cfg){var entries=[];if(!cfg||typeof cfg!=='object')return entries;var providers=Array.isArray(cfg.providers)?cfg.providers:[];
for(var i=0;i<providers.length;i++){var p=providers[i];if(!p||p.enabled===false)continue;var driver=String(p.driver||p.driverKind||'');
var auth=p.auth&&typeof p.auth==='object'?p.auth:{};entries.push(_w({key:envId+':provider:'+String(p.instanceId||driver||i),driver:driver,
displayName:(p.displayName&&String(p.displayName).trim())||'',accountHint:auth.email?String(auth.email):'',plan:auth.label?String(auth.label):'',sourceKind:'provider',
sourceLabel:'',usageLimits:p.usageLimits||null
}));}
var _f3=Array.isArray(cfg.usageLimitSources)?cfg.usageLimitSources:[];for(var _gs=0;_gs<_f3.length;_gs++){var src=_f3[_gs];if(!src||typeof src!=='object')continue;
var _cS=String(src.label||src.kind||'');var _gt=String(src.id||('src-'+_gs));var accounts=Array.isArray(src.accounts)?src.accounts:[];for(var _gu=0;_gu<accounts.length;_gu++){
var acc=accounts[_gu];if(!acc||typeof acc!=='object')continue;var _hR=String(acc.id||'').replace(/\.json$/i,'');entries.push(_w({key:envId+':src:'+_gt+':acc:'+String(acc.id||_gu),
driver:String(acc.driver||''),displayName:acc.email?'':_hR,accountHint:acc.email?String(acc.email):'',plan:acc.plan?String(acc.plan):'',sourceKind:'source_account',sourceLabel:_cS,
usageLimits:acc.usageLimits||null
}));}
var quotaAccounts=Array.isArray(src.quotaAccounts)?src.quotaAccounts:[];for(var _gv=0;_gv<quotaAccounts.length;_gv++){var qa=quotaAccounts[_gv];
if(!qa||typeof qa!=='object')continue;var _dp=inferQuotaAccountMeta(qa);var _h3=_bB(_dp.driver,qa.windows);entries.push({key:envId+':src:'+_gt+':qa:'+String(qa.id||_gv),
driver:_dp.driver,displayName:_dp.displayName,accountHint:_dp.accountHint,plan:_dp.plan,sourceKind:'quota_account',sourceLabel:_cS,checkedAtMs:$_(src.checkedAt),
unavailableReason:_h3.length===0?'no_windows':'',unavailableMessage:'',resetCreditsCount:0,windows:_h3
});}
if(src.error&&accounts.length===0&&quotaAccounts.length===0){entries.push({key:envId+':src:'+_gt+':err',driver:'http',displayName:_cS||'HTTP 额度源',accountHint:'',plan:'',
sourceKind:'source_error',sourceLabel:_cS,checkedAtMs:$_(src.checkedAt),unavailableReason:'source_error',unavailableMessage:String(src.error),resetCreditsCount:0,windows:[]
});}
}
return entries;}
function _U($o){var _d8=0;var _ap=($o&&Array.isArray($o.devices))?$o.devices:[];for(var i=0;i<_ap.length;i++){var _a4=(_ap[i]&&Array.isArray(_ap[i].entries))?_ap[i].entries:[];
for(var j=0;j<_a4.length;j++){if(_a4[j]&&Array.isArray(_a4[j].windows)&&_a4[j].windows.length>0)_d8+=1;}
}
return _d8;}
function _aD($o){var count=0;var _ap=($o&&Array.isArray($o.devices))?$o.devices:[];for(var i=0;i<_ap.length;i++){if(_ap[i]&&_ap[i].connected)count+=1;}
return count;}
function $v(){var q=st.quota;var reg=st.sharedRegistry;var _n=Object.create(null);function _bo(id,label,phase){if(!_n[id]){_n[id]={environmentId:id,label:label||id,
phase:phase||'idle',connected:false,config:null
};}else{if(label&&_n[id].label===id)_n[id].label=label;if(phase&&_n[id].phase==='idle')_n[id].phase=phase;}
}
var _cA=q.catalogValueAtom||(q.catalog&&q.catalog.catalogValueAtom)||null;var _cB=(reg&&_cA)?$f(reg,_cA,null):null;var _fk=0;if(_cB&&_cB.entries instanceof Map){
_fk=_cB.entries.size;_cB.entries.forEach(function(entry,_il){if(!entry||entry.enabled===false)return;
var envId=String((entry.environment&&entry.environment.environmentId)||_il||'');if(!envId)return;var lbl=String((entry.target&&entry.target.label)||envId);
var _dV=(q.catalog&&typeof q.catalog.stateAtom==='function')
?$f(reg,q.catalog.stateAtom(envId),null)
:null;var phase=String((_dV&&_dV.connection&&_dV.connection.phase)||'idle');_bo(envId,lbl,phase);});}
if(reg&&q.serverConfigsAtom){var _cz=$f(reg,q.serverConfigsAtom,null);if(_cz instanceof Map){_cz.forEach(function(_cG,envId){if(!envId||!_cG||typeof _cG!=='object')return;
var _fl=_cG.environment&&typeof _cG.environment==='object'?_cG.environment:null;_bo(String(envId),(_fl&&(_fl.label||_fl.hostname))?String(_fl.label||_fl.hostname):'','connected');
_n[String(envId)].config=_cG;});}
}
if(reg&&q.presentationsWithProvidersAtom){var _bK=$f(reg,q.presentationsWithProvidersAtom,null);if(_bK instanceof Map){_bK.forEach(function($1,envId){
if(!$1||typeof $1!=='object')return;var lbl=($1.entry&&$1.entry.target&&$1.entry.target.label)||
($1.serverConfig&&$1.serverConfig.environment&&($1.serverConfig.environment.label||$1.serverConfig.environment.hostname))||'';
var phase=($1.connection&&$1.connection.phase)||($1.serverConfig?'connected':'idle');_bo(String(envId),lbl?String(lbl):'',String(phase));
if(!_n[String(envId)].config&&$1.serverConfig&&typeof $1.serverConfig==='object'){_n[String(envId)].config=$1.serverConfig;}
});}
}
var _cg=_au();var _ch=Object.keys(_cg);for(var nk=0;nk<_ch.length;nk++){var _dq=_ch[nk];_bo(_dq,_cg[_dq].label,'connected');if(!_n[_dq].config)_n[_dq].config=_cg[_dq].config;}
if(reg&&q.primaryConfigAtom){var _dr=$f(reg,q.primaryConfigAtom,null);if(_dr&&typeof _dr==='object'){var _h4=(q.primaryEnvIdAtom&&$f(reg,q.primaryEnvIdAtom,null))||
(_dr.environment&&_dr.environment.environmentId)||'primary';var _fm=String(_h4);var _dh=(_dr.environment&&(_dr.environment.label||_dr.environment.hostname))||'主设备 (本机)';
_bo(_fm,String(_dh),'connected');if(!_n[_fm].config)_n[_fm].config=_dr;}
}
var devices=[];var _f4=Object.keys(_n);for(var ek=0;ek<_f4.length;ek++){var item=_n[_f4[ek]];var cfg=item.config||_cy(item.environmentId);
var connected=item.phase==='connected'||Boolean(cfg);devices.push({environmentId:item.environmentId,label:item.label,phase:connected&&item.phase==='idle'?'connected':item.phase,
connected:connected,configLoaded:Boolean(cfg),entries:cfg?_a3(item.environmentId,cfg):[]
});}
devices.sort(function(a,b){if(a.connected!==b.connected)return a.connected?-1:1;return String(a.label||'').localeCompare(String(b.label||''));});
var _hn=reg&&reg.nodes instanceof Map?reg.nodes.size:0;var $o={updatedAtMs:Date.now(),debugInfo:'reg='+_hn+' cat='+_fk+' cfg='+_ch.length,devices:devices
};q.snapshot=$o;return $o;}
function $X(){var q=st.quota;if(q.emitTimer)return;q.emitTimer=setTimeout(function(){q.emitTimer=null;$v();$a();},80);}
function $Z(){var q=st.quota;var reg=st.sharedRegistry;if(!reg)return;var _cA=q.catalogValueAtom||(q.catalog&&q.catalog.catalogValueAtom)||null;if(_cA&&!q.catalogUnsub){try{
q.catalogUnsub=reg.subscribe(_cA,function(_cB){var $Y=_az(_cB);if($Y&&$Y.entries instanceof Map){$Y.entries.forEach(function(entry,envId){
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
var _fn=q.primaryStateAtom||q.primaryConfigAtom;if(_fn&&!q.primaryUnsub){try{q.primaryUnsub=reg.subscribe(_fn,$X);}catch(_){}
}
}
async function $q(){var q=st.quota;var _ho=(q.testHooksActive?$r(st.sharedRegistry):$p(st.sharedRegistry))&&Boolean(q.catalog||q.catalogValueAtom)&&
Boolean(q.configAtomFactory||q.serverConfigsAtom||q.presentationsWithProvidersAtom)&&
(q.testHooksActive||Boolean(q.refreshProvidersCmd&&(q.runAtomCommand||st.conn.runAtomCommand)));if(_ho){q.attached=true;$Z();$v();return true;}
if(q.attaching)return false;q.attaching=true;q.attempts+=1;try{if(!q.testHooksActive){var reg=_B();if(reg)st.sharedRegistry=$k(st.sharedRegistry,reg);}
if(st.sharedRegistry)_m(st.sharedRegistry);var _eA=!$p(st.sharedRegistry)||(!q.catalog&&!q.catalogValueAtom)||
(!q.configAtomFactory&&!q.serverConfigsAtom&&!q.presentationsWithProvidersAtom)||!q.refreshProvidersCmd||!(q.runAtomCommand||st.conn.runAtomCommand);if(!q.testHooksActive&&_eA){
var _u=await $$($z());await _C(_u);if(!q.catalog||!q.configAtomFactory||!q.serverConfigsAtom||!q.refreshProvidersCmd||!q.runAtomCommand){
var _iq=/\/assets\/(?:catalog|themePalette|runtime|entities|button)-[^/?#]*\.js(?:[?#]|$)/i;for(var i=0;i<_u.length;i++){if(!_iq.test(_u[i]))continue;try{
var mod=await import(_u[i]);if(!q.catalog){var _h5=_bv(mod);if(_h5)q.catalog=_h5;}
if(!q.configAtomFactory){var _hD=scanExportsForQuotaConfigFactory(mod);if(_hD)q.configAtomFactory=_hD;}
if(!q.refreshProvidersCmd){var _h6=_aR(mod);if(_h6)q.refreshProvidersCmd=_h6;}
if(!q.runAtomCommand){var _gT=_bI(mod);if(_gT)q.runAtomCommand=_gT;}
if(!q.serverConfigsAtom){var ks=Object.keys(mod);for(var k=0;k<ks.length;k++){if(_x(mod[ks[k]])==='environment-server-configs'){q.serverConfigsAtom=mod[ks[k]];break;}
}
}
}catch(_){}
}
}
}
if(st.sharedRegistry){_m(st.sharedRegistry);$Z();}
$v();q.attached=Boolean(st.sharedRegistry&&(q.catalog||q.catalogValueAtom||q.serverConfigsAtom||q.presentationsWithProvidersAtom||q.primaryConfigAtom||q.primaryStateAtom)
);if(!q.attached&&!q.testHooksActive&&q.attempts<15&&!q.retryTimer){var _ir=Math.min(10000,1200+q.attempts*800);q.retryTimer=setTimeout(function(){q.retryTimer=null;$q();},_ir);}
$a();return q.attached;}finally{q.attaching=false;}
}
function _bJ(_gA,_fK){var q=st.quota;var _hp=_gA?8000:60000;var now=Date.now();if(now-q.lastRemoteRefreshAt<_hp)return 0;
if(!st.sharedRegistry||!q.refreshProvidersCmd||typeof q.refreshProvidersCmd.run!=='function'){return 0;}
var $o=_fK||$v();var _ap=Array.isArray($o.devices)?$o.devices:[];var _gU=q.runAtomCommand||st.conn.runAtomCommand;var triggered=0;for(var i=0;i<_ap.length;i++){var dev=_ap[i];
if(!dev||!dev.connected||!dev.environmentId||dev.environmentId==='primary')continue;try{var $O={environmentId:String(dev.environmentId),input:{limitsOnly:true}};
if(typeof _gU==='function'){Promise.resolve(_gU(st.sharedRegistry,q.refreshProvidersCmd,$O,{reportFailure:false,reportDefect:false
})).catch(function(){});}else{Promise.resolve(q.refreshProvidersCmd.run(st.sharedRegistry,$O)).catch(function(){});}
triggered+=1;}catch(_){}
}
if(triggered>0)q.lastRemoteRefreshAt=now;return triggered;}
async function $9(_fR){var q=st.quota;await $q();$Z();var $o=$v();var triggered=_bJ(_fR!==false,$o);q.refreshing=Boolean(triggered>0||!q.attached);$a();
if(q.followUpTimer1)clearTimeout(q.followUpTimer1);if(q.followUpTimer2)clearTimeout(q.followUpTimer2);if(q.refreshFlagTimer)clearTimeout(q.refreshFlagTimer);
q.followUpTimer1=setTimeout(function(){q.followUpTimer1=null;$v();$a();},1500);q.followUpTimer2=setTimeout(function(){q.followUpTimer2=null;q.refreshing=false;$v();$a();},3500);
q.refreshFlagTimer=setTimeout(function(){q.refreshFlagTimer=null;if(q.refreshing){q.refreshing=false;$a();}
},2200);return $o;}
function friendlyQuotaDriverName(driver,displayName){var _F=String(displayName||'').trim();var $P;switch(driver){case'claudeAgent':$P='Claude Code';break;
case'codex':$P='Codex';break;case'antigravity':$P='Antigravity';break;case'cursor':$P='Cursor';break;case'workbuddy':$P='WorkBuddy';break;case'commandcode':$P='CommandCode';break;
case'grok':$P='Grok';break;case'opencode':$P='OpenCode';break;case'copilot':$P='Copilot';break;case'gemini':$P='Gemini CLI';break;case'pi':$P='Pi';break;
case'muse':$P='Muse Code';break;case'http':$P=_F||'HTTP 额度源';break;default:$P=_F||String(driver||'Agent');break;}
if(_F&&_F.toLowerCase()!==$P.toLowerCase()&&_F.toLowerCase()!==String(driver||'').toLowerCase()){return _F;}
return $P;}
function friendlyQuotaWindowLabel(kind,_hw,_fL){var _aA=String(_hw||'').trim();var _fo=_aA;var _bX='';if(_aA.slice(-1)===')'){var _eB=_aA.lastIndexOf(' (');if(_eB>0){
_fo=_aA.slice(0,_eB).trim();_bX=_aA.slice(_eB);}
}
var $d=_fo.toLowerCase();var $M=null;if((!_bX&&_fL===300)||$d==='5h'||$d==='5 hours'||$d==='5 hour'||$d==='5h limit'||$d==='session'||$d==='session limit'){$M='5小时';
}else if($d==='weekly'||$d==='weekly limit'||$d==='week'||$d==='7d'||$d==='7d limit'||$d==='7 days'||$d==='7 day'){$M='本周';
}else if($d==='monthly'||$d==='monthly limit'||$d==='month'||$d==='30d'||$d==='30 days'){$M='本月';}else if($d==='credits'){$M='点数';}else if($d==='total credits'){$M='总点数';
}else if($d==='extra credits'){$M='额外点数';}else if($d==='image generation'){$M='生图额度';}else if($d==='cursor models'){$M='Cursor 模型';}else if($d==='other models'){$M='其他模型';
}else if($d==='on-demand'||$d==='on demand'){$M='按需额度';}
if($M)return $M+_bX;if(_aA)return _aA;if(kind==='session')return'5小时';if(kind==='weekly')return'本周';if(kind==='monthly')return'本月';return'周期额度';}
function formatQuotaResetCountdown(resetsAtMs,_ec){if(!resetsAtMs||resetsAtMs<=0)return'';var _dW=resetsAtMs-(_ec||Date.now());if(_dW<=60000)return'即将重置';
var _b9=Math.floor(_dW/60000);if(_b9<60)return _b9+'分钟后重置';var _ej=Math.floor(_b9/60);var _h7=_b9%60;if(_ej<24)return _h7===0?(_ej+'小时后重置'):(_ej+'h '+_h7+'m 后重置');
var _h8=Math.floor(_ej/24);var _fp=_ej%24;return _fp===0?(_h8+'天后重置'):(_h8+'天'+_fp+'h后重置');}
function formatQuotaSummaryLine($o,_ec){var _ap=($o&&Array.isArray($o.devices))?$o.devices:[];var _gV=_aD($o);var _gW=_U($o);var _f5=($o&&$o.updatedAtMs)||0;var rel;if(!_f5){
rel='待刷新';}else{var _dW=Math.max(0,(_ec||Date.now())-_f5);if(_dW<60000)rel='刚刚更新';else if(_dW<3600000)rel=Math.floor(_dW/60000)+'分钟前';else rel=Math.floor(_dW/3600000)+'小时前';}
return'已连 '+_gV+'/'+_ap.length+' 台设备 · '+_gW+' 项实时额度 · '+rel;}
function _bC(entry){var _gw=entry&&Array.isArray(entry.windows)?entry.windows:[];if(_gw.length===0)return-1;var min=101;for(var i=0;i<_gw.length;i++){
if(_gw[i].remainingPercent<min)min=_gw[i].remainingPercent;}
return min>100?-1:min;}
function _dX(entries){return entries.slice().sort(function(a,b){var _hE=a.windows&&a.windows.length>0?1:0;var _hF=b.windows&&b.windows.length>0?1:0;if(_hE!==_hF)return _hF-_hE;
var pa=(a.driver in $m)?$m[a.driver]:99;var pb=(b.driver in $m)?$m[b.driver]:99;if(pa!==pb)return pa-pb;
return String(a.displayName||a.accountHint||a.driver||'').localeCompare(String(b.displayName||b.accountHint||b.driver||''));});}
function mergeQuotasByAgent($o){var _ap=($o&&Array.isArray($o.devices))?$o.devices:[];var _dz=Object.create(null);var _b_=[];for(var d=0;d<_ap.length;d++){var dev=_ap[d];
var _a4=(dev&&Array.isArray(dev.entries))?dev.entries:[];for(var e=0;e<_a4.length;e++){var entry=_a4[e];if(!entry||!Array.isArray(entry.windows)||entry.windows.length===0)continue;
var _ds='';if(String(entry.accountHint||'').trim()){_ds=String(entry.accountHint).trim().toLowerCase();}else if(String(entry.displayName||'').trim()){
_ds=String(entry.displayName).trim().toLowerCase();}else if(entry.sourceKind==='quota_account'){var _gX=String(entry.key||'').toLowerCase();_ds=String(entry.plan||'').trim()
?(String(entry.plan).trim().toLowerCase()+'::'+_gX)
:_gX;}else{_ds=String(entry.sourceLabel||'').trim().toLowerCase();}
var mergeKey=String(entry.driver||'')+'::'+_ds+'::'+String(entry.sourceLabel||'').trim().toLowerCase();if(!_dz[mergeKey]){_dz[mergeKey]=[];_b_.push(mergeKey);}
_dz[mergeKey].push({deviceLabel:dev.label||dev.environmentId,entry:entry});}
}
var $K=[];for(var k=0;k<_b_.length;k++){var $L=_dz[_b_[k]];var _dY=$L[0];var _fq=Object.create(null);var _eQ=[];for(var i=0;i<$L.length;i++){
if(($L[i].entry.checkedAtMs||0)>=(_dY.entry.checkedAtMs||0))_dY=$L[i];if($L[i].deviceLabel&&!_fq[$L[i].deviceLabel]){_fq[$L[i].deviceLabel]=true;_eQ.push($L[i].deviceLabel);}
}
var rep=_dY.entry;$K.push({mergeKey:_b_[k],driver:rep.driver,title:friendlyQuotaDriverName(rep.driver,rep.displayName),accountHint:rep.accountHint,plan:rep.plan,
sourceLabel:rep.sourceLabel,deviceLabels:_eQ,windows:rep.windows.slice(),minRemainingPercent:_bC(rep)
});}
$K.sort(function(a,b){var pa=(a.driver in $m)?$m[a.driver]:99;var pb=(b.driver in $m)?$m[b.driver]:99;if(pa!==pb)return pa-pb;
if(a.minRemainingPercent!==b.minRemainingPercent)return a.minRemainingPercent-b.minRemainingPercent;return String(a.title||'').localeCompare(String(b.title||''));});return $K;}
var _aE={w:34,h:94};var _aF={w:112,h:30};async function $C(_eW){try{if(typeof GM!=='undefined'&&GM&&typeof GM.setFullscreen==='function'){var cur=false;
if(typeof GM.getFullscreenStatus==='function')cur=Boolean(await GM.getFullscreenStatus());else if(st.fullscreenStatus!==null)cur=st.fullscreenStatus;var next=!cur;
await GM.setFullscreen(next);st.fullscreenStatus=next;var msg=next?'已进入 Focus 全屏（长按胶囊或 ⌥F 退出）':'已退出 Focus 全屏';st.ui.statusNotice=msg;
if(_eW&&!st.ui.drawerOpen)_bt(msg,next?'blue':'green');$a();return next;}
st.ui.statusNotice='当前浏览器未暴露 GM.setFullscreen（仅 iPad Focus 浏览器支持）';if(_eW&&!st.ui.drawerOpen)_bt(st.ui.statusNotice,'amber');$a();return null;}catch(e){
st.ui.statusNotice='切换全屏失败：'+String((e&&e.message)||e||'unknown');$a();return null;}
}
function $2(){return Boolean(doc.documentElement&&doc.documentElement.classList&&doc.documentElement.classList.contains('dark'));}
function _z(edge){return(edge==='left'||edge==='right'||edge==='top'||edge==='bottom')?edge:'bottom';}
function _A(){var vw=($c.visualViewport&&$c.visualViewport.width)||$c.innerWidth||1024;var vh=($c.visualViewport&&$c.visualViewport.height)||$c.innerHeight||768;
return{vw:Math.max(240,vw),vh:Math.max(240,vh)};}
function _aq(_ac){var $u=st.ui.fabWrap;if($u&&typeof $u.getBoundingClientRect==='function'){try{var $t=$u.getBoundingClientRect();if($t&&$t.width>0&&$t.height>0){
var _e2=_ac?($t.height>=$t.width):($t.width>=$t.height);if(_e2)return{w:$t.width,h:$t.height};}
}catch(_){}
}
return _ac?_aE:_aF;}
function _aN(edge,fraction,_gB,_gC,vw,vh){var e=_z(edge);var _ac=(e==='left'||e==='right');
var f=(typeof fraction==='number'&&Number.isFinite(fraction))?Math.min(1,Math.max(0,fraction)):0.92;if(_ac){var _eC=6;var _bp=16;var _ek=Math.max(_bp,vh-_gC-118);
var x=e==='left'?_eC:Math.max(_eC,vw-_gB-_eC);var y=_bp+f*(_ek-_bp);return{edge:e,orient:'v',fraction:f,x:Math.round(x),y:Math.round(y),w:_gB,h:_gC};}
var _f6=10;var _aG=_f6;var _dA=Math.max(_aG,vw-_gB-_f6);var hx=_aG+f*(_dA-_aG);var hy=e==='top'?14:Math.max(16,vh-_gC-118);
return{edge:e,orient:'h',fraction:f,x:Math.round(hx),y:Math.round(hy),w:_gB,h:_gC};}
function _bw(left,top,_iE,_iF,vw,vh){var _e3=Math.max(80,vh-_iF-118);var _hG=[['left',Math.max(0,left)],['right',Math.max(0,vw-(left+_iE))],['top',Math.max(0,top)],
['bottom',Math.abs(top-_e3)]
];_hG.sort(function(a,b){return a[1]-b[1];});var edge=_hG[0][0];var _ac=(edge==='left'||edge==='right');var _eR=_ac?_aE:_aF;var fraction;if(_ac){var _bp=16;
var _ek=Math.max(_bp,vh-_eR.h-118);fraction=_ek>_bp?((top-_bp)/(_ek-_bp)):0.5;}else{var _aG=10;var _dA=Math.max(_aG,vw-_eR.w-10);fraction=_dA>_aG?((left-_aG)/(_dA-_aG)):0.5;}
return{edge:edge,fraction:Math.min(1,Math.max(0,fraction)),orient:_ac?'v':'h'
};}
function $y(_cr){var $u=st.ui.fabWrap;if(!$u)return null;var edge=_z(st.config.fabDockEdge);var _ac=(edge==='left'||edge==='right');var orient=_ac?'v':'h';
$u.setAttribute('data-t3-orient',orient);$u.setAttribute('class',_cr?'t3f-fab':'t3f-fab drag');var _ad=_A();var dim=_aq(_ac);
var _fr=_aN(edge,st.config.fabDockFraction,dim.w,dim.h,_ad.vw,_ad.vh);$u.style.left=_fr.x+'px';$u.style.top=_fr.y+'px';$u.style.right='auto';$u.style.bottom='auto';
if(!_cr&&typeof requestAnimationFrame==='function'){requestAnimationFrame(function(){if(st.ui.fabWrap)st.ui.fabWrap.setAttribute('class','t3f-fab');});}else{
$u.setAttribute('class','t3f-fab');}
return _fr;}
function snapFabToPoint(left,top){var _ad=_A();var _f7=_z(st.config.fabDockEdge);var _gY=_aq(_f7==='left'||_f7==='right');var $o=_bw(left,top,_gY.w,_gY.h,_ad.vw,_ad.vh);
st.config.fabDockEdge=$o.edge;st.config.fabDockFraction=$o.fraction;$3(st.config);return $y(true);}
function _ae(val){var n=Number(val||0)||0;if(n<=0)return'0';return n>99?'99+':String(Math.floor(n));}
function _cT(){if(st.ui.fabWrap||!doc.body)return;$4();var $u=mk('div','t3f-fab');$u.setAttribute('data-t3-focus-ui','true');var _a5=mk('button','t3f-cap','',$u);_a5.type='button';
_a5.setAttribute('data-t3-focus-ui','true');_a5.setAttribute('aria-label','T3 Code iPad 控制台（长按切全屏）');function _ci(dotColor){var item=mk('span','t3f-cap-item dim','',_a5);
var dot=mk('span','t3f-cap-dot','',item);dot.style.background=dotColor;var num=mk('span','t3f-cap-num','0',item);return{item:item,num:num};}
var _fs=_ci('#FBBF24');mk('span','t3f-cap-sep','',_a5);var _f8=_ci('#60A5FA');mk('span','t3f-cap-sep','',_a5);var _ft=_ci('#34D399');doc.body.appendChild($u);st.ui.fabWrap=$u;
st.ui.capsuleBtn=_a5;st.ui.attnEl=_fs.item;st.ui.attnNumEl=_fs.num;st.ui.runEl=_f8.item;st.ui.runNumEl=_f8.num;st.ui.compEl=_ft.item;st.ui.compNumEl=_ft.num;var startX=0;
var startY=0;var _dt=0;var _dZ=0;var _e6=112;var _e7=30;var _af=false;var _M=false;var _ag=null;var $W=null;function _b$(){if(_ag){clearTimeout(_ag);_ag=null;}
}
$u.addEventListener('pointerdown',function(e){$W=e.pointerId!==undefined?e.pointerId:1;startX=e.clientX||0;startY=e.clientY||0;var _ad=_A();
var _gZ=$u.getAttribute('data-t3-orient')==='v';var _g0=_aq(_gZ);_e6=_g0.w;_e7=_g0.h;var _eD=parseFloat($u.style.left);var _fu=parseFloat($u.style.top);
if(!Number.isFinite(_eD)||!Number.isFinite(_fu)){var _fv=_aN(st.config.fabDockEdge,st.config.fabDockFraction,_e6,_e7,_ad.vw,_ad.vh);_eD=_fv.x;_fu=_fv.y;}
_dt=_eD;_dZ=_fu;_af=false;_M=false;_b$();_ag=setTimeout(function(){_ag=null;if(_af||$W===null)return;_M=true;
var $t=(typeof $u.getBoundingClientRect==='function')?$u.getBoundingClientRect():null;var rx=($t&&$t.width>0)?($t.left+$t.width/2):(_dt+_e6/2);
var ry=($t&&$t.height>0)?($t.top+$t.height/2):(_dZ+_e7/2);_aU(rx,ry);try{if(navigator.vibrate)navigator.vibrate(18);}catch(_){}
$C(true);},_fO);try{$u.setPointerCapture(e.pointerId);}catch(_){}
});$u.addEventListener('pointermove',function(e){var pid=e.pointerId!==undefined?e.pointerId:1;if($W!==pid)return;var dx=(e.clientX||0)-startX;var dy=(e.clientY||0)-startY;
if(Math.hypot(dx,dy)>8){_b$();_af=true;}
if(_af){var _ad=_A();var _hq=Math.min(Math.max(4,_ad.vw-_e6-4),Math.max(4,_dt+dx));var _hS=Math.min(Math.max(4,_ad.vh-_e7-4),Math.max(4,_dZ+dy));
$u.setAttribute('class','t3f-fab drag');$u.style.left=Math.round(_hq)+'px';$u.style.top=Math.round(_hS)+'px';}
});function _hT(e){_b$();var pid=e.pointerId!==undefined?e.pointerId:1;if($W!==null&&$W!==pid)return;$W=null;$u.setAttribute('class','t3f-fab');if(_M){_M=false;_af=false;return;}
if(_af){_af=false;var _fw=parseFloat($u.style.left);var _f9=parseFloat($u.style.top);if(Number.isFinite(_fw)&&Number.isFinite(_f9)){snapFabToPoint(_fw,_f9);}else{$y(true);}
}else{_cY();}
}
$u.addEventListener('pointerup',_hT);$u.addEventListener('pointercancel',function(){_b$();$W=null;_af=false;_M=false;$y(true);});$y(false);_1();}
function _1(){if(!st.ui.attnNumEl||!st.ui.runNumEl||!st.ui.compNumEl)return;var r=st.radar;var bg=st.bgSync;var _h9=st.config.threadRadar?r.attentionCount:0;
var run=Math.max(st.config.bgThreadSync?bg.syncedCount:0,st.config.threadRadar?r.runningCount:0);var _h_=st.config.threadRadar?r.completedCount:0;
st.ui.attnNumEl.textContent=_ae(_h9);st.ui.runNumEl.textContent=_ae(run);st.ui.compNumEl.textContent=_ae(_h_);
if(st.ui.attnEl)st.ui.attnEl.setAttribute('class','t3f-cap-item'+(_h9>0?'':' dim'));if(st.ui.runEl)st.ui.runEl.setAttribute('class','t3f-cap-item'+(run>0?'':' dim'));
if(st.ui.compEl)st.ui.compEl.setAttribute('class','t3f-cap-item'+(_h_>0?'':' dim'));}
function _Y(){st.ui.drawerOpen=false;st.ui.statusNotice='';if(st.ui.drawerUnlockTimer){clearTimeout(st.ui.drawerUnlockTimer);st.ui.drawerUnlockTimer=null;}
st.ui.drawerInteracting=false;st.ui.drawerScrollLockUntil=0;st.ui.pendingDrawerRender=false;st.ui.lastRenderKey='';st.ui.lastRenderedTab='';st.ui.lastRenderedFilter='';
st.ui.listEl=null;if(st.ui.backdropEl&&st.ui.backdropEl.parentNode)st.ui.backdropEl.parentNode.removeChild(st.ui.backdropEl);st.ui.backdropEl=null;st.ui.drawerEl=null;}
function _f(){if(st.ui.drawerUnlockTimer)clearTimeout(st.ui.drawerUnlockTimer);var _h$=Math.max(80,st.ui.drawerScrollLockUntil-Date.now()+25);
st.ui.drawerUnlockTimer=setTimeout(function(){st.ui.drawerUnlockTimer=null;if(!st.ui.drawerOpen)return;if(st.ui.drawerInteracting||Date.now()<st.ui.drawerScrollLockUntil){_f();
return;}
if(st.ui.pendingDrawerRender){st.ui.pendingDrawerRender=false;$b(false);}
},_h$);}
function _cj(){var _hU=$2()?'1':'0';var _aH=[st.ui.activeTab,_hU,st.ui.statusNotice,String(st.fullscreenStatus),String(Boolean(st.config.keyboardShortcuts))
];if(st.ui.activeTab==='radar'){_aH.push(String(Boolean(st.config.threadRadar)));_aH.push(st.ui.radarFilter);
_aH.push(st.radar.attentionCount,st.radar.runningCount,st.radar.completedCount,st.radar.totalCount);var _ia=[];var $L=st.radar.threads||[];for(var i=0;i<$L.length&&i<60;i++){
_ia.push($L[i].id+':'+$L[i].bucket+':'+$L[i].reason+':'+$L[i].title+':'+($L[i].projectName||''));}
_aH.push(_ia.join('|'));return _aH.join('#');}
if(st.ui.activeTab==='quota'){var _ax=st.quota.snapshot||{updatedAtMs:0,debugInfo:'',devices:[]};var _dB=Array.isArray(_ax.devices)?_ax.devices:[];var _ib=[];
for(var d=0;d<_dB.length;d++){var dev=_dB[d];var _ic=[];var _a4=Array.isArray(dev.entries)?dev.entries:[];for(var e=0;e<_a4.length;e++){var _id=[];
var ws=Array.isArray(_a4[e].windows)?_a4[e].windows:[];for(var w=0;w<ws.length;w++)_id.push(ws[w].remainingPercent+'@'+ws[w].resetsAtMs);
_ic.push(_a4[e].key+':'+_a4[e].unavailableReason+':'+_id.join(','));}
_ib.push(dev.environmentId+'='+(dev.connected?'1':'0')+'/'+_ic.join(';'));}
_aH.push(String(Boolean(st.config.quotaGroupByDevice)));_aH.push(String(Boolean(st.quota.refreshing)));_aH.push(_ax.debugInfo||'');_aH.push(_ib.join('|'));return _aH.join('#');}
_aH.push(JSON.stringify(st.config),String(Boolean(st.ui.phraseEditorOpen)),String(Boolean(st.ui.backupOpen)),st.imgPreload.loadedUrls.size,st.imgPreload.blobUrls.size,
st.conn.openSockets.size,st.conn.phase,String(Boolean(st.wakeLock.active)),st.wakeLock.lastError||'',st.bgSync.syncedCount,st.radar.runningCount,String(Boolean(st.radar.attached)),
String(Boolean(st.quota.attached))
);return _aH.join('#');}
function $b(_gA){var $J=st.ui.drawerEl;if(!$J)return;$4();var _f_=_cj();if(!_gA){if(_f_===st.ui.lastRenderKey)return;
if(st.ui.drawerInteracting||Date.now()<st.ui.drawerScrollLockUntil){st.ui.pendingDrawerRender=true;_f();return;}
}
var _fx=st.ui.lastRenderedTab===st.ui.activeTab&&st.ui.lastRenderedFilter===st.ui.radarFilter;var _d0=_fx?($J.scrollTop||0):0;
var _cC=(_fx&&st.ui.listEl)?(st.ui.listEl.scrollTop||0):0;st.ui.lastRenderKey=_f_;st.ui.lastRenderedTab=st.ui.activeTab;st.ui.lastRenderedFilter=st.ui.radarFilter;
st.ui.pendingDrawerRender=false;st.ui.listEl=null;var _d1=$2();_h(st.ui.backdropEl,_d1);_h($J,_d1);$J.innerHTML='';var container=mk('div','t3f-dr-in','',$J);
var _g1=mk('div','t3f-hd','',container);var _eS=mk('div','t3f-hd-l','',_g1);mk('div','t3f-ht','T3 Code',_eS);mk('span','t3f-tag','iPad v2.2.3',_eS);
var _cU=mk('button','t3f-cls','',_g1);_cU.type='button';_cU.setAttribute('aria-label','关闭');
_cU.innerHTML='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
_cU.addEventListener('click',_Y);var _ck=st.radar.attentionCount+st.radar.runningCount+st.radar.completedCount;var _cD=_U(st.quota.snapshot);
var _hr=mk('div','t3f-tabs','',container);[['radar',_ck>0?('会话雷达 ('+_ck+')'):'会话雷达'],['quota',_cD>0?('设备额度 ('+_cD+')'):'设备额度'],['settings','功能设置']
].forEach(function(_ar){var tb=mk('button','t3f-tab'+(st.ui.activeTab===_ar[0]?' on':''),_ar[1],_hr);tb.type='button';tb.addEventListener('click',function(){st.ui.activeTab=_ar[0];
if(_ar[0]==='quota')$9(false);$b(true);});});if(st.ui.statusNotice)mk('div','t3f-note',st.ui.statusNotice,container);function $T(label,_gf,_hW,onClick){
var b=mk('button','t3f-fbtn'+(_hW?' pri':''));b.type='button';if(_gf)mk('span','t3f-icw','',b).innerHTML=_gf;mk('span','',label,b);b.addEventListener('click',onClick);return b;}
var _eE=(st.fullscreenStatus===true)?'退出全屏':((st.fullscreenStatus===false)?'Focus 全屏':'切换全屏');
var _fy='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
var _cl='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>';
if(st.ui.activeTab==='radar'){var _g2=mk('div','t3f-fgrid','',container);[['active','活跃 '+_ck],['attention','待处理 '+st.radar.attentionCount],
['running','运行中 '+st.radar.runningCount],['completed','完成 '+st.radar.completedCount],['all','全部 '+st.radar.totalCount]
].forEach(function(_ar){var fb=mk('button','t3f-fpill'+(st.ui.radarFilter===_ar[0]?' on':''),_ar[1],_g2);fb.type='button';fb.addEventListener('click',function(){
st.ui.radarFilter=_ar[0];$b(true);});});var _cV=mk('div','t3f-list','',container);st.ui.listEl=_cV;var _S=st.radar.threads.filter(function(item){var f=st.ui.radarFilter;
if(f==='active')return item.bucket==='attention'||item.bucket==='running'||item.bucket==='completed';if(f==='all')return true;return item.bucket===f;});if(!st.config.threadRadar){
mk('div','t3f-empty','会话雷达已关闭，请在「功能设置」中开启。',_cV);}else if(_S.length===0){mk('div','t3f-empty',st.radar.totalCount>0?'当前筛选暂无会话，可切到「全部」查看。':'暂未检测到会话数据（请确认页面已完成加载）。',_cV);}else{
for(var ti=0;ti<_S.length;ti++){(function(item,_eo,_hX){var _du=mk('button','t3f-rbtn'+(_hX?' div':''),'',_cV);_du.type='button';var dotColor=item.bucket==='attention'
?(item.reason==='failed'?'#EF4444':'#F59E0B')
:(item.bucket==='running'?'#3B82F6':(item.bucket==='completed'?'#22C55E':'#94A3B8'));mk('span','t3f-dot','',_du).style.background=dotColor;var _f$=mk('div','t3f-col','',_du);
var _g3=item.bucket==='idle'?'空闲':_b5(item.reason==='failed'?'failed':item.bucket,item.reason);var _hs=item.bucket==='attention'
?(item.reason==='failed'?'err':'warn')
:(item.bucket==='running'?'run':(item.bucket==='completed'?'ok':'idle'));var _cx=_bz(item.projectName);var _ga=mk('div','t3f-rhead','',_f$);
mk('div','t3f-rproj',_cx?String(item.projectName).trim():item.title,_ga);mk('span','t3f-rstat '+_hs,_g3,_ga);mk('div','t3f-rsub',_cx?item.title:'无项目',_f$);
if(_eo<5&&st.config.keyboardShortcuts)mk('span','t3f-hk','⌥'+(_eo+1),_du);_du.addEventListener('click',function(){_Y();_ai(item.environmentId||'',item.id);});
})(_S[ti],st.radar.threads.indexOf(_S[ti]),ti>0);}
}
var _d2=mk('div','t3f-acts','',container);_d2.appendChild($T(_eE,_fy,true,function(){$C(true);}));_d2.appendChild($T('测试提醒','',false,function(){api.testRadarAlert();
st.ui.statusNotice='已发出测试顶部提醒与状态检测';$b(true);}));_d2.appendChild($T('刷新',_cl,false,function(){$A();$q();}));}else if(st.ui.activeTab==='quota'){
var _ax=st.quota.snapshot||{updatedAtMs:0,debugInfo:'',devices:[]};var _ie=Date.now();var _if=mk('div','t3f-qtop','',container);
mk('div','t3f-qsum',formatQuotaSummaryLine(_ax,_ie),_if);var _hH=mk('div','t3f-qctrl','',_if);var _iB=mk('div','t3f-qseg','',_hH);
[[true,'按设备'],[false,'按 Agent']].forEach(function(_ar){var sb=mk('button','t3f-segb'+(st.config.quotaGroupByDevice===_ar[0]?' on':''),_ar[1],_iB);sb.type='button';
sb.addEventListener('click',function(){st.config.quotaGroupByDevice=_ar[0];$3(st.config);$b(true);});});var _gb=mk('button','t3f-eb',st.quota.refreshing?'刷新中...':'刷新',_hH);
_gb.type='button';_gb.addEventListener('click',function(){$9(true);});function _el(_s,pct){var cls=pct>50?'ok':(pct>=20?'warn':'bad');mk('span','t3f-qpill '+cls,'剩余 '+pct+'%',_s);}
function _aV(_s,title,_eX,_ha,windows,_dD,_hY){var blk=mk('div','t3f-qblk'+(_hY?' first':''),'',_s);var row=mk('div','t3f-qrow','',blk);var left=mk('div','t3f-col','',row);
mk('div','t3f-tt',title,left);if(_eX.length>0)mk('div','t3f-st',_eX.join(' · '),left);if(_ha>=0)_el(row,_ha);if(_dD&&_dD.length>0){var _hV=mk('div','t3f-qchips','',blk);
for(var ci=0;ci<_dD.length;ci++){mk('span','t3f-qchip',_dD[ci],_hV);}
}
for(var wi=0;wi<windows.length;wi++){var win=windows[wi];var _ig=mk('div','t3f-qwin','',blk);var _gc=mk('div','t3f-qwl','',_ig);
mk('span','',friendlyQuotaWindowLabel(win.kind,win.label,win.windowDurationMins),_gc);var cd=formatQuotaResetCountdown(win.resetsAtMs,_ie);
mk('span','',win.remainingPercent+'%'+(cd?(' · '+cd):''),_gc);var trk=mk('div','t3f-qtrk','',_ig);var bar=mk('div','t3f-qbar','',trk);
bar.style.width=Math.max(0,Math.min(100,win.remainingPercent))+'%';bar.style.background=win.remainingPercent>50?'#22C55E':(win.remainingPercent>=20?'#F59E0B':'#EF4444');}
}
function _aO(_s,_dv){var _dN=friendlyQuotaDriverName(_dv.driver,_dv.displayName);var msg=_dv.unavailableReason==='needs_usage_access'
?(_dN+'：需在电脑端 T3 Code 授权读取用量权限（Usage Access）')
:(_dN+'：读取失败'+(_dv.unavailableMessage?('（'+_dv.unavailableMessage+'）'):''));mk('div','t3f-qwarn',msg,_s);}
var _dB=Array.isArray(_ax.devices)?_ax.devices:[];if(_dB.length===0){var _eT=mk('div','t3f-card','',container);
mk('div','t3f-empty','暂未读取到设备额度，请确认已在桌面端 T3 Code 登录或配置 HTTP 额度源。',_eT);if(_ax.debugInfo)mk('div','t3f-qmuted','诊断：'+_ax.debugInfo,_eT);}else if(st.config.quotaGroupByDevice){
for(var di=0;di<_dB.length;di++){var dev=_dB[di];var _dC=mk('div','t3f-card','',container);var _gx=mk('div','t3f-qhd','',_dC);var _iC=mk('span','t3f-dot','',_gx);
_iC.style.background=dev.connected?'#22C55E':'#94A3B8';var _iD=mk('div','t3f-col','',_gx);mk('div','t3f-tt',dev.label||dev.environmentId,_iD);
mk('span','t3f-tag',dev.connected?'在线':'离线',_gx);var _gd=_dX(Array.isArray(dev.entries)?dev.entries:[]);var _cW=[];var _al=[];var _i=[];for(var ei=0;ei<_gd.length;ei++){
var ent=_gd[ei];if(ent.windows&&ent.windows.length>0)_cW.push(ent);else if(ent.unavailableReason==='source_error'||ent.unavailableReason==='needs_usage_access')_al.push(ent);
else _i.push(ent);}
if(_cW.length===0){for(var ni=0;ni<_al.length;ni++)_aO(_dC,_al[ni]);if(_al.length===0||_i.length>0){var _cE;if(!dev.connected&&!dev.configLoaded)_cE='设备当前未连接，暂无可展示的额度数据';
else if(!dev.configLoaded)_cE='正在等待该设备同步 Agent 配置…';else if(_i.length>0){var _fz=[];for(var mi=0;mi<_i.length;mi++){
var fn=friendlyQuotaDriverName(_i[mi].driver,_i[mi].displayName);if(_fz.indexOf(fn)===-1)_fz.push(fn);}
_cE='已启用 '+_fz.join(' · ')+'（暂未上报订阅剩余额度）';}else{_cE='该设备暂未配置或上报 Agent 额度';}
mk('div','t3f-qmuted',_cE,_dC);}
}else{for(var li=0;li<_cW.length;li++){var le=_cW[li];var _ih=friendlyQuotaDriverName(le.driver,le.displayName);var _e8=[];if(le.sourceLabel)_e8.push(le.sourceLabel);
if(le.plan)_e8.push(le.plan);if(le.accountHint)_e8.push(le.accountHint);_aV(_dC,_ih,_e8,_bC(le),le.windows,[],false);}
for(var ni2=0;ni2<_al.length;ni2++)_aO(_dC,_al[ni2]);if(_i.length>0){var _eF=[];for(var mi2=0;mi2<_i.length;mi2++){
var fn2=friendlyQuotaDriverName(_i[mi2].driver,_i[mi2].displayName);if(_eF.indexOf(fn2)===-1)_eF.push(fn2);}
mk('div','t3f-qmuted','无订阅额度上报：'+_eF.join(' · '),_dC);}
}
}
}else{var _cX=mergeQuotasByAgent(_ax);if(_cX.length===0){var _g4=mk('div','t3f-card','',container);mk('div','t3f-empty','当前所有在线设备均未上报实时剩余额度。',_g4);
if(_ax.debugInfo)mk('div','t3f-qmuted','诊断：'+_ax.debugInfo,_g4);}else{var _is=mk('div','t3f-card','',container);for(var ai=0;ai<_cX.length;ai++){var mg=_cX[ai];var _e9=[];
if(mg.sourceLabel)_e9.push(mg.sourceLabel);if(mg.plan)_e9.push(mg.plan);if(mg.accountHint)_e9.push(mg.accountHint);
_aV(_is,mg.title,_e9,mg.minRemainingPercent,mg.windows,mg.deviceLabels,ai===0);}
}
}
var _fA=mk('div','t3f-acts','',container);_fA.appendChild($T(_eE,_fy,true,function(){$C(true);}));_fA.appendChild($T(st.quota.refreshing?'刷新中...':'刷新额度',_cl,false,function(){
$9(true);}));}else{var _ht=mk('div','t3f-chips','',container);function _q(text,cls,dotColor){var _ex=mk('span','t3f-chip'+(cls?(' '+cls):''),'',_ht);
mk('span','t3f-cdot','',_ex).style.background=dotColor;mk('span','',text,_ex);}
var _c1=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(!st.config.bgThreadSync&&!st.config.threadRadar)_q('后台同步已关','','#94A3B8');
else if(_c1>0)_q('同步 · '+_c1+' 运行','b','#3B82F6');else if(st.bgSync.mounted||st.radar.attached)_q('雷达/同步就绪','g','#22C55E');else _q('等待挂载','a','#F59E0B');
if(!st.wakeLock.supported)_q('不支持亮屏锁','','#94A3B8');else if(st.config.wakeLockMode==='off')_q('亮屏锁关','','#94A3B8');else if(st.wakeLock.active)_q('亮屏生效','g','#22C55E');
else _q('亮屏待机','','#94A3B8');_q('图片 '+st.imgPreload.loadedUrls.size+' (缓存 '+st.imgPreload.blobUrls.size+')','','#94A3B8');
if(st.conn.openSockets.size>0)_q('WS 就绪 ('+st.conn.openSockets.size+')','g','#22C55E');else if(st.conn.phase==='reconnecting')_q('极速重连中','a','#F59E0B');
else _q('WS 待连接','','#94A3B8');function tog(_iG,title,_fe,_aB,key,div,fn,_fM,_gg){var row=mk('div','t3f-row'+(div?' div':''),'',_iG);var left=mk('div','t3f-col','',row);
mk('div','t3f-rt',title,left);mk('div','t3f-rd',_fe,left);if(_fM&&_gg){var eb=mk('button','t3f-eb',_fM,row);eb.type='button';eb.addEventListener('click',_gg);}
var sw=mk('button','t3f-sw'+(_aB?' on':''),'',row);sw.type='button';sw.setAttribute('role','switch');sw.setAttribute('aria-checked',_aB?'true':'false');
sw.setAttribute('aria-label',title);mk('span','t3f-thm','',sw);sw.addEventListener('click',function(){if(key){st.config[key]=!_aB;$3(st.config);}
if(fn)fn(!_aB);});}
mk('div','t3f-gh','后台与提醒',container);var _hI=mk('div','t3f-card','',container);[['切会话后台持续加载','切换对话时继续拉取运行结果',st.config.bgThreadSync,'bgThreadSync',_9,'',null],
['唤醒极速重连与假死断开','切回前台/切网时自动跳过退避并清理假死连接',st.config.fastReconnect,'fastReconnect',function(n){if(n)$V('settings');else $a();},'立即重连',function(){$V('manual');
st.ui.statusNotice='已触发极速重连与假死检测';$b(true);}],['多会话雷达与顶部提醒','后台待审批/完成/出错时顶部横幅提示',st.config.threadRadar&&st.config.radarAlerts,'',function(n){
st.config.threadRadar=n;st.config.radarAlerts=n;$3(st.config);_am();},'',null],['提醒提示音','状态变化弹出横幅时轻响提示',st.config.radarSound,'radarSound',$a,'',null]
].forEach(function(sp,idx){tog(_hI,sp[0],sp[1],sp[2],sp[3],idx>0,sp[4],sp[5],sp[6]);});var _ge=mk('div','t3f-row div','',_hI);var _fB=mk('div','t3f-col','',_ge);
mk('div','t3f-rt','亮屏防休眠',_fB);mk('div','t3f-rd',st.wakeLock.lastError?('受限: '+st.wakeLock.lastError):'运行自动亮屏，空闲30秒释放',_fB);var _g5=mk('div','t3f-seg','',_ge);
[['auto','自动'],['always','常亮'],['off','关闭']].forEach(function(_ar){var mb=mk('button','t3f-segb'+(st.config.wakeLockMode===_ar[0]?' on':''),_ar[1],_g5);mb.type='button';
mb.addEventListener('click',function(){st.config.wakeLockMode=_ar[0];$3(st.config);$i();$a();});});mk('div','t3f-gh','触控与阅读',container);var _hJ=mk('div','t3f-card','',container);
var _em=mk('div','t3f-c2','',_hJ);[['长按触发右键','侧栏长按 0.46s 菜单','longPressContextMenu',_E],['快捷短语栏','输入栏上方常用胶囊','quickPhrasesEnabled',function(){$s();$a();}],
['图片手势灯箱','双击/双指缩放与下滑关闭','imageLightbox',$a],['聊天图片预加载','后台预解析与缓存图片','imagePreload',_l],['回到底部按钮','上翻历史显示 ↓ 回底','scrollToBottomBtn',function(){$E();$a();}],
['长代码自动折叠','超过 18 行代码点击展开','codeBlockFold',function(){$E();$a();}],['外接键盘快捷键','⌥F全屏 ⌥M面板 ⌥1~5 ⌥↓','keyboardShortcuts',$a],
['Litong 浅色主题','侧栏按状态分色显示卡片','litongTheme',function(){_6();$a();}]
].forEach(function(sp,idx){tog(_em,sp[0],sp[1],st.config[sp[2]],sp[2],idx>=2,sp[3],idx===1?(st.ui.phraseEditorOpen?'收起':'管理'):'',idx===1?function(){
st.ui.phraseEditorOpen=!st.ui.phraseEditorOpen;$b(true);}:null);if(idx%2===1&&_em.lastChild)_em.lastChild.setAttribute('class',_em.lastChild.getAttribute('class')+' odd');});
if(st.ui.phraseEditorOpen){var pe=mk('div','t3f-pe','',_hJ);var _dD=mk('div','t3f-pwrap','',pe);(st.config.quickPhrases||[]).forEach(function(_it,_iH){
var pc=mk('span','t3f-pchip','',_dD);mk('span','',_it,pc);var del=mk('button','t3f-pdel','×',pc);del.type='button';_aW(del,'click',function(){
st.config.quickPhrases.splice(_iH,1);$3(st.config);$s();$b(true);});});var _fC=mk('div','t3f-prow','',pe);var inp=mk('input','t3f-inp','',_fC);inp.type='text';
inp.placeholder='新增常用指令...';var _g6=mk('button','t3f-ibtn pri','添加',_fC);_g6.type='button';_aW(_g6,'click',function(){var val=String(inp.value||'').trim().slice(0,80);
if(!val)return;if(st.config.quickPhrases.indexOf(val)===-1)st.config.quickPhrases.push(val);$3(st.config);$s();$b(true);});var _g7=mk('button','t3f-ibtn','默认',_fC);
_g7.type='button';_aW(_g7,'click',function(){st.config.quickPhrases=_3.slice();$3(st.config);$s();$b(true);});}
if(st.ui.backupOpen){var _ii=mk('div','t3f-bbox','',container);var bTa=mk('textarea','t3f-ta','',_ii);bTa.value=api.exportConfig();var _ij=mk('div','t3f-brow','',_ii);
_ij.appendChild($T('复制 JSON','',false,function(){try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(bTa.value);}catch(_){}
st.ui.statusNotice='配置 JSON 已尝试复制到剪贴板（也可全选文本框复制）';$b(true);}));_ij.appendChild($T('应用导入','',true,function(){
st.ui.statusNotice=api.importConfig(bTa.value)?'配置已导入并立即生效':'JSON 格式无效，未修改配置';$b(true);}));}
var _d3=mk('div','t3f-acts','',container);_d3.appendChild($T(_eE,_fy,true,function(){$C(true);}));_d3.appendChild($T('重新检测',_cl,false,function(){
st.ui.statusNotice='已刷新运行状态、设备额度与预加载队列';$A();$q();}));_d3.appendChild($T('备份/恢复','',false,function(){st.ui.backupOpen=!st.ui.backupOpen;$b(true);}));}
mk('div','t3f-hint','提示：拖拽悬浮胶囊贴左右边变竖排、贴上下边变横排 · 长按直接切换全屏 · 侧栏长按打开右键菜单',container);$J.appendChild(container);$J.scrollTop=_d0;if(st.ui.listEl&&_cC>0)st.ui.listEl.scrollTop=_cC;}
function _cY(){if(st.ui.drawerOpen||!doc.body)return;$4();st.ui.drawerOpen=true;st.ui.lastRenderKey='';st.ui.lastRenderedTab='';st.ui.lastRenderedFilter='';
st.ui.pendingDrawerRender=false;st.ui.drawerInteracting=false;st.ui.drawerScrollLockUntil=0;var _d1=$2();var _V=mk('div','t3f-bk');_V.setAttribute('data-t3-focus-ui','true');
_h(_V,_d1);_V.style.cssText='z-index:2147483645';_V.addEventListener('click',function(e){if(e.target===_V)_Y();});var $J=mk('div','t3f-dr','',_V);
$J.setAttribute('data-t3-focus-ui','true');_h($J,_d1);function _ca(){st.ui.drawerInteracting=true;st.ui.drawerScrollLockUntil=Date.now()+1200;}
function _bx(){st.ui.drawerScrollLockUntil=Date.now()+750;_f();}
function _aP(){st.ui.drawerInteracting=false;st.ui.drawerScrollLockUntil=Date.now()+700;_f();}
$J.addEventListener('touchstart',_ca,{capture:true,passive:true});$J.addEventListener('pointerdown',_ca,{capture:true,passive:true});
$J.addEventListener('touchmove',_bx,{capture:true,passive:true});$J.addEventListener('scroll',_bx,{capture:true,passive:true});
$J.addEventListener('wheel',_bx,{capture:true,passive:true});$J.addEventListener('touchend',_aP,{capture:true,passive:true});
$J.addEventListener('touchcancel',_aP,{capture:true,passive:true});$J.addEventListener('pointerup',_aP,{capture:true,passive:true});
$J.addEventListener('pointercancel',_aP,{capture:true,passive:true});doc.body.appendChild(_V);st.ui.backdropEl=_V;st.ui.drawerEl=$J;$b(true);var _eU=function(){
_V.style.opacity='1';$J.style.opacity='1';$J.style.transform='scale(1)';};if(typeof requestAnimationFrame==='function')requestAnimationFrame(_eU);else setTimeout(_eU,16);}
function $a(){_1();if(st.ui.drawerOpen)$b(false);}
function _ik(){_b3();$4();_6();_cT();_bG();_bU();_at();_bV();_E();_9();_am();_l();$s();$E();$i();setTimeout(function(){$q();},600);_aW(doc,'visibilitychange',function(){
if(doc.visibilityState==='visible'){$A();$q();}else{$e();$i();}
});_aW($c,'pageshow',function(){$A();$q();});_aW($c,'resize',function(){$y(false);});if($c.visualViewport&&typeof $c.visualViewport.addEventListener==='function'){
$c.visualViewport.addEventListener('resize',function(){$y(false);});}
_aW($c,'focus',$i);_aW($c,'online',function(){if(st.config.fastReconnect)$V('online');$A();$9(false);});_aW(doc,'pointerdown',function(){
if(st.config.wakeLockMode!=='off'&&!st.wakeLock.active)$i();},{passive:true});}
var api={getState:function(){return{config:Object.assign({},st.config,{quickPhrases:(st.config.quickPhrases||[]).slice()}),fab:{dockEdge:_z(st.config.fabDockEdge),
dockFraction:st.config.fabDockFraction,
orientation:(st.ui.fabWrap&&st.ui.fabWrap.getAttribute('data-t3-orient'))||((st.config.fabDockEdge==='left'||st.config.fabDockEdge==='right')?'v':'h')
},bgSync:{mounted:st.bgSync.mounted,syncedCount:st.bgSync.syncedCount,state:st.bgSync.state
},radar:{enabled:st.config.threadRadar,attached:st.radar.attached,source:st.radar.source,attentionCount:st.radar.attentionCount,runningCount:st.radar.runningCount,
completedCount:st.radar.completedCount,totalCount:st.radar.totalCount,alertCount:st.radar.alertCount,threads:st.radar.threads.slice()
},quota:{attached:st.quota.attached,refreshing:st.quota.refreshing,connectedDeviceCount:_aD(st.quota.snapshot),totalLiveQuotas:_U(st.quota.snapshot),
debugInfo:(st.quota.snapshot&&st.quota.snapshot.debugInfo)||'',devices:((st.quota.snapshot&&st.quota.snapshot.devices)||[]).slice()
},longPress:{enabled:st.config.longPressContextMenu,triggerCount:st.longPress.triggerCount,cssApplied:Boolean(doc.getElementById(_aT))
},wakeLock:{supported:st.wakeLock.supported,active:st.wakeLock.active,lastError:st.wakeLock.lastError,lastRecoveredAt:st.wakeLock.lastRecoveredAt
},imagePreload:{loadedCount:st.imgPreload.loadedUrls.size,pendingCount:_dG(),blobCachedCount:st.imgPreload.blobUrls.size
},lightbox:{open:st.lightbox.open,index:st.lightbox.index,scale:st.lightbox.scale
},scrollBtnVisible:st.scroll.visible,codeFoldCssApplied:Boolean(doc.getElementById(_a8)),litongThemeApplied:Boolean(doc.getElementById(_2)),fastReconnect:{
enabled:st.config.fastReconnect,wrapped:st.conn.wrapped,openCount:st.conn.openSockets.size,connectingCount:st.conn.connectingSockets.size,phase:st.conn.phase,
reconnectCount:st.conn.reconnectCount,zombieCuts:st.conn.zombieCuts
}
};},setConfig:function(_gD){if(_gD&&typeof _gD==='object'){_bL(st.config,_gD);$3(st.config);_6();_E();_9();_am();_l();$s();$E();$i();$y(false);$a();}
return api.getState();},toggleFullscreen:function(toast){return $C(toast);},recheckNow:function(){$A();$q();},refreshQuota:function(){return $9(true);},
preloadThreadImages:preloadThreadImages,openPanel:_cY,closePanel:_Y,openThread:_ai,insertPhrase:_bi,openLightbox:_bk,closeLightbox:closeLightbox,scrollToBottom:_an,
forceReconnect:$V,_test:{setConnDeps:function($n){if(!$n||typeof $n!=='object')return;if('catalog'in $n)st.conn.catalog=$n.catalog;
if('runAtomCommand'in $n)st.conn.runAtomCommand=$n.runAtomCommand;if('retryAtom'in $n)st.conn.retryAtom=$n.retryAtom;if('registry'in $n&&$n.registry)st.sharedRegistry=$n.registry;
},setQuotaDeps:function($n){if(!$n||typeof $n!=='object')return;st.quota.testHooksActive=true;if('registry'in $n&&$n.registry)st.sharedRegistry=$n.registry;
if('catalog'in $n)st.quota.catalog=$n.catalog;if('catalogValueAtom'in $n)st.quota.catalogValueAtom=$n.catalogValueAtom;
if('configAtomFactory'in $n)st.quota.configAtomFactory=$n.configAtomFactory;if('serverConfigsAtom'in $n)st.quota.serverConfigsAtom=$n.serverConfigsAtom;
if('presentationsWithProvidersAtom'in $n)st.quota.presentationsWithProvidersAtom=$n.presentationsWithProvidersAtom;
if('refreshProvidersCmd'in $n)st.quota.refreshProvidersCmd=$n.refreshProvidersCmd;if('runAtomCommand'in $n)st.quota.runAtomCommand=$n.runAtomCommand;
if(st.sharedRegistry)_m(st.sharedRegistry);$Z();$v();},setImageDeps:function($n){if(!$n||typeof $n!=='object')return;if('registry'in $n&&$n.registry)st.sharedRegistry=$n.registry;
if('assetsApi'in $n)st.imgPreload.assetsApi=$n.assetsApi;if('sessionStore'in $n)st.imgPreload.sessionStore=$n.sessionStore;
if('threadStore'in $n)st.imgPreload.threadStore=$n.threadStore;if('threadsAtom'in $n)st.imgPreload.threadsAtom=$n.threadsAtom;},snapFabToPoint:snapFabToPoint,
getQuotaHelpers:function(){return{inferQuotaAccountMeta:inferQuotaAccountMeta,friendlyQuotaDriverName:friendlyQuotaDriverName,friendlyQuotaWindowLabel:friendlyQuotaWindowLabel,
formatQuotaResetCountdown:formatQuotaResetCountdown,mergeQuotasByAgent:mergeQuotasByAgent,formatQuotaSummaryLine:formatQuotaSummaryLine,
scanExportsForQuotaConfigFactory:scanExportsForQuotaConfigFactory
};}
},testRadarAlert:function(){var target=st.radar.threads[0]||{id:'demo-thread',environmentId:'',title:'测试会话：等待你的审批确认',projectName:'T3 Code',reason:'approval'
};_ah(target,'attention');return true;},exportConfig:function(){return JSON.stringify(st.config,null,2);},importConfig:function(_eH){try{
var $h=(typeof _eH==='string')?JSON.parse(_eH):_eH;if(!$h||typeof $h!=='object')return false;api.setConfig($h);return true;}catch(_){return false;}
}
};$c.__t3IpadFocusSuite=api;if($c!==window)window.__t3IpadFocusSuite=api;if(doc.readyState==='loading'){doc.addEventListener('DOMContentLoaded',_ik,{once:true});}else{_ik();}
})();
