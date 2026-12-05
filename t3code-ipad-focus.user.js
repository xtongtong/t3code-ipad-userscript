// ==UserScript==
// @name T3 Code iPad Focus 增强套件
// @name:zh-CN T3 Code iPad Focus 增强套件
// @namespace https://app.t3.codes/
// @version 2.1.0
// @author T3 Code iPad
// @homepageURL https://github.com/xtongtong/t3code-ipad-userscript
// @downloadURL https://raw.githubusercontent.com/xtongtong/t3code-ipad-userscript/main/t3code-ipad-focus.user.js
// @updateURL https://raw.githubusercontent.com/xtongtong/t3code-ipad-userscript/main/t3code-ipad-focus.user.js
// @description iPad Focus 浏览器增强：切后台唤醒极速重连与假死断开、多会话雷达与顶部状态提醒、长按触发右键菜单、悬浮球长按切全屏、快捷短语工具栏、手势图片灯箱、回底按钮+长代码折叠、外接键盘快捷键、切会话后台持续拉流、防息屏与LitongTheme浅色卡片
// @match https://app.t3.codes/*
// @run-at document-idle
// @grant GM.setFullscreen
// @grant GM.getFullscreenStatus
// @grant GM_getValue
// @grant GM_setValue
// @grant unsafeWindow
// ==/UserScript==
(function(){'use strict';var $n=(typeof unsafeWindow!=='undefined'&&unsafeWindow)?unsafeWindow:window;if($n.__t3IpadFocusSuiteInstalled){return;}
$n.__t3IpadFocusSuiteInstalled=true;if($n!==window){window.__t3IpadFocusSuiteInstalled=true;}
var doc=typeof document!=='undefined'?document:(($n&&$n.document)||null);function _aP(v){return typeof v==='function';}
function _Z(t,ev,fn,o){if(t&&_aP(t.addEventListener))t.addEventListener(ev,fn,o);}
function ga(el,k){return(el&&_aP(el.getAttribute))?el.getAttribute(k):null;}
function pd(e){if(e&&_aP(e.preventDefault))e.preventDefault();}
function _cV(id,css,en){var p=doc&&(doc.head||doc.documentElement);if(!p)return;var ex=doc.getElementById(id);if(!en){if(ex&&ex.parentNode)ex.parentNode.removeChild(ex);return;}
if(!ex){ex=doc.createElement('style');ex.id=id;ex.textContent=css;p.appendChild(ex);}
else if(ex.textContent!==css)ex.textContent=css;}
var _9='t3_ipad_focus_suite_v1';var $8='t3-ipad-litong-css';var _C='t3-ipad-longpress-css';var _K='t3-ipad-codefold-css';var _cC='t3-ipad-ui-css';var _cf=460;var _a9=10;
var _cD=520;var _bK=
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
'nt;\n}\n\n@media (min-width: 640px) {\n  [data-model-picker-effort] {\n    width: 14.5rem !important;\n  }\n}\n';var $9=['继续','先分析原因，先别改代码','跑一下测试并修复报错','用中文简洁总结改动','提交代码并推送'
];var _bY={bgThreadSync:true,fastReconnect:true,threadRadar:true,radarAlerts:true,radarSound:false,longPressContextMenu:true,wakeLockMode:'auto',imagePreload:true,
imageLightbox:true,quickPhrasesEnabled:true,quickPhrasesCollapsed:false,quickPhrases:$9.slice(),scrollToBottomBtn:true,codeBlockFold:true,keyboardShortcuts:true,litongTheme:true,
fabBottomPx:128
};function _bA(_G){if(!Array.isArray(_G))return $9.slice();var out=[];for(var i=0;i<_G.length&&out.length<16;i++){var s=String(_G[i]||'').trim().slice(0,80);
if(s&&out.indexOf(s)===-1)out.push(s);}
return out;}
function _ab(target,$i){if(!$i||typeof $i!=='object')return;var _cl=['bgThreadSync','fastReconnect','threadRadar','radarAlerts','radarSound',
'longPressContextMenu','imagePreload','imageLightbox','quickPhrasesEnabled','quickPhrasesCollapsed','scrollToBottomBtn','codeBlockFold','keyboardShortcuts','litongTheme'
];for(var i=0;i<_cl.length;i++){var k=_cl[i];if(typeof $i[k]==='boolean')target[k]=$i[k];}
if($i.wakeLockMode==='auto'||$i.wakeLockMode==='always'||$i.wakeLockMode==='off'){target.wakeLockMode=$i.wakeLockMode;}
if(Array.isArray($i.quickPhrases)){target.quickPhrases=_bA($i.quickPhrases);}
if(typeof $i.fabBottomPx==='number'&&Number.isFinite($i.fabBottomPx)){target.fabBottomPx=$i.fabBottomPx;}
}
function _cW(){var _c6=Object.assign({},_bY,{quickPhrases:$9.slice()});try{var _cX=(typeof GM_getValue==='function')?GM_getValue(_9,null):null;
var raw=(typeof _cX==='string'&&_cX)?_cX:((typeof localStorage!=='undefined')?localStorage.getItem(_9):null
);if(raw)_ab(_c6,JSON.parse(raw));}catch(_){}
return _c6;}
function $F(cfg){var _cG=JSON.stringify(cfg);try{if(typeof localStorage!=='undefined')localStorage.setItem(_9,_cG);}catch(_){}
try{if(typeof GM_setValue==='function')GM_setValue(_9,_cG);}catch(_){}
}
var st={config:_cW(),sharedRegistry:null,bgSync:{mounted:false,syncedCount:0,state:'idle',unsub:null,timer:null,attempts:0,attaching:false
},radar:{attached:false,attaching:false,source:'',attempts:0,unsubs:[],threadsAtom:null,projectsAtom:null,hiddenKeysAtom:null,pendingAtom:null,pollTimer:null,retryTimer:null,
debounceTimer:null,seeded:false,seededAt:0,prevStates:Object.create(null),lastSnapshotKey:'',attentionCount:0,runningCount:0,completedCount:0,totalCount:0,threads:[],alertCount:0
},toast:{el:null,timer:null
},wakeLock:{supported:Boolean(typeof navigator!=='undefined'&&navigator.wakeLock&&typeof navigator.wakeLock.request==='function'),sentinel:null,requesting:false,active:false,
idleTimer:null,lastError:'',lastRecoveredAt:0
},imgPreload:{observer:null,scanTimer:null,initialScanTimer:null,domFlushTimer:null,seenResources:new Set(),seenUrls:new Set(),loadedUrls:new Set(),failedUrls:new Set(),
urlQueue:[],inflightUrls:0,resolveQueue:[],inflightResolves:0,warmRing:[],assetsApi:null,sessionStore:null,initPromise:null
},cssObserver:null,cssMoveWindowStart:0,cssMoveCount:0,fullscreenStatus:null,longPress:{installed:false,timer:null,pointerId:null,pointerType:'',rawTarget:null,target:null,
startX:0,startY:0,lastX:0,lastY:0,screenX:0,screenY:0,triggered:false,ignoringSyntheticCancel:false,dispatchingSynthetic:false,suppressTouchEndUntil:0,suppressClickUntil:0,
suppressNativeCtxUntil:0,triggerCount:0
},phrases:{barEl:null,observer:null,posTimer:null,lastPosKey:'',installedListeners:false
},lightbox:{open:false,installed:false,backdropEl:null,imgEl:null,infoEl:null,prevBtn:null,nextBtn:null,items:[],index:0,scale:1,tx:0,ty:0
},scroll:{installed:false,btnEl:null,container:null,visible:false
},codeFold:{installed:false,observer:null,scanTimer:null
},shortcutsInstalled:false,conn:{wrapped:false,openSockets:new Set(),connectingSockets:new Set(),tracked:new Set(),lastInboundAt:0,lastForceAt:0,phase:'idle',detail:'',
reconnectCount:0,zombieCuts:0,zombieTimer:null,handlesPromise:null,catalog:null,retryAtom:null,runAtomCommand:null
},ui:{fabWrap:null,circleBtn:null,dotEl:null,badgeEl:null,backdropEl:null,drawerEl:null,drawerOpen:false,activeTab:'radar',radarFilter:'active',phraseEditorOpen:false,
backupOpen:false,statusNotice:''
}
};var _cY=6500;function $0(v){return Boolean(v&&typeof v==='object'&&('read'in v||'init'in v||'_tag'in v||Array.isArray(v.label)));}
function $J(obj){return Boolean(obj&&typeof obj==='object'&&typeof obj.mount==='function'&&typeof obj.subscribe==='function'&&typeof obj.get==='function'&&obj.nodes instanceof Map
);}
function _a3(el){if(!el)return null;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];
if(k.indexOf('__reactContainer$')===0||k.indexOf('__reactFiber$')===0){return el[k];}
}
}catch(_){}
return null;}
function _v(){if(st.sharedRegistry&&$J(st.sharedRegistry))return st.sharedRegistry;var _c7=doc.getElementById('root')||doc.body;
var _b_=_a3(_c7)||(doc.body!==_c7?_a3(doc.body):null);if(!_b_)return null;var _ck=[_b_];var _cH=0;while(_ck.length>0&&_cH<_cY){var _H=_ck.pop();_cH+=1;if(!_H)continue;
if(_H.memoizedProps&&$J(_H.memoizedProps.value)){st.sharedRegistry=_H.memoizedProps.value;return st.sharedRegistry;}
var dep=_H.dependencies&&_H.dependencies.firstContext;while(dep){var ctx=dep.context;if(ctx){if($J(ctx._currentValue)){st.sharedRegistry=ctx._currentValue;return st.sharedRegistry;
}
if($J(ctx._currentValue2)){st.sharedRegistry=ctx._currentValue2;return st.sharedRegistry;}
}
dep=dep.next;}
if(_H.sibling)_ck.push(_H.sibling);if(_H.child)_ck.push(_H.child);}
return null;}
function $o(){var _ac=Object.create(null);var out=[];var _cm=location.origin+'/assets/';function _c8(raw){if(!raw||typeof raw!=='string')return;try{
var _ad=new URL(raw,location.origin).href;if(_ad.indexOf(_cm)!==0)return;var __=_ad.split('#')[0].split('?')[0];if(!__.endsWith('.js'))return;if(!_ac[_ad]){_ac[_ad]=true;
out.push(_ad);}
}catch(_){}
}
try{if(typeof performance!=='undefined'&&typeof performance.getEntriesByType==='function'){var entries=performance.getEntriesByType('resource')||[];
for(var i=0;i<entries.length;i++){_c8(entries[i]&&entries[i].name);}
}
}catch(_){}
try{var nodes=doc.querySelectorAll('link[rel="modulepreload"][href], script[src]');for(var j=0;j<nodes.length;j++){_c8(nodes[j].getAttribute('href')||nodes[j].getAttribute('src'));
}
}catch(_){}
return out;}
async function _L(url,_aB){try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++){var hit=_aB(mod[keys[k]]);if(hit)return hit;}
}catch(_){}
return null;}
async function $p($Q,_dq,_c3,_aB){var _w=Object.create(null);for(var i=0;i<$Q.length;i++){var u1=$Q[i];if(!_dq.test(u1))continue;_w[u1]=true;var h1=await _L(u1,_aB);
if(h1)return h1;}
var _cI=0;for(var j=0;j<$Q.length&&_cI<12;j++){var u2=$Q[j];if(_w[u2]||!_c3.test(u2))continue;_w[u2]=true;_cI+=1;var h2=await _L(u2,_aB);if(h2)return h2;}
return null;}
async function _e(_t){var reg=_v();if(reg)return reg;var $Q=_t||$o();reg=await $p($Q,/\/assets\/utils-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:main|index)[^/?#]*\.js(?:[?#]|$)/i,
function(v){if(v&&typeof v==='object'&&('_currentValue'in v||'_currentValue2'in v)){if($J(v._currentValue))return v._currentValue;if($J(v._currentValue2))return v._currentValue2;}
return null;}
);if(reg)st.sharedRegistry=reg;return reg;}
var _bu=35;function _ae(registry){if(!registry||!(registry.nodes instanceof Map))return null;var _bB=registry.nodes.keys();var _0;while(!(_0=_bB.next()).done){var atom=_0.value;
if(atom&&typeof atom==='object'&&Array.isArray(atom.label)&&atom.label[0]==='web-running-thread-keep-alive'){return atom;}
}
return null;}
function _a_(_cx){if(!_cx||typeof _cx.forEach!=='function')return 0;var _dG=0;try{_cx.forEach(function(_cy){if(_cy&&typeof _cy.size==='number')_dG+=_cy.size;});}catch(_){}
return _dG;}
async function _y(){var bg=st.bgSync;if(!st.config.bgThreadSync||bg.mounted||bg.attaching)return;bg.attaching=true;try{var _t=$o();var registry=await _e(_t);var atom=_ae(registry);
if(!atom){atom=await $p(_t,/\/assets\/entities-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:main|runtime|session|thread|store|app|index)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&Array.isArray(v.label)&&v.label[0]==='web-running-thread-keep-alive')?v:null;}
);}
if(!st.config.bgThreadSync||bg.mounted)return;if(registry&&atom){bg.unsub=registry.subscribe(atom,function(val){bg.syncedCount=_a_(val);bg.state='active';$d();$a();},
{immediate:true}
);bg.mounted=true;bg.state='active';bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
$d();$a();return;}
bg.state='waiting';$a();bg.attempts+=1;if(st.config.bgThreadSync&&!bg.mounted&&bg.attempts<_bu){if(bg.timer)clearTimeout(bg.timer);bg.timer=setTimeout(_y,bg.attempts<10?1200:3000);
}
}catch(_){bg.state='waiting';$a();}finally{bg.attaching=false;}
}
function $$(){var bg=st.bgSync;if(st.config.bgThreadSync){if(!bg.mounted){bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
_y();}else{$a();}
}else{if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
if(typeof bg.unsub==='function'){try{bg.unsub();}catch(_){}
}
bg.unsub=null;bg.mounted=false;bg.syncedCount=0;bg.state='disabled';$d();$a();}
}
var _aQ=30000;function _a(){if(st.wakeLock.idleTimer){clearTimeout(st.wakeLock.idleTimer);st.wakeLock.idleTimer=null;}
}
async function _M(){_a();var _du=st.wakeLock.sentinel;st.wakeLock.sentinel=null;st.wakeLock.active=false;if(_du&&typeof _du.release==='function'){
try{await _du.release();}catch(_){}
}
$a();}
async function _N(){if(!st.wakeLock.supported||st.wakeLock.sentinel||st.wakeLock.requesting)return;if(typeof document!=='undefined'&&doc.visibilityState==='hidden')return;
st.wakeLock.requesting=true;try{var sentinel=await navigator.wakeLock.request('screen');
if(st.config.wakeLockMode==='off'||(typeof document!=='undefined'&&doc.visibilityState==='hidden')){
if(sentinel&&typeof sentinel.release==='function'){try{await sentinel.release();}catch(_){}}
return;}
st.wakeLock.sentinel=sentinel;st.wakeLock.active=true;st.wakeLock.lastError='';if(sentinel&&typeof sentinel.addEventListener==='function'){
sentinel.addEventListener('release',function(){if(st.wakeLock.sentinel===sentinel){st.wakeLock.sentinel=null;st.wakeLock.active=false;$a();}
});}
$a();}catch(err){st.wakeLock.active=false;st.wakeLock.lastError=(err&&err.name)?err.name:'Blocked';$a();}finally{st.wakeLock.requesting=false;}
}
function $d(){var mode=st.config.wakeLockMode;var visible=(typeof document==='undefined')?true:(doc.visibilityState!=='hidden');if(!st.wakeLock.supported||mode==='off'||!visible){
_M();return;}
if(mode==='always'){_a();_N();return;}
var _cE=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(_cE>0){_a();_N();}else if(st.wakeLock.sentinel){if(!st.wakeLock.idleTimer){
st.wakeLock.idleTimer=setTimeout(function(){st.wakeLock.idleTimer=null;if(st.config.wakeLockMode==='auto'&&Math.max(st.bgSync.syncedCount,st.radar.runningCount)===0){_M();}
},_aQ);}
}
}
function $j(){st.wakeLock.lastRecoveredAt=Date.now();if(st.config.fastReconnect){$u('foreground');}
if(st.config.bgThreadSync){if(!st.bgSync.mounted){st.bgSync.attempts=0;_y();}else{$d();}
}
if(st.config.threadRadar){if(!st.radar.attached||st.radar.source!=='entities-visible'){st.radar.attempts=0;_F();}else{$k();}
}
if(st.config.imagePreload){_1();_b();}
if(st.config.litongTheme)$_();if(st.config.longPressContextMenu)_Q();if(st.config.quickPhrasesEnabled)$O();if(st.config.codeBlockFold){_8();_i();}
$a();}
var _as=3;var _a6=3;var _aH=240;var $M=180;var $A=40;var _cg=40;var _aR=3500;var _a$=15000;var _bC=20000;function _aS(_aO,_cz){while(_aO.size>_cz){
var _c9=_aO.values().next().value;if(_c9===undefined)break;_aO.delete(_c9);}
}
function _q(_aO,url,_cz){_aO.add(url);_aS(_aO,_cz);}
function _bv(){var ip=st.imgPreload;return ip.urlQueue.length+ip.inflightUrls+ip.resolveQueue.length+ip.inflightResolves;}
function _af(url){return typeof url==='string'&&(/^https?:\/\//i.test(url)||/^blob:/i.test(url));}
function _7(img){var ip=st.imgPreload;var src=img.currentSrc||img.src||'';if(_af(src)){_q(ip.loadedUrls,src,$M);ip.seenUrls.add(src);_aS(ip.seenUrls,$M);}
if(!img.dataset.t3Decoded){img.dataset.t3Decoded='1';if(typeof img.decode==='function')img.decode().catch(function(){});}
$a();}
function _1(){var ip=st.imgPreload;ip.domFlushTimer=null;if(!st.config.imagePreload)return;try{
var _ag=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img, [role="dialog"] img');
if(!_ag||_ag.length===0)_ag=doc.querySelectorAll('img');for(var i=0;i<_ag.length;i++){var img=_ag[i];
if(!img||(img.closest&&(img.closest('[data-slot="sidebar"]')||img.closest('[data-t3-focus-ui]'))))continue;if(img.getAttribute('loading')==='lazy'||img.loading==='lazy'){try{
img.loading='eager';img.setAttribute('loading','eager');}catch(_){}
}
if(img.complete&&img.naturalWidth>0){_7(img);}else if(img.src&&!img.dataset.t3Tracked){img.dataset.t3Tracked='1';(function(target){target.addEventListener('load',function(){
if(st.config.imagePreload)_7(target);},{once:true});})(img);}
}
}catch(_){}
}
function _ba(){var ip=st.imgPreload;if(!st.config.imagePreload||ip.domFlushTimer)return;ip.domFlushTimer=setTimeout(_1,120);}
function _a7(){var ip=st.imgPreload;if(ip.observer||typeof MutationObserver==='undefined'||!doc.body)return;ip.observer=new MutationObserver(_ba);ip.observer.observe(doc.body,{
childList:true,subtree:true,attributes:true,attributeFilter:['src','loading']
});}
function _bb(){var ip=st.imgPreload;if(ip.observer){try{ip.observer.disconnect();}catch(_){}
ip.observer=null;}
if(ip.domFlushTimer){clearTimeout(ip.domFlushTimer);ip.domFlushTimer=null;}
}
async function _bc(){var ip=st.imgPreload;if(st.sharedRegistry&&ip.assetsApi&&ip.sessionStore)return true;if(ip.initPromise)return ip.initPromise;ip.initPromise=(async function(){
try{var _t=$o();var reg=await _e(_t);if(!ip.assetsApi){ip.assetsApi=await $p(_t,/\/assets\/themePalette-[^/?#]+\.js(?:[?#]|$)/i,
/\/assets\/(?:main|ChatMarkdown|ThreadRouteView|ReadOnlyThreadTimeline|utils)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.createUrl==='function'&&typeof v.createUrls==='function')?v:null;}
);}
if(!ip.sessionStore){ip.sessionStore=await $p(_t,/\/assets\/session-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:runtime|themePalette|main|entities)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.preparedConnectionValueAtom==='function'&&typeof v.sessionStateAtom==='function')?v:null;}
);}
return Boolean(reg&&ip.assetsApi);}catch(_){return false;}finally{ip.initPromise=null;}
})();return ip.initPromise;}
function _av(url){var ip=st.imgPreload;if(!st.config.imagePreload||!_af(url))return;if(ip.seenUrls.has(url)||ip.loadedUrls.has(url)||ip.failedUrls.has(url))return;
_q(ip.seenUrls,url,$M);ip.urlQueue.push(url);_bd();}
function _bd(){var ip=st.imgPreload;while(st.config.imagePreload&&ip.inflightUrls<_a6&&ip.urlQueue.length>0){var url=ip.urlQueue.shift();
if(!url||ip.loadedUrls.has(url)||ip.failedUrls.has(url))continue;ip.inflightUrls+=1;(function(_bp){var _cJ=false;var img=new Image();img.decoding='async';
var _c_=setTimeout(function(){_cn(false);},_bC);function _cn(ok){if(_cJ)return;_cJ=true;clearTimeout(_c_);ip.inflightUrls=Math.max(0,ip.inflightUrls-1);if(ok){
_q(ip.loadedUrls,_bp,$M);if(typeof img.decode==='function')img.decode().catch(function(){});ip.warmRing.push(img);while(ip.warmRing.length>_cg)ip.warmRing.shift();}else{
_q(ip.failedUrls,_bp,$M);try{img.src='';}catch(_){}
}
$a();_bd();}
img.addEventListener('load',function(){_cn(true);},{once:true});img.addEventListener('error',function(){_cn(false);},{once:true});img.src=_bp;})(url);}
}
function _bZ(environmentId){var reg=st.sharedRegistry;var ip=st.imgPreload;if(reg&&ip.sessionStore&&typeof ip.sessionStore.preparedConnectionValueAtom==='function'){try{
var conn=reg.get(ip.sessionStore.preparedConnectionValueAtom(environmentId));if(conn&&conn._tag==='Some'&&conn.value&&typeof conn.value.httpBaseUrl==='string'){
return conn.value.httpBaseUrl;}
}catch(_){}
}
if(reg&&reg.nodes instanceof Map){var _bB=reg.nodes.values();var _0;while(!(_0=_bB.next()).done){var _ah=_0.value;
var lbl=_ah&&_ah.atom&&Array.isArray(_ah.atom.label)?_ah.atom.label[0]:'';if(typeof lbl==='string'&&lbl.indexOf('preparedConnection')!==-1&&lbl.indexOf(environmentId)!==-1){
var v=_ah._value;var _O=v&&v._tag==='Success'?v.value:v;if(_O&&_O._tag==='Some'&&_O.value&&typeof _O.value.httpBaseUrl==='string'){return _O.value.httpBaseUrl;}
}
}
}
return null;}
function _bD(envId,res){if(!res)return'';if(res._tag==='attachment')return envId+'|att|'+res.attachmentId;
if(res._tag==='media-file')return envId+'|mf|'+(res.threadId||'')+'|'+(res.path||'');return envId+'|'+JSON.stringify(res);}
function _o(envId,resource){var ip=st.imgPreload;if(!st.config.imagePreload||!envId||!resource)return;var key=_bD(envId,resource);if(!key||ip.seenResources.has(key))return;
ip.seenResources.add(key);_aS(ip.seenResources,_aH);ip.resolveQueue.push({envId:envId,resource:resource});_ai();}
function _ai(){var ip=st.imgPreload;var reg=st.sharedRegistry;while(st.config.imagePreload&&ip.inflightResolves<_as&&ip.resolveQueue.length>0){var job=ip.resolveQueue.shift();
if(!job||!reg||!ip.assetsApi)continue;ip.inflightResolves+=1;(function(_dD){var done=false;var unsub=null;var _dO=setTimeout(_E,_a$);function _E(){if(done)return;done=true;
clearTimeout(_dO);if(typeof unsub==='function'){try{unsub();}catch(_){}
}
ip.inflightResolves=Math.max(0,ip.inflightResolves-1);_ai();}
try{var _dP=ip.assetsApi.createUrl({environmentId:_dD.envId,input:{resource:_dD.resource}
});unsub=reg.subscribe(_dP,function(res){if(!res)return;if(res._tag==='Success'&&res.value&&typeof res.value.relativeUrl==='string'){var rel=res.value.relativeUrl;var _I=null;
if(/^https?:\/\//i.test(rel)){_I=rel;}else{var _cK=_bZ(_dD.envId);if(_cK){try{_I=new URL(rel,_cK).toString();}catch(_){}
}
}
_E();if(_I)_av(_I);}else if(res._tag==='Failure'){_E();}
},{immediate:true});}catch(_){_E();}
})(job);}
}
function _at(rawTarget){if(!rawTarget)return null;var __=rawTarget.trim().replace(/^<|>$/g,'');if(!__||/^(?:data:|blob:|#)/i.test(__))return null;try{__=decodeURI(__);}catch(_){}
if(/^https?:\/\//i.test(__))return{kind:'url',value:__};var _cL=__.split('#')[0].split('?')[0];if(!/\.(?:png|jpe?g|webp|gif|bmp|avif|svg)$/i.test(_cL))return null;var $Z=_cL;
if(/^file:\/\/\/[a-zA-Z]:[\\/]/.test($Z)){$Z=$Z.slice('file:///'.length);}else if(/^file:\/\//i.test($Z)){$Z=$Z.slice('file://'.length);}
return $Z?{kind:'path',value:$Z}:null;}
function $G(markdown,envId,threadId,$K){if(typeof markdown!=='string'||markdown.indexOf('![')===-1)return;
var _dQ=/!\[[^\]]*\]\((?:<([^>]+)>|([^)\s]+))(?:\s+(?:"[^"]*"|'[^']*'))?\)/g;var _b0=[];var m;while((m=_dQ.exec(markdown))!==null)_b0.push(m[1]||m[2]);
for(var i=_b0.length-1;i>=0&&$K.count<$A;i--){var $i=_at(_b0[i]);if(!$i)continue;$K.count+=1;if($i.kind==='url')_av($i.value);
else _o(envId,{_tag:'media-file',threadId:threadId,path:$i.value});}
}
function _k(attachments,envId,$K){if(!Array.isArray(attachments)||attachments.length===0)return;for(var i=attachments.length-1;i>=0&&$K.count<$A;i--){var att=attachments[i];
if(!att||att.type!=='image'||!att.id)continue;$K.count+=1;_o(envId,{_tag:'attachment',attachmentId:att.id});}
}
async function _b(){if(!st.config.imagePreload)return;var _d4=await _bc();var reg=st.sharedRegistry;if(!st.config.imagePreload||!_d4||!reg||!(reg.nodes instanceof Map))return;
var _c$='environment-thread-state:';var _bB=reg.nodes.values();var _0;while(!(_0=_bB.next()).done){var _ah=_0.value;
var lbl=_ah&&_ah.atom&&Array.isArray(_ah.atom.label)?_ah.atom.label[0]:'';if(typeof lbl!=='string'||lbl.indexOf(_c$)!==0)continue;var _dv=lbl.slice(_c$.length);
var sep=_dv.indexOf('\u0000');if(sep<=0)continue;var envId=_dv.slice(0,sep);var threadId=_dv.slice(sep+1);if(!envId||!threadId)continue;var val=_ah._value;
if(val&&val._tag==='Success')val=val.value;if(!val||!val.data||val.data._tag!=='Some'||!val.data.value)continue;var _u=val.data.value;var $K={count:0};
if(Array.isArray(_u.visibleTurnItems)){for(var vi=_u.visibleTurnItems.length-1;vi>=0&&$K.count<$A;vi--){var _bL=_u.visibleTurnItems[vi];var item=_bL&&_bL.item?_bL.item:_bL;
if(!item)continue;_k(item.attachments,envId,$K);if(typeof item.text==='string')$G(item.text,envId,threadId,$K);
if(typeof item.markdown==='string')$G(item.markdown,envId,threadId,$K);}
}
if(Array.isArray(_u.messages)){for(var mi=_u.messages.length-1;mi>=0&&$K.count<$A;mi--){var msg=_u.messages[mi];if(!msg)continue;_k(msg.attachments,envId,$K);
if(typeof msg.text==='string')$G(msg.text,envId,threadId,$K);}
}
}
}
function $N(){var ip=st.imgPreload;if(st.config.imagePreload){_a7();_1();if(!ip.initialScanTimer){ip.initialScanTimer=setTimeout(function(){ip.initialScanTimer=null;_b();},800);}
if(!ip.scanTimer){ip.scanTimer=setInterval(_b,_aR);}
}else{_bb();if(ip.initialScanTimer){clearTimeout(ip.initialScanTimer);ip.initialScanTimer=null;}
if(ip.scanTimer){clearInterval(ip.scanTimer);ip.scanTimer=null;}
ip.urlQueue.length=0;ip.resolveQueue.length=0;ip.warmRing.length=0;}
$a();}
var _dW=['[data-t3-focus-ui="true"]{','--a:rgba(255,255,255,0.94);--b:rgba(15,23,42,0.08);--c:0 22px 54px rgba(15,23,42,0.16),0 2px 10px rgba(15,23,42,0.06);',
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
'.t3f-fab{right:6px;width:48px;height:48px;z-index:2147483640;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none;}',
'.t3f-fab-btn{width:38px;height:38px;border-radius:999px;border:1px solid rgba(255,255,255,0.42);background:rgba(24,24,27,0.82);padding:0;margin:0;}',
'.t3f-fab-dot{width:10px;height:10px;border-radius:999px;background:#9CA3AF;display:block;}',
'.t3f-fab-badge{position:absolute;top:1px;right:1px;min-width:18px;height:18px;padding:0 5px;border-radius:999px;',
'border:1px solid rgba(255,255,255,0.9);background:#3B82F6;color:#FFF;font-size:10px;font-weight:700;line-height:16px;text-align:center;display:none;pointer-events:none;}',
'.t3f-bk{inset:0;padding:16px;background:var(--d);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);transition:opacity 160ms ease;opacity:0;}',
'.t3f-dr{width:min(512px,calc(100vw - 24px));max-height:calc(100vh - 32px);overflow-y:auto;-webkit-overflow-scrolling:touch;border-radius:18px;',
'background:var(--a);border:1px solid var(--b);box-shadow:var(--c);color:var(--h);transition:transform 180ms cubic-bezier(0.2,0.8,0.2,1),opacity 160ms ease;transform:scale(0.96);opacity:0;}',
'.t3f-dr-in{padding:12px 15px 11px;}.t3f-hd{justify-content:space-between;gap:10px;margin-bottom:8px;}.t3f-hd-l{gap:7px;min-width:0;}',
'.t3f-ht{font-size:15.5px;font-weight:700;letter-spacing:-0.01em;color:var(--h);}',
'.t3f-tag{font-size:10.5px;font-weight:600;padding:1px 7px;border-radius:999px;line-height:1.4;background:var(--q);color:var(--r);border:1px solid var(--s);}',
'.t3f-cls{width:28px;height:28px;border-radius:999px;border:none;display:inline-flex;flex-shrink:0;background:var(--o);color:var(--i);}',
'.t3f-tabs{display:grid;grid-template-columns:1fr 1fr;padding:3px;border-radius:11px;gap:3px;margin-bottom:8px;background:var(--m);border:1px solid var(--g);}',
'.t3f-tab{border:none;border-radius:8px;padding:6px 10px;font-size:12.5px;transition:all 150ms ease;background:transparent;color:var(--i);font-weight:500;}',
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
'.t3f-brow{display:flex;gap:6px;margin-top:6px;}.t3f-hint{margin-top:9px;text-align:center;font-size:10.5px;line-height:1.35;color:var(--j);}'
].join('');function $x(){_cV(_cC,_dW,true);}
function $H(el,_bG){if(el)el.setAttribute('data-t3-dark',_bG?'1':'0');return el;}
function mk(tag,cls,txt,_P){var el=doc.createElement(tag);if(cls)el.setAttribute('class',cls);if(txt!==undefined&&txt!==null)el.textContent=txt;if(_P)_P.appendChild(el);return el;}
function $_(){var _P=doc.head||doc.documentElement;if(!_P)return;var $D=doc.getElementById($8);if(!st.config.litongTheme){if($D&&$D.parentNode)$D.parentNode.removeChild($D);
if(st.cssObserver){try{st.cssObserver.disconnect();}catch(_){}
st.cssObserver=null;}
return;}
if(!$D){$D=doc.createElement('style');$D.id=$8;}
if($D.textContent!==_bK)$D.textContent=_bK;if($D.parentNode!==_P||_P.lastElementChild!==$D){_P.appendChild($D);}
if(!st.cssObserver&&typeof MutationObserver!=='undefined'){st.cssObserver=new MutationObserver(function(){if(!st.config.litongTheme)return;var cur=doc.getElementById($8);
var p=doc.head||doc.documentElement;if(!cur||!p||p.lastElementChild===cur)return;var now=Date.now();if(now-st.cssMoveWindowStart>1000){st.cssMoveWindowStart=now;st.cssMoveCount=0;}
if(st.cssMoveCount>=8)return;st.cssMoveCount+=1;p.appendChild(cur);});st.cssObserver.observe(_P,{childList:true});}
}
var _b1=['[data-slot="sidebar"] [data-sidebar-row],','[data-slot="sidebar"] [data-sidebar-row] *:not(input):not(textarea):not([contenteditable="true"]),',
'[data-slot="sidebar"] [role="option"],','[data-slot="sidebar"] [role="option"] *:not(input):not(textarea):not([contenteditable="true"]) {',
'  -webkit-touch-callout: none !important;','  -webkit-user-select: none !important;','  user-select: none !important;','}','[data-slot="sidebar"] input,',
'[data-slot="sidebar"] textarea,','[data-slot="sidebar"] [contenteditable="true"] {','  -webkit-touch-callout: default !important;','  -webkit-user-select: text !important;',
'  user-select: text !important;','}'
].join('\n');function _Q(){_cV(_C,_b1,st.config.longPressContextMenu);}
function _r(e){return(e&&typeof e.pointerId==='number')?e.pointerId:0;}
function _aI(el){if(!el||el.nodeType!==1)return false;var tag=el.tagName?el.tagName.toUpperCase():'';if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return true;
if(el.isContentEditable)return true;if(typeof el.getAttribute==='function'){var ce=el.getAttribute('contenteditable');if(ce===''||ce==='true'||ce==='plaintext-only')return true;}
return false;}
function _aw(el){if(!el||el.nodeType!==1)return false;if(typeof el.getAttribute==='function'){if(el.getAttribute('data-t3-focus-ui')==='true')return true;
if(el.getAttribute('role')==='menu')return true;}
if(el.classList&&typeof el.classList.contains==='function'&&el.classList.contains('dropdown-glass')){return true;}
return false;}
function _co(el){var cur=(el&&el.nodeType===3)?el.parentNode:el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('.dropdown-glass, [role="menu"]'))return true;
}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(_aw(cur)&&(!cur.getAttribute||cur.getAttribute('data-t3-focus-ui')!=='true'))return true;cur=cur.parentNode;}
return false;}
function _2(el){if(!el)return false;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];if(k.indexOf('__reactProps$')===0){var _dH=el[k];
if(_dH&&typeof _dH.onContextMenu==='function')return true;}
}
}catch(_){}
return false;}
function _bM(el){var cur=el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('[data-slot="sidebar"]'))return true;}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(typeof cur.getAttribute==='function'&&cur.getAttribute('data-slot')==='sidebar')return true;cur=cur.parentNode;}
return false;}
function _aJ(_dr){var el=_dr;if(el&&el.nodeType===3)el=el.parentNode;if(!el||el.nodeType!==1)return null;var _aT=el;while(_aT&&_aT!==document&&_aT!==doc.documentElement){
if(_aI(_aT)||_aw(_aT))return null;_aT=_aT.parentNode;}
var cur=el;while(cur&&cur!==document&&cur!==doc.body&&cur!==doc.documentElement&&cur.id!=='root'){if(typeof cur.oncontextmenu==='function')return cur;if(_2(cur))return cur;
if(typeof cur.getAttribute==='function'){if(cur.getAttribute('data-sidebar-row')!==null)return cur;if(cur.getAttribute('role')==='option'&&_bM(cur))return cur;
if(cur.getAttribute('data-thread-item')!==null||cur.getAttribute('data-testid')==='sidebar-project-folder'){if(typeof cur.querySelector==='function'){
var row=cur.querySelector('[data-sidebar-row]');if(row)return row;}
}
}
cur=cur.parentNode;}
return null;}
function _D(x,y){if(!document||!doc.body||typeof doc.createElement!=='function')return;try{$x();var _R=mk('div','t3f-ripple');_R.setAttribute('data-t3-focus-ui','true');
_R.style.cssText='left:'+Math.round(x-20)+'px;top:'+Math.round(y-20)+'px;';doc.body.appendChild(_R);var _cM=function(){_R.style.transform='scale(1.15)';_R.style.opacity='0';};
if(typeof requestAnimationFrame==='function')requestAnimationFrame(_cM);else setTimeout(_cM,16);setTimeout(function(){if(_R.parentNode)_R.parentNode.removeChild(_R);},260);
}catch(_){}
}
function $b(){var lp=st.longPress;if(lp.timer){clearTimeout(lp.timer);lp.timer=null;}
lp.pointerId=null;lp.rawTarget=null;lp.target=null;}
function _S(){var lp=st.longPress;lp.timer=null;if(!st.config.longPressContextMenu||!lp.target||lp.target.isConnected===false){$b();return;}
var target=lp.target;var rawTarget=(lp.rawTarget&&lp.rawTarget.isConnected!==false)?lp.rawTarget:target;var _d5=(lp.pointerId!==null)?lp.pointerId:0;
var _dR=lp.pointerType||'touch';var clientX=lp.lastX;var clientY=lp.lastY;var screenX=lp.screenX;var screenY=lp.screenY;lp.triggered=true;lp.suppressNativeCtxUntil=Date.now()+900;
if(typeof PointerEvent==='function'&&rawTarget&&typeof rawTarget.dispatchEvent==='function'){lp.ignoringSyntheticCancel=true;try{
rawTarget.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,cancelable:true,composed:true,pointerId:_d5,pointerType:_dR,isPrimary:true
}));}catch(_){}finally{lp.ignoringSyntheticCancel=false;}
}
try{var sel=(typeof window.getSelection==='function')?window.getSelection():null;if(sel&&sel.rangeCount>0&&typeof sel.removeAllRanges==='function')sel.removeAllRanges();}catch(_){}
var _bN=false;lp.dispatchingSynthetic=true;try{var _bO=null;if(typeof MouseEvent==='function'){_bO=new MouseEvent('contextmenu',{bubbles:true,cancelable:true,composed:true,view:$n,
button:2,buttons:2,clientX:clientX,clientY:clientY,screenX:screenX,screenY:screenY
});}else if(document&&typeof doc.createEvent==='function'){_bO=doc.createEvent('MouseEvents');_bO.initMouseEvent('contextmenu',true,true,$n,0,screenX,screenY,clientX,clientY,
false,false,false,false,2,null
);}
if(_bO&&typeof target.dispatchEvent==='function'){target.dispatchEvent(_bO);_bN=true;}
}catch(_){}finally{lp.dispatchingSynthetic=false;}
if(_bN){lp.triggerCount+=1;_D(clientX,clientY);try{if(typeof navigator!=='undefined'&&typeof navigator.vibrate==='function')navigator.vibrate(15);}catch(_){}
$a();}
}
function _$(){var lp=st.longPress;if(lp.installed||typeof window==='undefined'||typeof window.addEventListener!=='function')return;lp.installed=true;
window.addEventListener('pointerdown',function(e){if(!st.config.longPressContextMenu)return;if(e.isPrimary===false){$b();return;}
lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;$b();if(e.pointerType==='mouse')return;
if(typeof e.button==='number'&&e.button!==0)return;var target=_aJ(e.target);if(!target)return;lp.pointerId=_r(e);lp.pointerType=e.pointerType||'touch';
lp.rawTarget=(e.target&&e.target.nodeType===3)?e.target.parentNode:e.target;lp.target=target;lp.startX=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:0;
lp.startY=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:0;lp.lastX=lp.startX;lp.lastY=lp.startY;
lp.screenX=(typeof e.screenX==='number'&&Number.isFinite(e.screenX))?e.screenX:lp.startX;lp.screenY=(typeof e.screenY==='number'&&Number.isFinite(e.screenY))?e.screenY:lp.startY;
lp.timer=setTimeout(_S,_cf);},true);window.addEventListener('pointermove',function(e){if(!lp.timer||_r(e)!==lp.pointerId)return;
var cx=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:lp.lastX;var cy=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:lp.lastY;lp.lastX=cx;
lp.lastY=cy;if(typeof e.screenX==='number'&&Number.isFinite(e.screenX))lp.screenX=e.screenX;if(typeof e.screenY==='number'&&Number.isFinite(e.screenY))lp.screenY=e.screenY;
if(Math.hypot(cx-lp.startX,cy-lp.startY)>_a9)$b();},true);window.addEventListener('pointerup',function(e){if(lp.pointerId===null||_r(e)!==lp.pointerId)return;if(lp.triggered){
if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$b();},true);window.addEventListener('pointercancel',function(e){if(lp.ignoringSyntheticCancel)return;if(lp.pointerId===null||_r(e)!==lp.pointerId)return;if(lp.triggered){
lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$b();},true);window.addEventListener('touchstart',function(e){if(!st.config.longPressContextMenu)return;if(e.touches&&e.touches.length>1)$b();else if(!lp.triggered){
lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
},{capture:true,passive:true});window.addEventListener('touchend',function(e){if(!st.config.longPressContextMenu)return;if(lp.triggered||Date.now()<lp.suppressTouchEndUntil){
if(e.cancelable!==false&&typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=0;}
},{capture:true,passive:false});window.addEventListener('scroll',function(){if(lp.timer)$b();},{capture:true,passive:true});window.addEventListener('contextmenu',function(e){
if(!lp.dispatchingSynthetic&&(lp.triggered||Date.now()<lp.suppressNativeCtxUntil)){if(typeof e.preventDefault==='function')e.preventDefault();
if(typeof e.stopPropagation==='function')e.stopPropagation();if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();}
},true);['click','mousedown','mouseup'].forEach(function(_ds){window.addEventListener(_ds,function(e){if(Date.now()<lp.suppressClickUntil&&!_co(e.target)){
if(typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();
if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();if(_ds==='click')lp.suppressClickUntil=0;}
},true);});}
function $T(){var lp=st.longPress;_Q();if(!st.config.longPressContextMenu){$b();lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
$a();}
var _ch=2500;var _aj=2000;var _be=35;function $y(v){if(typeof v==='number')return Number.isFinite(v)?v:0;if(typeof v==='string'){var _bq=v.trim();if(!_bq)return 0;
if(/^\d+$/.test(_bq)){var num=Number(_bq);return Number.isFinite(num)?num:0;}
var $i=Date.parse(_bq);return Number.isFinite($i)?$i:0;}
return 0;}
function _bf(raw){if(!raw||typeof raw!=='object')return'';if(raw.latestRun&&typeof raw.latestRun==='object'){return String(raw.latestRun.runId||raw.latestRun.id||'');}
return String(raw.latestRunId||raw.runId||'');}
function _b2(raw,pendingCount){var completedAtMs=0,runStatus='';
function res(b,r,k,ls){return{bucket:b,reason:r||'',attentionKey:k||'',completedAtMs:completedAtMs,latestRunStatus:ls!==undefined?ls:runStatus};}
if(!raw||typeof raw!=='object')return res('idle');var rt=(raw.runtime&&typeof raw.runtime==='object')?raw.runtime:null;var rts=String((rt&&rt.status)||'').toLowerCase();
var _d_=String((rt&&rt.lastErrorClass)||'').toLowerCase();var lt=(raw.latestRun&&typeof raw.latestRun==='object')?raw.latestRun:null;
runStatus=String((lt&&(lt.status||lt.state||lt.phase))||raw.runStatus||raw.status||raw.phase||'').toLowerCase();var runId=_bf(raw);
completedAtMs=Math.max($y(lt&&lt.completedAt),$y(raw.completedAt));var _aK=$y(raw.lastVisitedAt);
var _d$=completedAtMs>0&&runStatus!=='interrupted'&&runStatus!=='cancelled'&&(_aK<=0||completedAtMs>_aK);
var _dw=runStatus==='failed'&&(_aK<=0||completedAtMs<=0||completedAtMs>_aK);var _ea=String(raw.attentionReason||raw.blockedReason||raw.error||'').toLowerCase();
var _aL=Number(pendingCount||raw.pendingRequestCount||raw.pendingApprovalCount||0);if(Array.isArray(raw.pendingRequests))_aL=Math.max(_aL,raw.pendingRequests.length);
if(Array.isArray(raw.pendingApprovals))_aL=Math.max(_aL,raw.pendingApprovals.length);var sub=String(raw.pendingSubagentRequest||'').toLowerCase();
if(raw.hasPendingApprovals===true||sub==='approval'||raw.needsApproval===true||runStatus==='approval'||runStatus==='needs_approval'||_aL>0)return res('attention','approval','approval:'+(runId||_aL||'1'));
if(raw.hasPendingUserInput===true||sub==='user_input'||raw.needsInput===true||runStatus==='input'||runStatus==='needs_input'||(!rt&&!lt&&String(raw.status||'').toLowerCase()==='waiting'))return res('attention','input','input:'+(runId||'1'));
if(Number(raw.pendingGuestMessageCount||0)>0||runStatus==='request')return res('attention','request','request:'+Number(raw.pendingGuestMessageCount||1));
if((rts==='failed'&&_d_==='usage_limit')||runStatus==='limited')return res('attention','limited','limited:'+(runId||'1'));
if(rts==='failed'||raw.hasError===true||_ea==='failed'||(/^(?:failed|error|errored)$/.test(runStatus)&&(_dw||!rt)))return res('attention','failed','failed:'+(runId||completedAtMs||'1'));
if(/^(?:preparing|queued|starting|running|waiting)$/.test(rts)||/^(?:preparing|queued|starting|running|working|waiting_for_children)$/.test(runStatus)||raw.isRunning===true||raw.running===true)
return res('running',(rts==='running'&&raw.blockedOnThreadWait===true)?'waiting':(rts||runStatus||'running'));
if(!raw.hasPendingUserInput&&raw.interactionMode==='plan'&&raw.hasActionableProposedPlan===true)return res('attention','plan','plan:'+(runId||'1'));
if((runStatus==='completed'&&_d$)||(completedAtMs===0&&_aK===0&&/^(?:completed|done|succeeded)$/.test(runStatus))||raw.unread===true||raw.hasUnread===true||Number(raw.unreadCount||0)>0)return res('completed','completed','',runStatus||'completed');
return res('idle');}
function _aM(envId,threadId){if(envId&&threadId)return'/'+encodeURIComponent(envId)+'/'+encodeURIComponent(threadId);if(threadId)return'/'+encodeURIComponent(threadId);return'';}
function $6(val){if(!val)return[];if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;if(!val)return[];if(Array.isArray(val))return val;
if(typeof Symbol!=='undefined'&&Symbol.iterator&&typeof val[Symbol.iterator]==='function'){var _b3=[];try{for(var $B of val){
if(Array.isArray($B)&&$B.length===2&&$B[1]&&typeof $B[1]==='object')_b3.push($B[1]);else _b3.push($B);}
return _b3;}catch(_){}
}
if(val instanceof Map||(typeof val.forEach==='function'&&typeof val.size==='number')){var arr=[];val.forEach(function(item){arr.push(item);});return arr;}
if(typeof val==='object')return Object.keys(val).map(function(k){return val[k];});return[];}
function _b4(val){var set=Object.create(null);if(!val)return set;if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;try{
if(val&&typeof val.forEach==='function')val.forEach(function(k){set[String(k)]=true;});else if(Array.isArray(val)){for(var i=0;i<val.length;i++)set[String(val[i])]=true;}
}catch(_){}
return set;}
function $U(item){if(!item||typeof item!=='object'||typeof item.id!=='string')return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item||'cwd'in item)return true;if((typeof item.title==='string'||typeof item.name==='string')&&
!('projectId'in item)&&!('latestRun'in item)&&!('runtime'in item)&&!('archivedAt'in item)&&!('threadId'in item)&&!('status'in item)&&!('isRunning'in item)
)return true;return false;}
function _aU(item){if(!item||typeof item!=='object')return false;if($U(item))return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item)return false;var _d6=typeof item.id==='string'||typeof item.threadId==='string';
if(!_d6)return false;return('projectId'in item||'latestRun'in item||'runtime'in item||'hasPendingApprovals'in item||'hasPendingUserInput'in item||'archivedAt'in item||
'lastVisitedAt'in item||'pendingGuestMessageCount'in item||'status'in item||'phase'in item||'isRunning'in item||'unread'in item||'hasUnread'in item||'unreadCount'in item
);}
function $1(registry,atom,$E){try{var val=registry.get(atom);var entries=$6(val);if(entries.length===0)return;var _cZ=entries[0];if(!$E.projectsAtom&&$U(_cZ)){$E.projectsAtom=atom;
return;}
if(!$E.threadsAtom&&_aU(_cZ)){$E.threadsAtom=atom;if(!$E.source)$E.source='duck-node';return;}
if(!$E.pendingAtom&&val instanceof Map&&entries.length>0&&Array.isArray(_cZ)){$E.pendingAtom=atom;}
}catch(_){}
}
function _aV($w,$E){if(!$w||typeof $w!=='object')return;if('visibleThreadShellsAtom'in $w&&$0($w.visibleThreadShellsAtom)){$E.threadsAtom=$w.visibleThreadShellsAtom;
$E.source='entities-visible';}else if('threadShellsAtom'in $w&&$0($w.threadShellsAtom)&&$E.source!=='entities-visible'){$E.threadsAtom=$w.threadShellsAtom;$E.source='entities-all';
}
if('projectsAtom'in $w&&$0($w.projectsAtom))$E.projectsAtom=$w.projectsAtom;if('hiddenThreadKeysAtom'in $w&&$0($w.hiddenThreadKeysAtom))$E.hiddenKeysAtom=$w.hiddenThreadKeysAtom;}
async function _bg(registry,$Q){var _J={threadsAtom:null,projectsAtom:null,hiddenKeysAtom:null,pendingAtom:null,source:''};var _c0=/\/assets\/entities-[^/?#]+\.js(?:[?#]|$)/i;
for(var i=0;i<$Q.length;i++){var url=$Q[i];if(!_c0.test(url))continue;try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++)_aV(mod[keys[k]],_J);
if(!_J.threadsAtom||!_J.projectsAtom){for(var j=0;j<keys.length;j++){var _bE=mod[keys[j]];if($0(_bE))$1(registry,_bE,_J);else if(_bE&&typeof _bE==='object'){
var _b5=Object.keys(_bE);for(var s=0;s<_b5.length;s++){if($0(_bE[_b5[s]]))$1(registry,_bE[_b5[s]],_J);}
}
}
}
}catch(_){}
}
if(_J.threadsAtom&&_J.projectsAtom)return _J;if(registry&&registry.nodes instanceof Map){registry.nodes.forEach(function(_,_cS){if($0(_cS))$1(registry,_cS,_J);});}
return _J;}
function _aC(){var items=[];try{var _br=doc.querySelectorAll('a[href]');var _ac=Object.create(null);for(var i=0;i<_br.length;i++){var a=_br[i];var href=a.getAttribute('href')||'';
var m=href.match(/^\/([^/?#]+)\/([^/?#]+)(?:[?#]|$)/);if(!m)continue;var envId=decodeURIComponent(m[1]);var threadId=decodeURIComponent(m[2]);
if(envId==='assets'||envId==='settings'||envId==='api')continue;var key=envId+':'+threadId;if(_ac[key])continue;_ac[key]=true;
var title=(a.textContent||'').replace(/\s+/g,' ').trim();if(!title)continue;var cls=(a.className||'')+' '+(a.innerHTML||'');var bucket='idle';var reason='';
if(/animate-spin|spinner|running|text-sky-|bg-sky-/i.test(cls)){bucket='running';reason='running';}
else if(/failed|destructive|error|red-|amber-|approval|waiting/i.test(cls)){bucket='attention';reason=/failed|error|red-/i.test(cls)?'failed':'input';}
items.push({id:threadId,environmentId:envId,title:title.slice(0,80),projectName:'',bucket:bucket,reason:reason,attentionKey:bucket==='attention'?(reason+':dom'):'',
completedAtMs:0,latestRunStatus:'',routePath:'/'+m[1]+'/'+m[2],updatedAt:Date.now()-i*1000,runId:''
});}
}catch(_){}
return items;}
function $V($4,_h,$z,_cj){var _z=Object.create(null);for(var p=0;p<_h.length;p++){var _u=_h[p];if(_u&&typeof _u.id==='string'){var _cp=String(_u.title||_u.name||'').trim();if(_cp){
_z[_u.id]=_cp;if(_u.environmentId)_z[String(_u.environmentId)+':'+_u.id]=_cp;}
}
}
var _bh=_b4(_cj);var _3=Object.create(null);if($z instanceof Map){$z.forEach(function(val,key){var count=Array.isArray(val)?val.length:Number(val||0);
if(key&&count>0)_3[String(key)]=count;});}else if($z&&typeof $z==='object'){Object.keys($z).forEach(function(key){
var count=Array.isArray($z[key])?$z[key].length:Number($z[key]||0);if(count>0)_3[String(key)]=count;});}
var $R=[];for(var i=0;i<$4.length;i++){var t=$4[i];if(!t||typeof t!=='object'||$U(t))continue;if(t.archived===true||t.deleted===true)continue;
if(t.archivedAt!==null&&t.archivedAt!==undefined&&t.archivedAt!=='')continue;var id=String(t.id||t.threadId||'');if(!id)continue;var envId=String(t.environmentId||t.envId||'');
if(_bh[envId+'\u0000'+id]||_bh[envId+':'+id]||_bh[id])continue;var _bP=String(t.projectId||'');var title=String(t.title||t.name||'未命名会话').trim();var cls=_b2(t,_3[id]||0);
var updatedAt=Math.max($y(t.updatedAt),$y(t.lastActivityAt),$y(t.latestUserMessageAt),$y(t.latestRun&&(t.latestRun.completedAt||t.latestRun.startedAt||t.latestRun.requestedAt)),
$y(t.runtime&&t.runtime.updatedAt),$y(t.createdAt),0
);var _dx=String(t.projectName||(_bP&&envId&&_z[envId+':'+_bP])||(_bP&&_z[_bP])||''
);$R.push({id:id,environmentId:envId,title:title.slice(0,96),projectName:_dx.slice(0,48),bucket:cls.bucket,reason:cls.reason,attentionKey:cls.attentionKey,
completedAtMs:cls.completedAtMs,latestRunStatus:cls.latestRunStatus,routePath:_aM(envId,id),updatedAt:updatedAt,runId:_bf(t)
});}
var _bQ={attention:0,running:1,completed:2,idle:3};$R.sort(function(a,b){var wa=_bQ[a.bucket]!==undefined?_bQ[a.bucket]:4;var wb=_bQ[b.bucket]!==undefined?_bQ[b.bucket]:4;
if(wa!==wb)return wa-wb;return(b.updatedAt||0)-(a.updatedAt||0);});var attentionCount=0;var runningCount=0;var completedCount=0;for(var n=0;n<$R.length;n++){
if($R[n].bucket==='attention')attentionCount+=1;else if($R[n].bucket==='running')runningCount+=1;else if($R[n].bucket==='completed')completedCount+=1;}
return{attentionCount:attentionCount,runningCount:runningCount,completedCount:completedCount,totalCount:$R.length,threads:$R.slice(0,40)
};}
function _b6(kind){if(!st.config.radarSound)return;try{var Ctx=$n.AudioContext||$n.webkitAudioContext||(typeof AudioContext!=='undefined'?AudioContext:null);if(!Ctx)return;
var ctx=new Ctx();var now=ctx.currentTime;var _dI=(kind==='failed')?[520,420]:(kind==='attention'?[660,880]:[587,784]);for(var i=0;i<_dI.length;i++){var osc=ctx.createOscillator();
var gain=ctx.createGain();osc.type='sine';osc.frequency.value=_dI[i];var t0=now+i*0.11;gain.gain.setValueAtTime(0.0001,t0);gain.gain.exponentialRampToValueAtTime(0.08,t0+0.02);
gain.gain.exponentialRampToValueAtTime(0.0001,t0+0.14);osc.connect(gain);gain.connect(ctx.destination);osc.start(t0);osc.stop(t0+0.16);}
setTimeout(function(){try{ctx.close();}catch(_){}},600);}catch(_){}
}
function _ak(){if(st.toast.timer){clearTimeout(st.toast.timer);st.toast.timer=null;}
if(st.toast.el&&st.toast.el.parentNode){st.toast.el.parentNode.removeChild(st.toast.el);}
st.toast.el=null;}
function _aN(_aG){if(!document||!doc.body||typeof doc.createElement!=='function')return;$x();_ak();var box=mk('div','t3f-toast');box.setAttribute('data-t3-focus-ui','true');
$H(box,$L());if(_aG.onClick)box.style.cursor='pointer';var dot=mk('span','t3f-dot','',box);dot.style.background=_aG.dotColor||'#3B82F6';var _cN=mk('div','t3f-col','',box);
mk('div','t3f-tt',_aG.title||'',_cN);if(_aG.sub)mk('div','t3f-st',_aG.sub,_cN);if(_aG.actionLabel)mk('span','t3f-tact',_aG.actionLabel,box);if(_aG.onClick){
box.addEventListener('click',function(){var fn=_aG.onClick;_ak();fn();});}
doc.body.appendChild(box);st.toast.el=box;st.toast.timer=setTimeout(_ak,_aG.durationMs||4800);}
function _4(text,_dE){var dot=_dE==='error'?'#EF4444':(_dE==='amber'?'#F59E0B':(_dE==='green'?'#22C55E':'#3B82F6'));_aN({title:text,dotColor:dot,durationMs:2400});}
function _ax(kind,reason){if(reason==='approval')return'待审批';if(reason==='input')return'待输入';if(reason==='plan')return'方案待确认';if(reason==='request')return'有新消息';
if(reason==='limited')return'额度受限';if(kind==='failed'||reason==='failed')return'执行出错';if(kind==='completed')return'已完成';if(reason==='waiting')return'等待中';return'运行中';}
function _f(item,kind){st.radar.alertCount+=1;var _da=_ax(kind,item&&item.reason);var dotColor=(kind==='failed')?'#EF4444':(kind==='completed'?'#22C55E':'#F59E0B');_b6(kind);_aN({
dotColor:dotColor,title:'['+_da+'] '+((item&&item.title)||'会话状态更新'),sub:(item&&item.projectName)?(item.projectName+' · 点击立即切换'):'点击立即切换至此会话',actionLabel:'切换',durationMs:4800,
onClick:function(){if(item&&item.id)_g(item.environmentId||'',item.id);}
});}
function _g(environmentId,threadId){var env=String(environmentId||'').trim();var tid=String(threadId||'').trim();if(!tid)return false;try{
var _dy=doc.querySelectorAll('[data-sidebar-row]');for(var r=0;r<_dy.length;r++){var _db=_dy[r].getAttribute('data-sidebar-row')||'';if(_db===tid||_db.indexOf(tid)!==-1){
_dy[r].click();return true;}
}
var _br=doc.querySelectorAll('a[href]');for(var i=0;i<_br.length;i++){var href=_br[i].getAttribute('href')||'';
if(href.indexOf('/'+tid)!==-1&&(!env||href.indexOf('/'+env+'/')!==-1)){_br[i].click();return true;}
}
}catch(_){}
var path=_aM(env,tid);try{if(typeof history!=='undefined'&&typeof history.pushState==='function'){history.pushState({},'',path);
if(typeof PopStateEvent==='function')window.dispatchEvent(new PopStateEvent('popstate',{state:{}}));else window.dispatchEvent(new Event('popstate'));setTimeout(function(){
if(location.pathname.indexOf(tid)===-1)location.assign(location.origin+path);},250);return true;}
}catch(_){}
try{location.assign(location.origin+path);}catch(_){}
return true;}
function _aD(threads){if(!threads||threads.length===0)return;var r=st.radar;var now=Date.now();var _bR=Object.create(null);var _ay=!r.seeded;if(_ay){r.seeded=true;r.seededAt=now;}
var _cF=_ay||(now-r.seededAt)<_aj;var _eb=(typeof document==='undefined')?true:(doc.visibilityState!=='hidden');for(var i=0;i<threads.length;i++){var item=threads[i];
var key=(item.environmentId||'')+'::'+item.id;_bR[key]={bucket:item.bucket,reason:item.reason,runId:item.runId||'',
completedAtMs:item.completedAtMs||0,attentionKey:item.attentionKey||''
};if(_cF||!st.config.radarAlerts)continue;var _dS=Boolean(_eb&&typeof location==='object'&&location.pathname&&location.pathname.indexOf('/'+item.id)!==-1);if(_dS)continue;
var _c1=r.prevStates[key];if(!_c1){if(item.attentionKey)_f(item,item.reason==='failed'?'failed':'attention');continue;}
if((_c1.bucket==='running'&&item.bucket==='completed')||(item.completedAtMs>0&&item.completedAtMs>(_c1.completedAtMs||0)&&item.latestRunStatus==='completed')
){_f(item,'completed');}else if(item.attentionKey&&_c1.attentionKey!==item.attentionKey){_f(item,item.reason==='failed'?'failed':'attention');}
}
r.prevStates=_bR;}
function $k(){var r=st.radar;if(!st.config.threadRadar)return;var $C=null;if(st.sharedRegistry&&r.threadsAtom){try{var $4=$6(st.sharedRegistry.get(r.threadsAtom));
var _h=r.projectsAtom?$6(st.sharedRegistry.get(r.projectsAtom)):[];var _dc=r.hiddenKeysAtom?st.sharedRegistry.get(r.hiddenKeysAtom):null;
var $z=r.pendingAtom?st.sharedRegistry.get(r.pendingAtom):null;if($4.length>0||r.source==='entities-visible'||r.source==='entities-all'){$C=$V($4,_h,$z,_dc);}
}catch(_){}
}
if(!$C){$C=$V(_aC(),[],null,null);}
r.attentionCount=$C.attentionCount;r.runningCount=$C.runningCount;r.completedCount=$C.completedCount;r.totalCount=$C.totalCount;r.threads=$C.threads;_aD($C.threads);$d();var _cO=[
$C.attentionCount,$C.runningCount,$C.completedCount,$C.totalCount,$C.threads.slice(0,8).map(function(x){return x.id+':'+x.bucket+':'+x.reason;}).join('|')
].join('#');if(_cO!==r.lastSnapshotKey){r.lastSnapshotKey=_cO;$a();}else{$7();}
}
function $2(){var r=st.radar;if(r.debounceTimer)return;r.debounceTimer=setTimeout(function(){r.debounceTimer=null;$k();},220);}
async function _F(){var r=st.radar;if(!st.config.threadRadar||r.attaching)return;if(r.attached&&r.source==='entities-visible')return;r.attaching=true;try{var _t=$o();
var registry=await _e(_t);if(!st.config.threadRadar)return;if(registry){var _s=await _bg(registry,_t);if(_s.threadsAtom&&(!r.attached||_s.threadsAtom!==r.threadsAtom)){
for(var u=0;u<r.unsubs.length;u++){try{r.unsubs[u]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=_s.threadsAtom;r.projectsAtom=_s.projectsAtom;r.hiddenKeysAtom=_s.hiddenKeysAtom;r.pendingAtom=_s.pendingAtom;r.source=_s.source;r.attached=true;
r.attempts=0;try{r.unsubs.push(registry.subscribe(_s.threadsAtom,$2));}catch(_){}
if(_s.projectsAtom){try{r.unsubs.push(registry.subscribe(_s.projectsAtom,$2));}catch(_){}
}
if(_s.pendingAtom){try{r.unsubs.push(registry.subscribe(_s.pendingAtom,$2));}catch(_){}
}
$k();return;}
}
}catch(_){}finally{r.attaching=false;}
r.attempts+=1;$k();if(st.config.threadRadar&&r.attempts<_be&&(!r.attached||r.source!=='entities-visible')){if(r.retryTimer)clearTimeout(r.retryTimer);
r.retryTimer=setTimeout(_F,1500);}
}
function _l(){var r=st.radar;if(st.config.threadRadar){if(!r.pollTimer){r.pollTimer=setInterval(function(){if(st.config.threadRadar)$k();},_ch);}
if(!r.attached||r.source!=='entities-visible'){r.attempts=0;_F();}else{$k();}
}else{if(r.pollTimer){clearInterval(r.pollTimer);r.pollTimer=null;}
if(r.retryTimer){clearTimeout(r.retryTimer);r.retryTimer=null;}
if(r.debounceTimer){clearTimeout(r.debounceTimer);r.debounceTimer=null;}
for(var i=0;i<r.unsubs.length;i++){try{r.unsubs[i]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=null;r.projectsAtom=null;r.hiddenKeysAtom=null;r.pendingAtom=null;r.attached=false;r.attentionCount=0;r.runningCount=0;r.completedCount=0;r.totalCount=0;
r.threads=[];$d();$a();}
}
function _T(){var _b$=['[data-testid="composer-editor"]','[data-workspace-area="composer"] [contenteditable="true"]','[data-chat-composer-overlay="true"] [contenteditable="true"]',
'[data-workspace-area="composer"] textarea','[data-chat-composer-overlay="true"] textarea','main .ProseMirror[contenteditable="true"]',
'main [contenteditable="true"][role="textbox"]','main textarea','[contenteditable="true"][role="textbox"]'
];for(var i=0;i<_b$.length;i++){try{var _G=doc.querySelectorAll(_b$[i]);for(var j=0;j<_G.length;j++){var el=_G[j];if(!el||(el.closest&&el.closest('[data-t3-focus-ui]')))continue;
var $s=typeof el.getBoundingClientRect==='function'?el.getBoundingClientRect():null;if(!$s||$s.height===0||($s.width>0&&$s.height>0))return el;}
}catch(_){}
}
var active=doc.activeElement;if(active&&(active.tagName==='TEXTAREA'||active.isContentEditable)&&(!active.closest||!active.closest('[data-t3-focus-ui]'))){return active;}
return null;}
function _a8(el,text){try{el.focus();}catch(_){}
var value=typeof el.value==='string'?el.value:'';var start=typeof el.selectionStart==='number'?el.selectionStart:value.length;
var end=typeof el.selectionEnd==='number'?el.selectionEnd:value.length;var next=value.slice(0,start)+text+value.slice(end);try{
var _dJ=el.tagName==='INPUT'?window.HTMLInputElement.prototype:window.HTMLTextAreaElement.prototype;var _cq=_dJ?Object.getOwnPropertyDescriptor(_dJ,'value'):null;
if(_cq&&typeof _cq.set==='function')_cq.set.call(el,next);else el.value=next;}catch(_){el.value=next;}
try{el.setSelectionRange(start+text.length,start+text.length);}catch(_){}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){try{el.dispatchEvent(new Event('input',{bubbles:true}));}catch(_){}
}
try{el.dispatchEvent(new Event('change',{bubbles:true}));}catch(_){}
return true;}
function _aa(el,text){try{el.focus({preventScroll:true});}catch(_){try{el.focus();}catch(_){}}
var sel=typeof window.getSelection==='function'?window.getSelection():null;if(sel&&typeof doc.createRange==='function'){try{
var _dX=sel.rangeCount>0&&typeof el.contains==='function'&&el.contains(sel.getRangeAt(0).commonAncestorContainer);if(!_dX){var r=doc.createRange();r.selectNodeContents(el);
r.collapse(false);sel.removeAllRanges();sel.addRange(r);}
}catch(_){}
}
var _aW=false;try{if(typeof doc.execCommand==='function')_aW=Boolean(doc.execCommand('insertText',false,text));}catch(_){}
if(!_aW&&typeof DataTransfer==='function'&&typeof ClipboardEvent==='function'){try{var dt=new DataTransfer();dt.setData('text/plain',text);
el.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:dt}));_aW=true;}catch(_){}
}
if(!_aW){try{if(typeof doc.createTextNode==='function'){var _bs=sel&&sel.rangeCount>0?sel.getRangeAt(0):null;var tn=doc.createTextNode(text);if(_bs){_bs.deleteContents();
_bs.insertNode(tn);_bs.setStartAfter(tn);_bs.collapse(true);sel.removeAllRanges();sel.addRange(_bs);}else{el.appendChild(tn);}
}else{el.textContent=(el.textContent||'')+text;}
}catch(_){el.textContent=(el.textContent||'')+text;}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){}
}
return true;}
function _U(_b8){var text=typeof _b8==='string'?_b8:String(_b8||'');if(!text)return false;var el=_T();if(!el){_4('未找到当前输入框','amber');return false;}
if(el.tagName==='TEXTAREA'||el.tagName==='INPUT')return _a8(el,text);return _aa(el,text);}
function $O(){var bar=st.phrases.barEl;if(!bar)return;if(!st.config.quickPhrasesEnabled){bar.style.display='none';return;}
var _cr=_T();if(!_cr){bar.style.display='none';return;}
var _bi=null;try{_bi=doc.querySelector('[data-chat-composer-overlay="true"], [data-workspace-area="composer"]')||_cr;}catch(_){_bi=_cr;}
var $s=(_bi&&typeof _bi.getBoundingClientRect==='function')?_bi.getBoundingClientRect():null;var vw=window.innerWidth||1024;var vh=window.innerHeight||768;
var _V=st.config.quickPhrasesCollapsed;if($s&&$s.height>0&&$s.width>0){var _dz=Math.max(8,Math.round(vh-$s.top+6));var _dd=Math.max(10,Math.round($s.left+8));
var _ec=Math.max(180,Math.min(vw-_dd-62,Math.round($s.width-16)));bar.style.left=_dd+'px';bar.style.bottom=_dz+'px';bar.style.maxWidth=_V?'none':(_ec+'px');}else{
bar.style.left='16px';bar.style.bottom='84px';bar.style.maxWidth=_V?'none':'calc(100vw - 84px)';}
bar.style.display='flex';}
function $m(){if(!st.config.quickPhrasesEnabled||st.phrases.posTimer)return;st.phrases.posTimer=setTimeout(function(){st.phrases.posTimer=null;$O();},80);}
function $W(){var qp=st.phrases;if(!document||!doc.body)return;if(!st.config.quickPhrasesEnabled){if(qp.barEl&&qp.barEl.parentNode)qp.barEl.parentNode.removeChild(qp.barEl);
qp.barEl=null;return;}
$x();var bar=qp.barEl;if(!bar){bar=mk('div','t3f-qp');bar.id='t3-ipad-quick-phrases';bar.setAttribute('data-t3-focus-ui','true');doc.body.appendChild(bar);qp.barEl=bar;}
$H(bar,$L());var _V=st.config.quickPhrasesCollapsed;bar.innerHTML='';var _bj=mk('button','t3f-qptog',_V?'短语 ›':'短语 ‹',bar);_bj.type='button';
_bj.addEventListener('pointerdown',function(e){if(e&&e.preventDefault)e.preventDefault();});_bj.addEventListener('click',function(){
st.config.quickPhrasesCollapsed=!st.config.quickPhrasesCollapsed;$F(st.config);$W();$a();});if(!_V){var _G=st.config.quickPhrases||[];for(var i=0;i<_G.length;i++){(function(_dt){
var _b7=mk('button','t3f-qpchip',_dt,bar);_b7.type='button';_b7.addEventListener('pointerdown',function(e){if(e&&e.preventDefault)e.preventDefault();});
_b7.addEventListener('click',function(){_U(_dt);});})(_G[i]);}
}
$O();}
function $f(){var qp=st.phrases;if(st.config.quickPhrasesEnabled){if(!qp.installedListeners&&typeof window!=='undefined'&&typeof window.addEventListener==='function'){
qp.installedListeners=true;window.addEventListener('resize',$m,{passive:true});
if(typeof window.visualViewport!=='undefined'&&window.visualViewport&&typeof window.visualViewport.addEventListener==='function'){
window.visualViewport.addEventListener('resize',$m);window.visualViewport.addEventListener('scroll',$m);}
}
if(!qp.observer&&typeof MutationObserver!=='undefined'&&doc.body){qp.observer=new MutationObserver($m);qp.observer.observe(doc.body,{childList:true,subtree:true});}
$W();}else{if(qp.observer){try{qp.observer.disconnect();}catch(_){}
qp.observer=null;}
if(qp.posTimer){clearTimeout(qp.posTimer);qp.posTimer=null;}
$W();}
}
function _A(target){if(!target||target.nodeType!==1)return null;if(typeof target.closest==='function'){
if(target.closest('[data-t3-focus-ui]')||target.closest('[data-slot="sidebar"]')||target.closest('pre[data-t3-fold]')||target.closest('nav')||target.closest('header')){return null;
}
}
var img=(target.tagName&&target.tagName.toUpperCase()==='IMG')?target:(target.closest?target.closest('img'):null);if(!img&&target.closest){
var btn=target.closest('button, a, [role="button"]');if(btn&&typeof btn.querySelectorAll==='function'){var _ca=btn.querySelectorAll('img');if(_ca.length===1)img=_ca[0];}
}
if(!img)return null;if(img.closest&&(img.closest('[data-t3-focus-ui]')||img.closest('[data-slot="sidebar"]')||img.closest('nav')||img.closest('header'))){return null;}
var $s=typeof img.getBoundingClientRect==='function'?img.getBoundingClientRect():null;var w=$s?$s.width:0;var h=$s?$s.height:0;var nw=img.naturalWidth||0;
var nh=img.naturalHeight||0;if(w<44&&h<44&&nw<80&&nh<80)return null;return img;}
function _aE(){var out=[];var _ac=Object.create(null);try{var _ag=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img');
if(!_ag||_ag.length===0)_ag=doc.querySelectorAll('img');for(var i=0;i<_ag.length;i++){var im=_A(_ag[i]);if(!im)continue;var src=im.currentSrc||im.src||'';
if(!src||_ac[src])continue;_ac[src]=true;out.push({src:src,alt:String(im.alt||'').trim()});}
}catch(_){}
return out;}
function $g(){var lb=st.lightbox;if(!lb.open)return;if(lb.imgEl){
lb.imgEl.style.transform='translate3d('+Math.round(lb.tx)+'px,'+Math.round(lb.ty)+'px,0) scale('+lb.scale.toFixed(3)+')';}
if(lb.infoEl){lb.infoEl.textContent=(lb.index+1)+' / '+lb.items.length+' · '+Math.round(lb.scale*100)+'%';}
}
function closeLightbox(){var lb=st.lightbox;lb.open=false;if(lb.backdropEl&&lb.backdropEl.parentNode)lb.backdropEl.parentNode.removeChild(lb.backdropEl);lb.backdropEl=null;
lb.imgEl=null;lb.infoEl=null;lb.prevBtn=null;lb.nextBtn=null;lb.items=[];lb.scale=1;lb.tx=0;lb.ty=0;}
function _al(_c4){var lb=st.lightbox;if(!lb.open||lb.items.length<=1)return;lb.index=(lb.index+_c4+lb.items.length)%lb.items.length;lb.scale=1;lb.tx=0;lb.ty=0;
if(lb.imgEl)lb.imgEl.src=lb.items[lb.index].src;$g();}
function _W(src,alt){if(!src||!document||!doc.body)return false;if(st.lightbox.open)closeLightbox();var items=_aE();var idx=-1;for(var i=0;i<items.length;i++){
if(items[i].src===src){idx=i;break;}
}
if(idx===-1){items.unshift({src:src,alt:alt||''});idx=0;}
var lb=st.lightbox;lb.open=true;lb.items=items;lb.index=idx;lb.scale=1;lb.tx=0;lb.ty=0;$x();var $S=mk('div','t3f-lb');$S.setAttribute('data-t3-focus-ui','true');
var _de=mk('div','t3f-lb-top','',$S);var _ed=mk('div','t3f-lb-info','',_de);var _df=mk('div','t3f-lb-acts','',_de);function _bF(txt,fn){var b=mk('button','t3f-lb-btn',txt,_df);
b.type='button';b.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();fn();});return b;}
_bF('重置',function(){lb.scale=1;lb.tx=0;lb.ty=0;$g();});_bF('原图',function(){try{window.open(lb.items[lb.index].src,'_blank','noopener');}catch(_){}});_bF('✕',closeLightbox);
var _az=mk('div','t3f-lb-stage','',$S);var imgEl=mk('img','t3f-lb-img','',_az);imgEl.src=items[idx].src;imgEl.alt=items[idx].alt||'';if(items.length>1){
var _dK=function(label,_dF,_c4){var nb=mk('button','t3f-lb-nav',label,_az);nb.type='button';nb.style[_dF?'left':'right']='12px';
nb.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();_al(_c4);});return nb;};lb.prevBtn=_dK('‹',true,-1);lb.nextBtn=_dK('›',false,1);}
var $e={mode:'',startDist:1,startScale:1,sx:0,sy:0,stx:0,sty:0,moved:false,lastTap:0};_az.addEventListener('touchstart',function(e){if(!e.touches)return;$e.moved=false;
if(e.touches.length===2){$e.mode='pinch';$e.startDist=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
$e.startScale=lb.scale;}else if(e.touches.length===1){$e.mode=lb.scale>1.05?'pan':'swipe';$e.sx=e.touches[0].clientX;$e.sy=e.touches[0].clientY;$e.stx=lb.tx;$e.sty=lb.ty;}
},{passive:true});_az.addEventListener('touchmove',function(e){if(!e.touches)return;if($e.mode==='pinch'&&e.touches.length===2){if(e.cancelable!==false)e.preventDefault();
var _c2=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
lb.scale=Math.min(5,Math.max(1,$e.startScale*(_c2/$e.startDist)));if(lb.scale<=1.02){lb.tx=0;lb.ty=0;}
$e.moved=true;$g();}else if(e.touches.length===1){var dx=e.touches[0].clientX-$e.sx;var dy=e.touches[0].clientY-$e.sy;if(Math.hypot(dx,dy)>8)$e.moved=true;if($e.mode==='pan'){
if(e.cancelable!==false)e.preventDefault();lb.tx=Math.max(-600,Math.min(600,$e.stx+dx));lb.ty=Math.max(-600,Math.min(600,$e.sty+dy));$g();}
}
},{passive:false});_az.addEventListener('touchend',function(e){if($e.mode==='swipe'&&e.changedTouches&&e.changedTouches.length===1){var dx=e.changedTouches[0].clientX-$e.sx;
var dy=e.changedTouches[0].clientY-$e.sy;if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.4){closeLightbox();return;}
}
if(!$e.moved&&e.touches&&e.touches.length===0){var now=Date.now();if(now-$e.lastTap<280){$e.lastTap=0;if(lb.scale>1.2){lb.scale=1;lb.tx=0;lb.ty=0;}
else{lb.scale=2.5;}
$g();}else{$e.lastTap=now;}
}
$e.mode='';},{passive:true});_az.addEventListener('click',function(e){if(e.target===_az&&!$e.moved)closeLightbox();});$S.appendChild(_az);doc.body.appendChild($S);lb.backdropEl=$S;
lb.imgEl=imgEl;lb.infoEl=_ed;$g();return true;}
function _am(){if(st.lightbox.installed)return;st.lightbox.installed=true;_Z(doc,'click',function(e){if(!st.config.imageLightbox||st.lightbox.open||st.ui.drawerOpen)return;
if(Date.now()<st.longPress.suppressClickUntil)return;var img=_A(e.target);if(!img)return;var src=img.currentSrc||img.src||'';if(!src)return;pd(e);
if(_aP(e.stopPropagation))e.stopPropagation();if(_aP(e.stopImmediatePropagation))e.stopImmediatePropagation();_W(src,img.alt||'');},true);}
var _ci=['main pre[data-t3-fold="collapsed"] {','  position: relative !important;','  max-height: 240px !important;','  overflow: hidden !important;',
'  padding-bottom: 42px !important;','}','main pre[data-t3-fold="expanded"] {','  position: relative !important;','  padding-bottom: 42px !important;','}',
'main pre[data-t3-fold]::after {','  content: attr(data-t3-fold-label);','  position: absolute;','  left: 0;','  right: 0;','  bottom: 0;','  height: 38px;','  display: flex;',
'  align-items: center;','  justify-content: center;','  font-family: -apple-system, BlinkMacSystemFont, system-ui, sans-serif;','  font-size: 12px;','  font-weight: 600;',
'  cursor: pointer;','  color: #2563EB;','  background: linear-gradient(to bottom, rgba(248,250,252,0.25), rgba(241,245,249,0.96) 42%);',
'  border-top: 1px solid rgba(15,23,42,0.07);','}','html.dark main pre[data-t3-fold]::after {','  color: #93C5FD;',
'  background: linear-gradient(to bottom, rgba(15,23,42,0.2), rgba(15,23,42,0.95) 42%);','  border-top: 1px solid rgba(255,255,255,0.10);','}'
].join('\n');function _8(){_cV(_K,_ci,st.config.codeBlockFold);}
function _i(){st.codeFold.scanTimer=null;try{if(!st.config.codeBlockFold){var _cs=doc.querySelectorAll('[data-t3-fold]');for(var f=0;f<_cs.length;f++){
_cs[f].removeAttribute('data-t3-fold');_cs[f].removeAttribute('data-t3-fold-label');}
return;}
var _ct=doc.querySelectorAll('main pre, [data-timeline-row-id] pre, [data-message-id] pre, .prose pre');if(!_ct||_ct.length===0)_ct=doc.querySelectorAll('pre');
for(var i=0;i<_ct.length;i++){var pre=_ct[i];if(!pre||(pre.closest&&(pre.closest('[data-slot="sidebar"]')||pre.closest('[data-t3-focus-ui]'))))continue;
var text=pre.textContent||'';var _bS=text?text.split('\n').length:0;var sh=pre.scrollHeight||0;if(_bS>=18||sh>360){var mode=pre.getAttribute('data-t3-fold')||'collapsed';
if(!pre.getAttribute('data-t3-fold'))pre.setAttribute('data-t3-fold','collapsed');var lbl=mode==='expanded'
?('▴ 收起长代码（共 '+Math.max(_bS,18)+' 行）')
:('▾ 展开全部代码（共 '+Math.max(_bS,18)+' 行）');if(pre.getAttribute('data-t3-fold-label')!==lbl)pre.setAttribute('data-t3-fold-label',lbl);}
}
}catch(_){}
}
function _aX(){if(!st.config.codeBlockFold||st.codeFold.scanTimer)return;st.codeFold.scanTimer=setTimeout(_i,200);}
function _bk(){if(st.scroll.btnEl||!doc.body)return;$x();var btn=mk('button','t3f-scroll');btn.id='t3-ipad-scroll-btn';btn.type='button';
btn.setAttribute('data-t3-focus-ui','true');btn.setAttribute('aria-label','回到底部');
btn.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>';
$H(btn,$L());btn.addEventListener('click',_m);doc.body.appendChild(btn);st.scroll.btnEl=btn;}
function $r(visible){_bk();st.scroll.visible=Boolean(visible&&st.config.scrollToBottomBtn);if(!st.scroll.btnEl)return;if(st.scroll.visible){$H(st.scroll.btnEl,$L());
st.scroll.btnEl.style.display='flex';}else{st.scroll.btnEl.style.display='none';}
}
function _m(){var target=st.scroll.container;if(!target||target.isConnected===false){try{var _bT=doc.querySelectorAll('main, main div');var _dY=null;var _dL=0;
for(var i=0;i<_bT.length;i++){var c=_bT[i];var sh=c.scrollHeight||0;var ch=c.clientHeight||0;if(sh>ch+200&&(c.clientWidth||0)>=240&&sh>_dL){_dY=c;_dL=sh;}
}
target=_dY||doc.scrollingElement||doc.documentElement;}catch(_){}
}
if(!target)return false;try{if(typeof target.scrollTo==='function')target.scrollTo({top:target.scrollHeight,behavior:'smooth'});else target.scrollTop=target.scrollHeight;}catch(_){
target.scrollTop=target.scrollHeight;}
$r(false);return true;}
function _p(){if(!st.scroll.installed&&typeof window!=='undefined'){st.scroll.installed=true;_Z(window,'scroll',function(e){if(!st.config.scrollToBottomBtn)return;
var el=(e&&e.target===document)?(doc.scrollingElement||doc.documentElement):(e?e.target:null);if(!el||el.nodeType!==1)return;var tag=el.tagName?el.tagName.toUpperCase():'';
if(tag==='PRE'||tag==='CODE'||tag==='TEXTAREA')return;
if(el.closest&&(el.closest('[data-t3-focus-ui]')||el.closest('[data-slot="sidebar"]')||el.closest('.dropdown-glass, [role="menu"]')))return;
var sh=el.scrollHeight||0,ch=el.clientHeight||0,cw=el.clientWidth||0;if(sh<=ch+200||(cw>0&&cw<240))return;st.scroll.container=el;var _c2=sh-ch-(el.scrollTop||0);
if(_c2>280)$r(true);else if(_c2<120)$r(false);},{capture:true,passive:true});}
if(!st.codeFold.installed){st.codeFold.installed=true;_Z(doc,'click',function(e){if(!st.config.codeBlockFold||!e.target||!_aP(e.target.closest))return;
var pre=e.target.closest('pre[data-t3-fold]');if(!pre)return;try{var sel=_aP(window.getSelection)?window.getSelection():null;if(sel&&String(sel.toString()||'').length>0)return;
}catch(_){}
var $s=_aP(pre.getBoundingClientRect)?pre.getBoundingClientRect():null;if($s&&$s.height>0&&!(e.clientY>=$s.bottom-52&&e.clientY<=$s.bottom+4))return;
var next=(ga(pre,'data-t3-fold')||'collapsed')==='collapsed'?'expanded':'collapsed';var _bS=pre.textContent?pre.textContent.split('\n').length:18;
pre.setAttribute('data-t3-fold',next);pre.setAttribute('data-t3-fold-label',(next==='expanded'?'▴ 收起长代码（共 ':'▾ 展开全部代码（共 ')+Math.max(_bS,18)+' 行）');
if(next==='collapsed'&&_aP(pre.scrollIntoView)){try{pre.scrollIntoView({block:'nearest'});}catch(_){}
}
},true);}
}
function $l(){_8();if(st.config.codeBlockFold){if(!st.codeFold.observer&&typeof MutationObserver!=='undefined'&&doc.body){st.codeFold.observer=new MutationObserver(_aX);
st.codeFold.observer.observe(doc.body,{childList:true,subtree:true});}
_i();}else{if(st.codeFold.observer){try{st.codeFold.observer.disconnect();}catch(_){}
st.codeFold.observer=null;}
if(st.codeFold.scanTimer){clearTimeout(st.codeFold.scanTimer);st.codeFold.scanTimer=null;}
_i();}
if(!st.config.scrollToBottomBtn)$r(false);}
function _an(){if(st.shortcutsInstalled||typeof window==='undefined')return;st.shortcutsInstalled=true;_Z(window,'keydown',function(e){if(e.isComposing)return;if(e.key==='Escape'){
if(st.lightbox.open){pd(e);closeLightbox();return;}
if(st.ui.drawerOpen){pd(e);$5();return;}
}
if(st.lightbox.open){if(e.key==='ArrowLeft'){pd(e);_al(-1);return;}
if(e.key==='ArrowRight'){pd(e);_al(1);return;}
}
if(!st.config.keyboardShortcuts)return;var code=e.code||'',altOnly=Boolean(e.altKey&&!e.ctrlKey&&!e.metaKey);
if((altOnly&&code==='KeyF')||((e.ctrlKey||e.metaKey)&&e.shiftKey&&!e.altKey&&code==='KeyF'&&!_aI(e.target))){pd(e);$q(true);return;}
if(altOnly&&code==='KeyM'){pd(e);if(st.ui.drawerOpen)$5();else _a2();return;}
if(altOnly&&code==='ArrowDown'){pd(e);_m();return;}
if(altOnly&&/^Digit[1-5]$/.test(code)){var item=st.radar.threads[Number(code.slice(5))-1];if(item&&item.id){pd(e);_g(item.environmentId||'',item.id);}
}
},true);}
function _au(){var $t=$n&&$n.WebSocket;if(typeof $t!=='function')return;if($t.__t3FocusWrapped){st.conn.wrapped=true;return;}
function $h(url,_cd){var ws=(arguments.length>=2&&_cd!==undefined)
?new $t(url,_cd)
:new $t(url);var now=Date.now();try{ws.__t3CreatedAt=now;}catch(_){}
var rec={ws:ws,createdAt:now};st.conn.tracked.add(rec);if(ws.readyState===0)st.conn.connectingSockets.add(ws);else if(ws.readyState===1)st.conn.openSockets.add(ws);
if(typeof ws.addEventListener==='function'){ws.addEventListener('open',function(){st.conn.connectingSockets.delete(ws);st.conn.openSockets.add(ws);st.conn.lastInboundAt=Date.now();
st.conn.phase='connected';$a();});ws.addEventListener('message',function(){st.conn.lastInboundAt=Date.now();});var _E=function(){st.conn.connectingSockets.delete(ws);
st.conn.openSockets.delete(ws);st.conn.tracked.delete(rec);if(st.conn.openSockets.size===0&&st.conn.connectingSockets.size===0&&st.conn.phase==='connected'){st.conn.phase='idle';}
$a();};ws.addEventListener('close',_E);ws.addEventListener('error',_E);}
return ws;}
try{$h.prototype=$t.prototype;try{Object.setPrototypeOf($h,$t);}catch(_){}
$h.CONNECTING=typeof $t.CONNECTING==='number'?$t.CONNECTING:0;$h.OPEN=typeof $t.OPEN==='number'?$t.OPEN:1;$h.CLOSING=typeof $t.CLOSING==='number'?$t.CLOSING:2;
$h.CLOSED=typeof $t.CLOSED==='number'?$t.CLOSED:3;$h.__t3FocusWrapped=true;$n.WebSocket=$h;if($n!==window)window.WebSocket=$h;st.conn.wrapped=true;}catch(_){}
}
function _a4(obj){if(!obj||typeof obj!=='object')return false;var _cu=Boolean(obj.retryNow&&(typeof obj.retryNow==='function'||typeof obj.retryNow.run==='function'));
if(_cu&&obj.catalogValueAtom&&typeof obj.stateAtom==='function')return true;if(_cu&&typeof obj.getSnapshot==='function')return true;return false;}
function _bl(fn){if(typeof fn!=='function')return false;try{var src=Function.prototype.toString.call(fn);
return src.length>0&&src.length<480&&src.indexOf('.run(')!==-1&&src.indexOf('.label')!==-1;}catch(_){return false;}
}
function _bx(v){if(!v||typeof v!=='object')return false;if(!v.run&&typeof v!=='function')return false;if(Array.isArray(v.label)){for(var i=0;i<v.label.length;i++){
if(String(v.label[i]||'').toLowerCase().indexOf('retry')!==-1)return true;}
}
return false;}
function _bw(v){if(_a4(v))return v;if(v&&typeof v==='object'){var ks=Object.keys(v);for(var i=0;i<ks.length;i++){if(_a4(v[ks[i]]))return v[ks[i]];}
}
return null;}
async function _5(){var c=st.conn;if(c.catalog&&(c.runAtomCommand||typeof c.catalog.retryNow==='function'))return true;if(c.handlesPromise)return c.handlesPromise;
c.handlesPromise=(async function(){try{var _t=$o();var reg=await _e(_t);if(!c.runAtomCommand||!c.retryAtom){await $p(_t,/\/assets\/utils-[^/?#]+\.js(?:[?#]|$)/i,
/\/assets\/(?:main|index|catalog)[^/?#]*\.js(?:[?#]|$)/i,function(v){if(!c.runAtomCommand&&_bl(v))c.runAtomCommand=v;if(!c.retryAtom&&_bx(v))c.retryAtom=v;
return(c.runAtomCommand&&c.retryAtom)?v:null;}
);}
if(!c.catalog){c.catalog=await $p(_t,/\/assets\/catalog-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:runtime|utils|main|index)[^/?#]*\.js(?:[?#]|$)/i,_bw
);}
if(reg&&reg.nodes instanceof Map&&!c.retryAtom){var _bB=reg.nodes.keys();var _0;while(!(_0=_bB.next()).done){if(_bx(_0.value)){c.retryAtom=_0.value;break;}
}
}
return Boolean(c.catalog||(c.runAtomCommand&&c.retryAtom));}catch(_){return false;}finally{c.handlesPromise=null;}
})();return c.handlesPromise;}
function _aY(){var c=st.conn;var cat=c.catalog;var out=[];var _ac=Object.create(null);function _bm(id,$B){if(!id||typeof id!=='string')return;
if($B&&typeof $B==='object'&&($B.enabled===false||($B.unsupportedReason!==undefined&&$B.unsupportedReason!==null)))return;if(!_ac[id]){_ac[id]=true;out.push(id);}
}
try{if(cat&&typeof cat.getSnapshot==='function'){var _6=cat.getSnapshot();if(_6&&_6._tag==='Success')_6=_6.value;
var _bU=Array.isArray(_6)?_6:(_6&&Array.isArray(_6.environments)?_6.environments:(_6&&_6.entries?_6.entries:null));if(Array.isArray(_bU)){for(var s=0;s<_bU.length;s++){
var it=_bU[s];_bm(typeof it==='string'?it:(it&&(it.environmentId||it.id)),it);}
}else if(_bU instanceof Map){_bU.forEach(function($B,k){_bm(typeof k==='string'?k:($B&&$B.environmentId),$B);});}
}
if(out.length===0&&cat&&cat.catalogValueAtom&&st.sharedRegistry&&typeof st.sharedRegistry.get==='function'){var cv=st.sharedRegistry.get(cat.catalogValueAtom);
if(cv&&cv._tag==='Success')cv=cv.value;var src=(cv&&cv.entries)?cv.entries:cv;if(src instanceof Map){
src.forEach(function($B,k){_bm(typeof k==='string'?k:($B&&$B.environmentId),$B);});}else if(Array.isArray(src)){for(var a=0;a<src.length;a++){var av=src[a];
_bm(typeof av==='string'?av:(av&&(av.environmentId||av.id)),av);}
}else if(src&&typeof src==='object'){var ks=Object.keys(src);for(var b=0;b<ks.length;b++){if(ks[b]!=='isReady')_bm(ks[b],src[ks[b]]);}
}
}
}catch(_){}
return out;}
function _x(){var c=st.conn;var _X=0;var _B=_aY();var reg=st.sharedRegistry||_v();try{if(c.catalog&&c.catalog.retryNow){if(typeof c.catalog.retryNow==='function'){if(_B.length>0){
for(var i=0;i<_B.length;i++){c.catalog.retryNow(_B[i]);_X+=1;}
}else{c.catalog.retryNow();_X+=1;}
}else if(c.runAtomCommand&&reg){if(_B.length>0){for(var j=0;j<_B.length;j++){c.runAtomCommand(reg,c.catalog.retryNow,_B[j]);_X+=1;}
}else{c.runAtomCommand(reg,c.catalog.retryNow);_X+=1;}
}
}
}catch(_){}
if(_X===0&&c.runAtomCommand&&reg&&c.retryAtom){try{if(_B.length>0){for(var k=0;k<_B.length;k++){c.runAtomCommand(reg,c.retryAtom,_B[k]);_X+=1;}
}else{c.runAtomCommand(reg,c.retryAtom);_X+=1;}
}catch(_){}
}
return _X;}
function _Y(_cA){var _dg=typeof _cA==='number'?_cA:2500;var now=Date.now();var _dh=0;var _G=[];st.conn.connectingSockets.forEach(function(ws){_G.push(ws);});
for(var i=0;i<_G.length;i++){var ws=_G[i];var createdAt=(ws&&typeof ws.__t3CreatedAt==='number')?ws.__t3CreatedAt:0;if(ws&&ws.readyState===0&&(now-createdAt)>=_dg){
st.conn.connectingSockets.delete(ws);try{ws.close(4000,'t3-focus-stale-connecting');}catch(_){try{ws.close();}catch(_){}}
_dh+=1;}
}
return _dh;}
function _ao($X,_n,reason){if(st.conn.lastInboundAt>_n){if(st.conn.openSockets.size>0)st.conn.phase='connected';$a();return 0;}
var _dA=0;for(var i=0;i<$X.length;i++){var ws=$X[i];if(ws&&ws.readyState===1&&st.conn.openSockets.has(ws)){st.conn.openSockets.delete(ws);_dA+=1;st.conn.zombieCuts+=1;
try{ws.close(4000,'t3-focus-zombie-cut-'+String(reason||'check'));}catch(_){try{ws.close();}catch(_){}}
}
}
if(_dA>0){st.conn.phase='reconnecting';_x();$a();}
return _dA;}
function $u(reason){var c=st.conn;var why=String(reason||'manual');if(!st.config.fastReconnect&&why!=='manual')return false;var now=Date.now();
if(why!=='manual'&&(now-c.lastForceAt)<800)return false;c.lastForceAt=now;c.phase='reconnecting';c.detail=why;c.reconnectCount+=1;var _n=c.lastInboundAt;var $X=[];
c.openSockets.forEach(function(ws){if(ws&&ws.readyState===1)$X.push(ws);});_Y(why==='manual'?500:2500);_5().then(function(){_x();$a();});if(c.zombieTimer){
clearTimeout(c.zombieTimer);c.zombieTimer=null;}
if($X.length>0){c.zombieTimer=setTimeout(function(){c.zombieTimer=null;_ao($X,_n,why);},3000);}
$a();return true;}
async function $q(_ce){try{if(typeof GM!=='undefined'&&GM&&typeof GM.setFullscreen==='function'){var cur=false;
if(typeof GM.getFullscreenStatus==='function')cur=Boolean(await GM.getFullscreenStatus());else if(st.fullscreenStatus!==null)cur=st.fullscreenStatus;var next=!cur;
await GM.setFullscreen(next);st.fullscreenStatus=next;var msg=next?'已进入 Focus 全屏（长按圆点或 ⌥F 退出）':'已退出 Focus 全屏';st.ui.statusNotice=msg;
if(_ce&&!st.ui.drawerOpen)_4(msg,next?'blue':'green');$a();return next;}
st.ui.statusNotice='当前浏览器未暴露 GM.setFullscreen（仅 iPad Focus 浏览器支持）';if(_ce&&!st.ui.drawerOpen)_4(st.ui.statusNotice,'amber');$a();return null;}catch(e){
st.ui.statusNotice='切换全屏失败：'+String((e&&e.message)||e||'unknown');$a();return null;}
}
function $L(){return Boolean(doc.documentElement&&doc.documentElement.classList&&doc.documentElement.classList.contains('dark'));}
function _aZ(){if(st.ui.fabWrap||!doc.body)return;$x();var $S=mk('div','t3f-fab');$S.setAttribute('data-t3-focus-ui','true');$S.style.bottom=Math.round(st.config.fabBottomPx)+'px';
var _bn=mk('button','t3f-fab-btn','',$S);_bn.type='button';_bn.setAttribute('data-t3-focus-ui','true');_bn.setAttribute('aria-label','T3 Code iPad 控制台（长按切全屏）');
var dot=mk('span','t3f-fab-dot','',_bn);var _d7=mk('span','t3f-fab-badge','',$S);doc.body.appendChild($S);var startX=0;var startY=0;var _by=st.config.fabBottomPx;var _ap=false;
var $Y=false;var _c=null;var $v=null;function _aA(){if(_c){clearTimeout(_c);_c=null;}
}
$S.addEventListener('pointerdown',function(e){$v=e.pointerId;startX=e.clientX||0;startY=e.clientY||0;_by=st.config.fabBottomPx;_ap=false;$Y=false;_aA();_c=setTimeout(function(){
_c=null;if(_ap||$v===null)return;$Y=true;var $s=(typeof $S.getBoundingClientRect==='function')?$S.getBoundingClientRect():null;
var rx=($s&&$s.width>0)?($s.left+$s.width/2):((window.innerWidth||1024)-30);var ry=($s&&$s.height>0)?($s.top+$s.height/2):((window.innerHeight||768)-st.config.fabBottomPx-24);
_D(rx,ry);try{if(navigator.vibrate)navigator.vibrate(18);}catch(_){}
$q(true);},_cD);try{$S.setPointerCapture(e.pointerId);}catch(_){}
});$S.addEventListener('pointermove',function(e){if($v!==e.pointerId)return;var dy=(e.clientY||0)-startY;var dx=(e.clientX||0)-startX;if(Math.hypot(dx,dy)>8)_aA();
if(Math.abs(dy)>8)_ap=true;if(_ap){var _di=Math.max(80,(window.innerHeight||800)-68);var _bV=Math.min(_di,Math.max(16,_by-dy));st.config.fabBottomPx=_bV;
$S.style.bottom=Math.round(_bV)+'px';}
});function _dT(e){_aA();if($v!==null&&e.pointerId!==undefined&&$v!==e.pointerId)return;$v=null;if($Y){$Y=false;return;}
if(_ap)$F(st.config);else _a2();}
$S.addEventListener('pointerup',_dT);$S.addEventListener('pointercancel',function(){_aA();$v=null;$Y=false;});st.ui.fabWrap=$S;st.ui.circleBtn=_bn;st.ui.dotEl=dot;
st.ui.badgeEl=_d7;$7();}
function $7(){if(!st.ui.dotEl||!st.ui.badgeEl)return;var r=st.radar;var bg=st.bgSync;var _dZ=st.config.threadRadar?r.attentionCount:0;
var run=Math.max(st.config.bgThreadSync?bg.syncedCount:0,st.config.threadRadar?r.runningCount:0);var _d0=st.config.threadRadar?r.completedCount:0;var dotColor='#9CA3AF';var _j=0;
var _bt='#3B82F6';if(_dZ>0){dotColor='#F59E0B';_j=_dZ;_bt='#F59E0B';}else if(run>0){dotColor='#3B82F6';_j=run;_bt='#3B82F6';}else if(_d0>0){dotColor='#22C55E';_j=_d0;_bt='#16A34A';
}else if((st.config.bgThreadSync&&bg.mounted)||(st.config.threadRadar&&r.attached)){dotColor='#22C55E';}else if(st.config.bgThreadSync||st.config.threadRadar){dotColor='#F59E0B';}
st.ui.dotEl.style.background=dotColor;if(_j>0){st.ui.badgeEl.style.background=_bt;st.ui.badgeEl.style.display='block';st.ui.badgeEl.textContent=_j>99?'99+':String(_j);}else{
st.ui.badgeEl.style.display='none';}
}
function $5(){st.ui.drawerOpen=false;st.ui.statusNotice='';if(st.ui.backdropEl&&st.ui.backdropEl.parentNode)st.ui.backdropEl.parentNode.removeChild(st.ui.backdropEl);
st.ui.backdropEl=null;st.ui.drawerEl=null;}
function $c(){var _d=st.ui.drawerEl;if(!_d)return;$x();var _bG=$L();$H(st.ui.backdropEl,_bG);$H(_d,_bG);_d.innerHTML='';var container=mk('div','t3f-dr-in','',_d);
var _dj=mk('div','t3f-hd','',container);var _cb=mk('div','t3f-hd-l','',_dj);mk('div','t3f-ht','T3 Code',_cb);mk('span','t3f-tag','iPad v2.1',_cb);
var _a0=mk('button','t3f-cls','',_dj);_a0.type='button';_a0.setAttribute('aria-label','关闭');
_a0.innerHTML='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
_a0.addEventListener('click',$5);var _aF=st.radar.attentionCount+st.radar.runningCount+st.radar.completedCount;var _dB=mk('div','t3f-tabs','',container);
[['radar',_aF>0?('会话雷达 ('+_aF+')'):'会话雷达'],['settings','功能设置']].forEach(function(_aq){var tb=mk('button','t3f-tab'+(st.ui.activeTab===_aq[0]?' on':''),_aq[1],_dB);tb.type='button';
tb.addEventListener('click',function(){st.ui.activeTab=_aq[0];$c();});});if(st.ui.statusNotice)mk('div','t3f-note',st.ui.statusNotice,container);function $I(label,_cT,_dU,onClick){
var b=mk('button','t3f-fbtn'+(_dU?' pri':''));b.type='button';if(_cT)mk('span','t3f-icw','',b).innerHTML=_cT;mk('span','',label,b);b.addEventListener('click',onClick);return b;}
var _cP=(st.fullscreenStatus===true)?'退出全屏':((st.fullscreenStatus===false)?'Focus 全屏':'切换全屏');
var _dk='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
var _bz='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>';
if(st.ui.activeTab==='radar'){var _dl=mk('div','t3f-fgrid','',container);[['active','活跃 '+_aF],['attention','待处理 '+st.radar.attentionCount],
['running','运行中 '+st.radar.runningCount],['completed','完成 '+st.radar.completedCount],['all','全部 '+st.radar.totalCount]
].forEach(function(_aq){var fb=mk('button','t3f-fpill'+(st.ui.radarFilter===_aq[0]?' on':''),_aq[1],_dl);fb.type='button';fb.addEventListener('click',function(){
st.ui.radarFilter=_aq[0];$c();});});var _bH=mk('div','t3f-list','',container);var _a1=st.radar.threads.filter(function(item){var f=st.ui.radarFilter;
if(f==='active')return item.bucket==='attention'||item.bucket==='running'||item.bucket==='completed';if(f==='all')return true;return item.bucket===f;});if(!st.config.threadRadar){
mk('div','t3f-empty','会话雷达已关闭，请在「功能设置」中开启。',_bH);}else if(_a1.length===0){mk('div','t3f-empty',st.radar.totalCount>0?'当前筛选暂无会话，可切到「全部」查看。':'暂未检测到会话数据（请确认页面已完成加载）。',_bH);}else{
for(var ti=0;ti<_a1.length;ti++){(function(item,_bX,_dV){var _bo=mk('button','t3f-rbtn'+(_dV?' div':''),'',_bH);_bo.type='button';var dotColor=item.bucket==='attention'
?(item.reason==='failed'?'#EF4444':'#F59E0B')
:(item.bucket==='running'?'#3B82F6':(item.bucket==='completed'?'#22C55E':'#94A3B8'));mk('span','t3f-dot','',_bo).style.background=dotColor;var _cQ=mk('div','t3f-col','',_bo);
mk('div','t3f-tt',item.title,_cQ);var _dm=item.bucket==='idle'?'空闲':_ax(item.reason==='failed'?'failed':item.bucket,item.reason);
mk('div','t3f-st',(item.projectName?(item.projectName+' · '):'')+_dm,_cQ);if(_bX<5&&st.config.keyboardShortcuts)mk('span','t3f-hk','⌥'+(_bX+1),_bo);
_bo.addEventListener('click',function(){$5();_g(item.environmentId||'',item.id);});})(_a1[ti],st.radar.threads.indexOf(_a1[ti]),ti>0);}
}
var _bI=mk('div','t3f-acts','',container);_bI.appendChild($I(_cP,_dk,true,function(){$q(true);}));_bI.appendChild($I('测试提醒','',false,function(){api.testRadarAlert();
st.ui.statusNotice='已发出测试顶部提醒与状态检测';$c();}));_bI.appendChild($I('刷新',_bz,false,function(){$j();}));}else{var _dC=mk('div','t3f-chips','',container);function $P(text,cls,dotColor){
var _b7=mk('span','t3f-chip'+(cls?(' '+cls):''),'',_dC);mk('span','t3f-cdot','',_b7).style.background=dotColor;mk('span','',text,_b7);}
var _a5=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(!st.config.bgThreadSync&&!st.config.threadRadar)$P('后台同步已关','','#94A3B8');
else if(_a5>0)$P('同步 · '+_a5+' 运行','b','#3B82F6');else if(st.bgSync.mounted||st.radar.attached)$P('雷达/同步就绪','g','#22C55E');else $P('等待挂载','a','#F59E0B');
if(!st.wakeLock.supported)$P('不支持亮屏锁','','#94A3B8');else if(st.config.wakeLockMode==='off')$P('亮屏锁关','','#94A3B8');else if(st.wakeLock.active)$P('亮屏生效','g','#22C55E');
else $P('亮屏待机','','#94A3B8');$P('图片 '+st.imgPreload.loadedUrls.size+' 张','','#94A3B8');if(st.conn.openSockets.size>0)$P('WS 就绪 ('+st.conn.openSockets.size+')','g','#22C55E');
else if(st.conn.phase==='reconnecting')$P('极速重连中','a','#F59E0B');else $P('WS 待连接','','#94A3B8');function tog(_ee,title,_cq,_w,key,div,fn,_cB,_cU){
var row=mk('div','t3f-row'+(div?' div':''),'',_ee);var left=mk('div','t3f-col','',row);mk('div','t3f-rt',title,left);mk('div','t3f-rd',_cq,left);if(_cB&&_cU){
var eb=mk('button','t3f-eb',_cB,row);eb.type='button';eb.addEventListener('click',_cU);}
var sw=mk('button','t3f-sw'+(_w?' on':''),'',row);sw.type='button';sw.setAttribute('role','switch');sw.setAttribute('aria-checked',_w?'true':'false');
sw.setAttribute('aria-label',title);mk('span','t3f-thm','',sw);sw.addEventListener('click',function(){if(key){st.config[key]=!_w;$F(st.config);}
if(fn)fn(!_w);});}
mk('div','t3f-gh','后台与提醒',container);var _dM=mk('div','t3f-card','',container);[['切会话后台持续加载','切换对话时继续拉取运行结果',st.config.bgThreadSync,'bgThreadSync',$$,'',null],
['唤醒极速重连与假死断开','切回前台/切网时自动跳过退避并清理假死连接',st.config.fastReconnect,'fastReconnect',function(n){if(n)$u('settings');else $a();},'立即重连',function(){$u('manual');
st.ui.statusNotice='已触发极速重连与假死检测';$c();}],['多会话雷达与顶部提醒','后台待审批/完成/出错时顶部横幅提示',st.config.threadRadar&&st.config.radarAlerts,'',function(n){
st.config.threadRadar=n;st.config.radarAlerts=n;$F(st.config);_l();},'',null],['提醒提示音','状态变化弹出横幅时轻响提示',st.config.radarSound,'radarSound',$a,'',null]
].forEach(function(sp,idx){tog(_dM,sp[0],sp[1],sp[2],sp[3],idx>0,sp[4],sp[5],sp[6]);});var _cR=mk('div','t3f-row div','',_dM);var _cv=mk('div','t3f-col','',_cR);
mk('div','t3f-rt','亮屏防休眠',_cv);mk('div','t3f-rd',st.wakeLock.lastError?('受限: '+st.wakeLock.lastError):'运行自动亮屏，空闲30秒释放',_cv);var _dn=mk('div','t3f-seg','',_cR);
[['auto','自动'],['always','常亮'],['off','关闭']].forEach(function(_aq){var mb=mk('button','t3f-segb'+(st.config.wakeLockMode===_aq[0]?' on':''),_aq[1],_dn);mb.type='button';
mb.addEventListener('click',function(){st.config.wakeLockMode=_aq[0];$F(st.config);$d();$a();});});mk('div','t3f-gh','触控与阅读',container);var _dN=mk('div','t3f-card','',container);
var _bW=mk('div','t3f-c2','',_dN);[['长按触发右键','侧栏长按 0.46s 菜单','longPressContextMenu',$T],['快捷短语栏','输入栏上方常用胶囊','quickPhrasesEnabled',function(){$f();$a();}],
['图片手势灯箱','双击/双指缩放与下滑关闭','imageLightbox',$a],['聊天图片预加载','后台预解析与缓存图片','imagePreload',$N],['回到底部按钮','上翻历史显示 ↓ 回底','scrollToBottomBtn',function(){$l();$a();}],
['长代码自动折叠','超过 18 行代码点击展开','codeBlockFold',function(){$l();$a();}],['外接键盘快捷键','⌥F全屏 ⌥M面板 ⌥1~5 ⌥↓','keyboardShortcuts',$a],
['Litong 浅色主题','侧栏按状态分色显示卡片','litongTheme',function(){$_();$a();}]
].forEach(function(sp,idx){tog(_bW,sp[0],sp[1],st.config[sp[2]],sp[2],idx>=2,sp[3],idx===1?(st.ui.phraseEditorOpen?'收起':'管理'):'',idx===1?function(){
st.ui.phraseEditorOpen=!st.ui.phraseEditorOpen;$c();}:null);if(idx%2===1&&_bW.lastChild)_bW.lastChild.setAttribute('class',_bW.lastChild.getAttribute('class')+' odd');});
if(st.ui.phraseEditorOpen){var pe=mk('div','t3f-pe','',_dN);var _d8=mk('div','t3f-pwrap','',pe);(st.config.quickPhrases||[]).forEach(function(_d9,_ef){
var pc=mk('span','t3f-pchip','',_d8);mk('span','',_d9,pc);var del=mk('button','t3f-pdel','×',pc);del.type='button';_Z(del,'click',function(){
st.config.quickPhrases.splice(_ef,1);$F(st.config);$f();$c();});});var _cw=mk('div','t3f-prow','',pe);var inp=mk('input','t3f-inp','',_cw);inp.type='text';
inp.placeholder='新增常用指令...';var _do=mk('button','t3f-ibtn pri','添加',_cw);_do.type='button';_Z(_do,'click',function(){var val=String(inp.value||'').trim().slice(0,80);
if(!val)return;if(st.config.quickPhrases.indexOf(val)===-1)st.config.quickPhrases.push(val);$F(st.config);$f();$c();});var _dp=mk('button','t3f-ibtn','默认',_cw);_dp.type='button';
_Z(_dp,'click',function(){st.config.quickPhrases=$9.slice();$F(st.config);$f();$c();});}
if(st.ui.backupOpen){var _d1=mk('div','t3f-bbox','',container);var bTa=mk('textarea','t3f-ta','',_d1);bTa.value=api.exportConfig();var _d2=mk('div','t3f-brow','',_d1);
_d2.appendChild($I('复制 JSON','',false,function(){try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(bTa.value);}catch(_){}
st.ui.statusNotice='配置 JSON 已尝试复制到剪贴板（也可全选文本框复制）';$c();}));_d2.appendChild($I('应用导入','',true,function(){
st.ui.statusNotice=api.importConfig(bTa.value)?'配置已导入并立即生效':'JSON 格式无效，未修改配置';$c();}));}
var _bJ=mk('div','t3f-acts','',container);_bJ.appendChild($I(_cP,_dk,true,function(){$q(true);}));_bJ.appendChild($I('重新检测',_bz,false,function(){st.ui.statusNotice='已刷新运行状态与预加载队列';
$j();}));_bJ.appendChild($I('备份/恢复','',false,function(){st.ui.backupOpen=!st.ui.backupOpen;$c();}));}
mk('div','t3f-hint','提示：长按右下角圆点直接切换全屏 · 侧栏长按 0.46s 打开右键菜单',container);_d.appendChild(container);}
function _a2(){if(st.ui.drawerOpen||!doc.body)return;$x();st.ui.drawerOpen=true;var _bG=$L();var $3=mk('div','t3f-bk');$3.setAttribute('data-t3-focus-ui','true');$H($3,_bG);
$3.style.cssText='z-index:2147483645';$3.addEventListener('click',function(e){if(e.target===$3)$5();});var _d=mk('div','t3f-dr','',$3);_d.setAttribute('data-t3-focus-ui','true');
$H(_d,_bG);doc.body.appendChild($3);st.ui.backdropEl=$3;st.ui.drawerEl=_d;$c();var _cc=function(){$3.style.opacity='1';_d.style.opacity='1';_d.style.transform='scale(1)';};
if(typeof requestAnimationFrame==='function')requestAnimationFrame(_cc);else setTimeout(_cc,16);}
function $a(){$7();if(st.ui.drawerOpen)$c();}
function _d3(){_au();$x();$_();_aZ();_$();_am();_p();_an();$T();$$();_l();$N();$f();$l();$d();_Z(doc,'visibilitychange',function(){if(doc.visibilityState==='visible')$j();
else{$b();$d();}
});_Z($n,'pageshow',$j);_Z($n,'focus',$d);_Z($n,'online',function(){if(st.config.fastReconnect)$u('online');$j();});_Z(doc,'pointerdown',function(){
if(st.config.wakeLockMode!=='off'&&!st.wakeLock.active)$d();},{passive:true});}
var api={getState:function(){return{config:Object.assign({},st.config,{quickPhrases:(st.config.quickPhrases||[]).slice()}),bgSync:{mounted:st.bgSync.mounted,
syncedCount:st.bgSync.syncedCount,state:st.bgSync.state
},radar:{enabled:st.config.threadRadar,attached:st.radar.attached,source:st.radar.source,attentionCount:st.radar.attentionCount,runningCount:st.radar.runningCount,
completedCount:st.radar.completedCount,totalCount:st.radar.totalCount,alertCount:st.radar.alertCount,threads:st.radar.threads.slice()
},longPress:{enabled:st.config.longPressContextMenu,triggerCount:st.longPress.triggerCount,cssApplied:Boolean(doc.getElementById(_C))
},wakeLock:{supported:st.wakeLock.supported,active:st.wakeLock.active,lastError:st.wakeLock.lastError,lastRecoveredAt:st.wakeLock.lastRecoveredAt
},imagePreload:{loadedCount:st.imgPreload.loadedUrls.size,pendingCount:_bv()
},lightbox:{open:st.lightbox.open,index:st.lightbox.index,scale:st.lightbox.scale
},scrollBtnVisible:st.scroll.visible,codeFoldCssApplied:Boolean(doc.getElementById(_K)),litongThemeApplied:Boolean(doc.getElementById($8)),fastReconnect:{
enabled:st.config.fastReconnect,wrapped:st.conn.wrapped,openCount:st.conn.openSockets.size,connectingCount:st.conn.connectingSockets.size,phase:st.conn.phase,
reconnectCount:st.conn.reconnectCount,zombieCuts:st.conn.zombieCuts
}
};},setConfig:function(_c5){if(_c5&&typeof _c5==='object'){_ab(st.config,_c5);$F(st.config);$_();$T();$$();_l();$N();$f();$l();$d();}
return api.getState();},toggleFullscreen:function(toast){return $q(toast);},recheckNow:$j,openPanel:_a2,closePanel:$5,openThread:_g,insertPhrase:_U,openLightbox:_W,
closeLightbox:closeLightbox,scrollToBottom:_m,forceReconnect:$u,_test:{setConnDeps:function(_ar){if(!_ar||typeof _ar!=='object')return;
if('catalog'in _ar)st.conn.catalog=_ar.catalog;if('runAtomCommand'in _ar)st.conn.runAtomCommand=_ar.runAtomCommand;if('retryAtom'in _ar)st.conn.retryAtom=_ar.retryAtom;
if('registry'in _ar&&_ar.registry)st.sharedRegistry=_ar.registry;}
},testRadarAlert:function(){var target=st.radar.threads[0]||{id:'demo-thread',environmentId:'',title:'测试会话：等待你的审批确认',projectName:'T3 Code',reason:'approval'
};_f(target,'attention');return true;},exportConfig:function(){return JSON.stringify(st.config,null,2);},importConfig:function(_b9){try{
var $i=(typeof _b9==='string')?JSON.parse(_b9):_b9;if(!$i||typeof $i!=='object')return false;api.setConfig($i);return true;}catch(_){return false;}
}
};$n.__t3IpadFocusSuite=api;if($n!==window)window.__t3IpadFocusSuite=api;if(doc.readyState==='loading'){doc.addEventListener('DOMContentLoaded',_d3,{once:true});}else{_d3();}
})();
