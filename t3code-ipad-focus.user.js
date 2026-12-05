// ==UserScript==
// @name T3 Code iPad Focus 增强套件
// @name:zh-CN T3 Code iPad Focus 增强套件
// @namespace https://app.t3.codes/
// @version 2.0.1
// @author T3 Code iPad
// @homepageURL https://github.com/xtongtong/t3code-ipad-userscript
// @downloadURL https://raw.githubusercontent.com/xtongtong/t3code-ipad-userscript/main/t3code-ipad-focus.user.js
// @updateURL https://raw.githubusercontent.com/xtongtong/t3code-ipad-userscript/main/t3code-ipad-focus.user.js
// @description iPad Focus 浏览器增强：多会话雷达与顶部状态提醒、长按触发右键菜单、悬浮球长按切全屏、快捷短语工具栏、手势图片灯箱、回底按钮+长代码折叠、外接键盘快捷键、切会话后台持续拉流、防息屏与LitongTheme浅色卡片
// @match https://app.t3.codes/*
// @run-at document-idle
// @grant GM.setFullscreen
// @grant GM.getFullscreenStatus
// @grant GM_getValue
// @grant GM_setValue
// @grant unsafeWindow
// ==/UserScript==
(function(){'use strict';var $w=(typeof unsafeWindow!=='undefined'&&unsafeWindow)?unsafeWindow:window;if($w.__t3IpadFocusSuiteInstalled){return;}
$w.__t3IpadFocusSuiteInstalled=true;if($w!==window){window.__t3IpadFocusSuiteInstalled=true;}
var doc=typeof document!=='undefined'?document:(($w&&$w.document)||null);function _ay(v){return typeof v==='function';}
function _N(t,ev,fn,o){if(t&&_ay(t.addEventListener))t.addEventListener(ev,fn,o);}
function ga(el,k){return(el&&_ay(el.getAttribute))?el.getAttribute(k):null;}
function pd(e){if(e&&_ay(e.preventDefault))e.preventDefault();}
function _cA(id,css,en){var p=doc&&(doc.head||doc.documentElement);if(!p)return;var ex=doc.getElementById(id);if(!en){if(ex&&ex.parentNode)ex.parentNode.removeChild(ex);return;}
if(!ex){ex=doc.createElement('style');ex.id=id;ex.textContent=css;p.appendChild(ex);}
else if(ex.textContent!==css)ex.textContent=css;}
var _U='t3_ipad_focus_suite_v1';var $3='t3-ipad-litong-css';var _s='t3-ipad-longpress-css';var _A='t3-ipad-codefold-css';var _ch='t3-ipad-ui-css';var _bW=460;var _aR=10;
var _ci=520;var _br=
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
'nt;\n}\n\n@media (min-width: 640px) {\n  [data-model-picker-effort] {\n    width: 14.5rem !important;\n  }\n}\n';var $4=['继续','先分析原因，先别改代码','跑一下测试并修复报错','用中文简洁总结改动','提交代码并推送'
];var _bE={bgThreadSync:true,threadRadar:true,radarAlerts:true,radarSound:false,longPressContextMenu:true,wakeLockMode:'auto',imagePreload:true,imageLightbox:true,
quickPhrasesEnabled:true,quickPhrasesCollapsed:false,quickPhrases:$4.slice(),scrollToBottomBtn:true,codeBlockFold:true,keyboardShortcuts:true,litongTheme:true,fabBottomPx:128
};function _bi(_aF){if(!Array.isArray(_aF))return $4.slice();var out=[];for(var i=0;i<_aF.length&&out.length<16;i++){var s=String(_aF[i]||'').trim().slice(0,80);
if(s&&out.indexOf(s)===-1)out.push(s);}
return out;}
function _Y(target,$i){if(!$i||typeof $i!=='object')return;var _b2=['bgThreadSync','threadRadar','radarAlerts','radarSound','longPressContextMenu','imagePreload','imageLightbox',
'quickPhrasesEnabled','quickPhrasesCollapsed','scrollToBottomBtn','codeBlockFold','keyboardShortcuts','litongTheme'
];for(var i=0;i<_b2.length;i++){var k=_b2[i];if(typeof $i[k]==='boolean')target[k]=$i[k];}
if($i.wakeLockMode==='auto'||$i.wakeLockMode==='always'||$i.wakeLockMode==='off'){target.wakeLockMode=$i.wakeLockMode;}
if(Array.isArray($i.quickPhrases)){target.quickPhrases=_bi($i.quickPhrases);}
if(typeof $i.fabBottomPx==='number'&&Number.isFinite($i.fabBottomPx)){target.fabBottomPx=$i.fabBottomPx;}
}
function _cB(){var _cL=Object.assign({},_bE,{quickPhrases:$4.slice()});try{var _cC=(typeof GM_getValue==='function')?GM_getValue(_U,null):null;
var raw=(typeof _cC==='string'&&_cC)?_cC:((typeof localStorage!=='undefined')?localStorage.getItem(_U):null
);if(raw)_Y(_cL,JSON.parse(raw));}catch(_){}
return _cL;}
function $B(cfg){var _cl=JSON.stringify(cfg);try{if(typeof localStorage!=='undefined')localStorage.setItem(_U,_cl);}catch(_){}
try{if(typeof GM_setValue==='function')GM_setValue(_U,_cl);}catch(_){}
}
var st={config:_cB(),sharedRegistry:null,bgSync:{mounted:false,syncedCount:0,state:'idle',unsub:null,timer:null,attempts:0,attaching:false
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
},shortcutsInstalled:false,ui:{fabWrap:null,circleBtn:null,dotEl:null,badgeEl:null,backdropEl:null,drawerEl:null,drawerOpen:false,activeTab:'radar',radarFilter:'active',
phraseEditorOpen:false,backupOpen:false,statusNotice:''
}
};var _cD=6500;function $V(v){return Boolean(v&&typeof v==='object'&&('read'in v||'init'in v||'_tag'in v||Array.isArray(v.label)));}
function $F(obj){return Boolean(obj&&typeof obj==='object'&&typeof obj.mount==='function'&&typeof obj.subscribe==='function'&&typeof obj.get==='function'&&obj.nodes instanceof Map
);}
function _aM(el){if(!el)return null;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];
if(k.indexOf('__reactContainer$')===0||k.indexOf('__reactFiber$')===0){return el[k];}
}
}catch(_){}
return null;}
function _ap(){if(st.sharedRegistry&&$F(st.sharedRegistry))return st.sharedRegistry;var _cM=doc.getElementById('root')||doc.body;
var _bQ=_aM(_cM)||(doc.body!==_cM?_aM(doc.body):null);if(!_bQ)return null;var _b1=[_bQ];var _cm=0;while(_b1.length>0&&_cm<_cD){var _x=_b1.pop();_cm+=1;if(!_x)continue;
if(_x.memoizedProps&&$F(_x.memoizedProps.value)){st.sharedRegistry=_x.memoizedProps.value;return st.sharedRegistry;}
var dep=_x.dependencies&&_x.dependencies.firstContext;while(dep){var ctx=dep.context;if(ctx){if($F(ctx._currentValue)){st.sharedRegistry=ctx._currentValue;return st.sharedRegistry;
}
if($F(ctx._currentValue2)){st.sharedRegistry=ctx._currentValue2;return st.sharedRegistry;}
}
dep=dep.next;}
if(_x.sibling)_b1.push(_x.sibling);if(_x.child)_b1.push(_x.child);}
return null;}
function $s(){var _aS=Object.create(null);var out=[];var _b3=location.origin+'/assets/';function _cN(raw){if(!raw||typeof raw!=='string')return;try{
var _Z=new URL(raw,location.origin).href;if(_Z.indexOf(_b3)!==0)return;var _V=_Z.split('#')[0].split('?')[0];if(!_V.endsWith('.js'))return;if(!_aS[_Z]){_aS[_Z]=true;out.push(_Z);}
}catch(_){}
}
try{if(typeof performance!=='undefined'&&typeof performance.getEntriesByType==='function'){var _u=performance.getEntriesByType('resource')||[];for(var i=0;i<_u.length;i++){
_cN(_u[i]&&_u[i].name);}
}
}catch(_){}
try{var nodes=doc.querySelectorAll('link[rel="modulepreload"][href], script[src]');for(var j=0;j<nodes.length;j++){_cN(nodes[j].getAttribute('href')||nodes[j].getAttribute('src'));
}
}catch(_){}
return out;}
async function _B(url,_aj){try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++){var hit=_aj(mod[keys[k]]);if(hit)return hit;}
}catch(_){}
return null;}
async function $L($M,_c5,_cI,_aj){var _o=Object.create(null);for(var i=0;i<$M.length;i++){var u1=$M[i];if(!_c5.test(u1))continue;_o[u1]=true;var h1=await _B(u1,_aj);
if(h1)return h1;}
var _cn=0;for(var j=0;j<$M.length&&_cn<12;j++){var u2=$M[j];if(_o[u2]||!_cI.test(u2))continue;_o[u2]=true;_cn+=1;var h2=await _B(u2,_aj);if(h2)return h2;}
return null;}
async function _v(_1){var reg=_ap();if(reg)return reg;var $M=_1||$s();reg=await $L($M,/\/assets\/utils-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:main|index)[^/?#]*\.js(?:[?#]|$)/i,
function(v){if(v&&typeof v==='object'&&('_currentValue'in v||'_currentValue2'in v)){if($F(v._currentValue))return v._currentValue;if($F(v._currentValue2))return v._currentValue2;}
return null;}
);if(reg)st.sharedRegistry=reg;return reg;}
var _be=35;function _0($f){if(!$f||!($f.nodes instanceof Map))return null;var _b4=$f.nodes.keys();var _aT;while(!(_aT=_b4.next()).done){var atom=_aT.value;
if(atom&&typeof atom==='object'&&Array.isArray(atom.label)&&atom.label[0]==='web-running-thread-keep-alive'){return atom;}
}
return null;}
function _aU(_cd){if(!_cd||typeof _cd.forEach!=='function')return 0;var _di=0;try{_cd.forEach(function(_ce){if(_ce&&typeof _ce.size==='number')_di+=_ce.size;});}catch(_){}
return _di;}
async function _p(){var bg=st.bgSync;if(!st.config.bgThreadSync||bg.mounted||bg.attaching)return;bg.attaching=true;try{var _1=$s();var $f=await _v(_1);var atom=_0($f);if(!atom){
atom=await $L(_1,/\/assets\/entities-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:main|runtime|session|thread|store|app|index)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&Array.isArray(v.label)&&v.label[0]==='web-running-thread-keep-alive')?v:null;}
);}
if(!st.config.bgThreadSync||bg.mounted)return;if($f&&atom){bg.unsub=$f.subscribe(atom,function(val){bg.syncedCount=_aU(val);bg.state='active';$c();$a();},{immediate:true}
);bg.mounted=true;bg.state='active';bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
$c();$a();return;}
bg.state='waiting';$a();bg.attempts+=1;if(st.config.bgThreadSync&&!bg.mounted&&bg.attempts<_be){if(bg.timer)clearTimeout(bg.timer);bg.timer=setTimeout(_p,bg.attempts<10?1200:3000);
}
}catch(_){bg.state='waiting';$a();}finally{bg.attaching=false;}
}
function $6(){var bg=st.bgSync;if(st.config.bgThreadSync){if(!bg.mounted){bg.attempts=0;if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
_p();}else{$a();}
}else{if(bg.timer){clearTimeout(bg.timer);bg.timer=null;}
if(typeof bg.unsub==='function'){try{bg.unsub();}catch(_){}
}
bg.unsub=null;bg.mounted=false;bg.syncedCount=0;bg.state='disabled';$c();$a();}
}
var _az=30000;function $7(){if(st.wakeLock.idleTimer){clearTimeout(st.wakeLock.idleTimer);st.wakeLock.idleTimer=null;}
}
async function _C(){$7();var _c9=st.wakeLock.sentinel;st.wakeLock.sentinel=null;st.wakeLock.active=false;if(_c9&&typeof _c9.release==='function'){
try{await _c9.release();}catch(_){}
}
$a();}
async function _D(){if(!st.wakeLock.supported||st.wakeLock.sentinel||st.wakeLock.requesting)return;if(typeof document!=='undefined'&&doc.visibilityState==='hidden')return;
st.wakeLock.requesting=true;try{var sentinel=await navigator.wakeLock.request('screen');
if(st.config.wakeLockMode==='off'||(typeof document!=='undefined'&&doc.visibilityState==='hidden')){
if(sentinel&&typeof sentinel.release==='function'){try{await sentinel.release();}catch(_){}}
return;}
st.wakeLock.sentinel=sentinel;st.wakeLock.active=true;st.wakeLock.lastError='';if(sentinel&&typeof sentinel.addEventListener==='function'){
sentinel.addEventListener('release',function(){if(st.wakeLock.sentinel===sentinel){st.wakeLock.sentinel=null;st.wakeLock.active=false;$a();}
});}
$a();}catch(err){st.wakeLock.active=false;st.wakeLock.lastError=(err&&err.name)?err.name:'Blocked';$a();}finally{st.wakeLock.requesting=false;}
}
function $c(){var mode=st.config.wakeLockMode;var visible=(typeof document==='undefined')?true:(doc.visibilityState!=='hidden');if(!st.wakeLock.supported||mode==='off'||!visible){
_C();return;}
if(mode==='always'){$7();_D();return;}
var _cj=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(_cj>0){$7();_D();}else if(st.wakeLock.sentinel){if(!st.wakeLock.idleTimer){
st.wakeLock.idleTimer=setTimeout(function(){st.wakeLock.idleTimer=null;if(st.config.wakeLockMode==='auto'&&Math.max(st.bgSync.syncedCount,st.radar.runningCount)===0){_C();}
},_az);}
}
}
function $j(){st.wakeLock.lastRecoveredAt=Date.now();if(st.config.bgThreadSync){if(!st.bgSync.mounted){st.bgSync.attempts=0;_p();}else{$c();}
}
if(st.config.threadRadar){if(!st.radar.attached||st.radar.source!=='entities-visible'){st.radar.attempts=0;_w();}else{$k();}
}
if(st.config.imagePreload){_O();$8();}
if(st.config.litongTheme)$5();if(st.config.longPressContextMenu)_G();if(st.config.quickPhrasesEnabled)$K();if(st.config.codeBlockFold){_T();_c();}
$a();}
var _ab=3;var _aO=3;var _aq=240;var $I=180;var $x=40;var _bX=40;var _aA=3500;var _aV=15000;var _bj=20000;function _aB(_ax,_cf){while(_ax.size>_cf){
var _cO=_ax.values().next().value;if(_cO===undefined)break;_ax.delete(_cO);}
}
function _k(_ax,url,_cf){_ax.add(url);_aB(_ax,_cf);}
function _bf(){var ip=st.imgPreload;return ip.urlQueue.length+ip.inflightUrls+ip.resolveQueue.length+ip.inflightResolves;}
function _2(url){return typeof url==='string'&&(/^https?:\/\//i.test(url)||/^blob:/i.test(url));}
function _S(img){var ip=st.imgPreload;var src=img.currentSrc||img.src||'';if(_2(src)){_k(ip.loadedUrls,src,$I);ip.seenUrls.add(src);_aB(ip.seenUrls,$I);}
if(!img.dataset.t3Decoded){img.dataset.t3Decoded='1';if(typeof img.decode==='function')img.decode().catch(function(){});}
$a();}
function _O(){var ip=st.imgPreload;ip.domFlushTimer=null;if(!st.config.imagePreload)return;try{
var _3=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img, [role="dialog"] img');if(!_3||_3.length===0)_3=doc.querySelectorAll('img');
for(var i=0;i<_3.length;i++){var img=_3[i];if(!img||(img.closest&&(img.closest('[data-slot="sidebar"]')||img.closest('[data-t3-focus-ui]'))))continue;
if(img.getAttribute('loading')==='lazy'||img.loading==='lazy'){try{img.loading='eager';img.setAttribute('loading','eager');}catch(_){}
}
if(img.complete&&img.naturalWidth>0){_S(img);}else if(img.src&&!img.dataset.t3Tracked){img.dataset.t3Tracked='1';(function(target){target.addEventListener('load',function(){
if(st.config.imagePreload)_S(target);},{once:true});})(img);}
}
}catch(_){}
}
function _aW(){var ip=st.imgPreload;if(!st.config.imagePreload||ip.domFlushTimer)return;ip.domFlushTimer=setTimeout(_O,120);}
function _aP(){var ip=st.imgPreload;if(ip.observer||typeof MutationObserver==='undefined'||!doc.body)return;ip.observer=new MutationObserver(_aW);ip.observer.observe(doc.body,{
childList:true,subtree:true,attributes:true,attributeFilter:['src','loading']
});}
function _aX(){var ip=st.imgPreload;if(ip.observer){try{ip.observer.disconnect();}catch(_){}
ip.observer=null;}
if(ip.domFlushTimer){clearTimeout(ip.domFlushTimer);ip.domFlushTimer=null;}
}
async function _aY(){var ip=st.imgPreload;if(st.sharedRegistry&&ip.assetsApi&&ip.sessionStore)return true;if(ip.initPromise)return ip.initPromise;ip.initPromise=(async function(){
try{var _1=$s();var reg=await _v(_1);if(!ip.assetsApi){ip.assetsApi=await $L(_1,/\/assets\/themePalette-[^/?#]+\.js(?:[?#]|$)/i,
/\/assets\/(?:main|ChatMarkdown|ThreadRouteView|ReadOnlyThreadTimeline|utils)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.createUrl==='function'&&typeof v.createUrls==='function')?v:null;}
);}
if(!ip.sessionStore){ip.sessionStore=await $L(_1,/\/assets\/session-[^/?#]+\.js(?:[?#]|$)/i,/\/assets\/(?:runtime|themePalette|main|entities)[^/?#]*\.js(?:[?#]|$)/i,function(v){
return(v&&typeof v==='object'&&typeof v.preparedConnectionValueAtom==='function'&&typeof v.sessionStateAtom==='function')?v:null;}
);}
return Boolean(reg&&ip.assetsApi);}catch(_){return false;}finally{ip.initPromise=null;}
})();return ip.initPromise;}
function _ad(url){var ip=st.imgPreload;if(!st.config.imagePreload||!_2(url))return;if(ip.seenUrls.has(url)||ip.loadedUrls.has(url)||ip.failedUrls.has(url))return;
_k(ip.seenUrls,url,$I);ip.urlQueue.push(url);_aZ();}
function _aZ(){var ip=st.imgPreload;while(st.config.imagePreload&&ip.inflightUrls<_aO&&ip.urlQueue.length>0){var url=ip.urlQueue.shift();
if(!url||ip.loadedUrls.has(url)||ip.failedUrls.has(url))continue;ip.inflightUrls+=1;(function(_a9){var _co=false;var img=new Image();img.decoding='async';
var _cP=setTimeout(function(){_b5(false);},_bj);function _b5(ok){if(_co)return;_co=true;clearTimeout(_cP);ip.inflightUrls=Math.max(0,ip.inflightUrls-1);if(ok){
_k(ip.loadedUrls,_a9,$I);if(typeof img.decode==='function')img.decode().catch(function(){});ip.warmRing.push(img);while(ip.warmRing.length>_bX)ip.warmRing.shift();}else{
_k(ip.failedUrls,_a9,$I);try{img.src='';}catch(_){}
}
$a();_aZ();}
img.addEventListener('load',function(){_b5(true);},{once:true});img.addEventListener('error',function(){_b5(false);},{once:true});img.src=_a9;})(url);}
}
function _bF(environmentId){var reg=st.sharedRegistry;var ip=st.imgPreload;if(reg&&ip.sessionStore&&typeof ip.sessionStore.preparedConnectionValueAtom==='function'){try{
var _b6=reg.get(ip.sessionStore.preparedConnectionValueAtom(environmentId));if(_b6&&_b6._tag==='Some'&&_b6.value&&typeof _b6.value.httpBaseUrl==='string'){
return _b6.value.httpBaseUrl;}
}catch(_){}
}
if(reg&&reg.nodes instanceof Map){var _b4=reg.nodes.values();var _aT;while(!(_aT=_b4.next()).done){var _4=_aT.value;
var lbl=_4&&_4.atom&&Array.isArray(_4.atom.label)?_4.atom.label[0]:'';if(typeof lbl==='string'&&lbl.indexOf('preparedConnection')!==-1&&lbl.indexOf(environmentId)!==-1){
var v=_4._value;var _E=v&&v._tag==='Success'?v.value:v;if(_E&&_E._tag==='Some'&&_E.value&&typeof _E.value.httpBaseUrl==='string'){return _E.value.httpBaseUrl;}
}
}
}
return null;}
function _bk(envId,res){if(!res)return'';if(res._tag==='attachment')return envId+'|att|'+res.attachmentId;
if(res._tag==='media-file')return envId+'|mf|'+(res.threadId||'')+'|'+(res.path||'');return envId+'|'+JSON.stringify(res);}
function _i(envId,resource){var ip=st.imgPreload;if(!st.config.imagePreload||!envId||!resource)return;var key=_bk(envId,resource);if(!key||ip.seenResources.has(key))return;
ip.seenResources.add(key);_aB(ip.seenResources,_aq);ip.resolveQueue.push({envId:envId,resource:resource});_5();}
function _5(){var ip=st.imgPreload;var reg=st.sharedRegistry;while(st.config.imagePreload&&ip.inflightResolves<_ab&&ip.resolveQueue.length>0){var job=ip.resolveQueue.shift();
if(!job||!reg||!ip.assetsApi)continue;ip.inflightResolves+=1;(function(_df){var done=false;var unsub=null;var _dq=setTimeout(_a_,_aV);function _a_(){if(done)return;done=true;
clearTimeout(_dq);if(typeof unsub==='function'){try{unsub();}catch(_){}
}
ip.inflightResolves=Math.max(0,ip.inflightResolves-1);_5();}
try{var _dr=ip.assetsApi.createUrl({environmentId:_df.envId,input:{resource:_df.resource}
});unsub=reg.subscribe(_dr,function(res){if(!res)return;if(res._tag==='Success'&&res.value&&typeof res.value.relativeUrl==='string'){var rel=res.value.relativeUrl;var _y=null;
if(/^https?:\/\//i.test(rel)){_y=rel;}else{var _cp=_bF(_df.envId);if(_cp){try{_y=new URL(rel,_cp).toString();}catch(_){}
}
}
_a_();if(_y)_ad(_y);}else if(res._tag==='Failure'){_a_();}
},{immediate:true});}catch(_){_a_();}
})(job);}
}
function _ac(rawTarget){if(!rawTarget)return null;var _V=rawTarget.trim().replace(/^<|>$/g,'');if(!_V||/^(?:data:|blob:|#)/i.test(_V))return null;try{_V=decodeURI(_V);}catch(_){}
if(/^https?:\/\//i.test(_V))return{kind:'url',value:_V};var _cq=_V.split('#')[0].split('?')[0];if(!/\.(?:png|jpe?g|webp|gif|bmp|avif|svg)$/i.test(_cq))return null;var $U=_cq;
if(/^file:\/\/\/[a-zA-Z]:[\\/]/.test($U)){$U=$U.slice('file:///'.length);}else if(/^file:\/\//i.test($U)){$U=$U.slice('file://'.length);}
return $U?{kind:'path',value:$U}:null;}
function $C(markdown,envId,threadId,$G){if(typeof markdown!=='string'||markdown.indexOf('![')===-1)return;
var _ds=/!\[[^\]]*\]\((?:<([^>]+)>|([^)\s]+))(?:\s+(?:"[^"]*"|'[^']*'))?\)/g;var _bG=[];var m;while((m=_ds.exec(markdown))!==null)_bG.push(m[1]||m[2]);
for(var i=_bG.length-1;i>=0&&$G.count<$x;i--){var $i=_ac(_bG[i]);if(!$i)continue;$G.count+=1;if($i.kind==='url')_ad($i.value);
else _i(envId,{_tag:'media-file',threadId:threadId,path:$i.value});}
}
function _f(attachments,envId,$G){if(!Array.isArray(attachments)||attachments.length===0)return;for(var i=attachments.length-1;i>=0&&$G.count<$x;i--){var att=attachments[i];
if(!att||att.type!=='image'||!att.id)continue;$G.count+=1;_i(envId,{_tag:'attachment',attachmentId:att.id});}
}
async function $8(){if(!st.config.imagePreload)return;var _dG=await _aY();var reg=st.sharedRegistry;if(!st.config.imagePreload||!_dG||!reg||!(reg.nodes instanceof Map))return;
var _cQ='environment-thread-state:';var _b4=reg.nodes.values();var _aT;while(!(_aT=_b4.next()).done){var _4=_aT.value;
var lbl=_4&&_4.atom&&Array.isArray(_4.atom.label)?_4.atom.label[0]:'';if(typeof lbl!=='string'||lbl.indexOf(_cQ)!==0)continue;var _c_=lbl.slice(_cQ.length);
var sep=_c_.indexOf('\u0000');if(sep<=0)continue;var envId=_c_.slice(0,sep);var threadId=_c_.slice(sep+1);if(!envId||!threadId)continue;var val=_4._value;
if(val&&val._tag==='Success')val=val.value;if(!val||!val.data||val.data._tag!=='Some'||!val.data.value)continue;var _n=val.data.value;var $G={count:0};
if(Array.isArray(_n.visibleTurnItems)){for(var vi=_n.visibleTurnItems.length-1;vi>=0&&$G.count<$x;vi--){var _bs=_n.visibleTurnItems[vi];var item=_bs&&_bs.item?_bs.item:_bs;
if(!item)continue;_f(item.attachments,envId,$G);if(typeof item.text==='string')$C(item.text,envId,threadId,$G);
if(typeof item.markdown==='string')$C(item.markdown,envId,threadId,$G);}
}
if(Array.isArray(_n.messages)){for(var mi=_n.messages.length-1;mi>=0&&$G.count<$x;mi--){var msg=_n.messages[mi];if(!msg)continue;_f(msg.attachments,envId,$G);
if(typeof msg.text==='string')$C(msg.text,envId,threadId,$G);}
}
}
}
function $J(){var ip=st.imgPreload;if(st.config.imagePreload){_aP();_O();if(!ip.initialScanTimer){ip.initialScanTimer=setTimeout(function(){ip.initialScanTimer=null;$8();},800);}
if(!ip.scanTimer){ip.scanTimer=setInterval($8,_aA);}
}else{_aX();if(ip.initialScanTimer){clearTimeout(ip.initialScanTimer);ip.initialScanTimer=null;}
if(ip.scanTimer){clearInterval(ip.scanTimer);ip.scanTimer=null;}
ip.urlQueue.length=0;ip.resolveQueue.length=0;ip.warmRing.length=0;}
$a();}
var _dy=['[data-t3-focus-ui="true"]{','--a:rgba(255,255,255,0.94);--b:rgba(15,23,42,0.08);--c:0 22px 54px rgba(15,23,42,0.16),0 2px 10px rgba(15,23,42,0.06);',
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
].join('');function $t(){_cA(_ch,_dy,true);}
function $D(el,_bn){if(el)el.setAttribute('data-t3-dark',_bn?'1':'0');return el;}
function mk(tag,cls,txt,_F){var el=doc.createElement(tag);if(cls)el.setAttribute('class',cls);if(txt!==undefined&&txt!==null)el.textContent=txt;if(_F)_F.appendChild(el);return el;}
function $5(){var _F=doc.head||doc.documentElement;if(!_F)return;var $z=doc.getElementById($3);if(!st.config.litongTheme){if($z&&$z.parentNode)$z.parentNode.removeChild($z);
if(st.cssObserver){try{st.cssObserver.disconnect();}catch(_){}
st.cssObserver=null;}
return;}
if(!$z){$z=doc.createElement('style');$z.id=$3;}
if($z.textContent!==_br)$z.textContent=_br;if($z.parentNode!==_F||_F.lastElementChild!==$z){_F.appendChild($z);}
if(!st.cssObserver&&typeof MutationObserver!=='undefined'){st.cssObserver=new MutationObserver(function(){if(!st.config.litongTheme)return;var cur=doc.getElementById($3);
var p=doc.head||doc.documentElement;if(!cur||!p||p.lastElementChild===cur)return;var now=Date.now();if(now-st.cssMoveWindowStart>1000){st.cssMoveWindowStart=now;st.cssMoveCount=0;}
if(st.cssMoveCount>=8)return;st.cssMoveCount+=1;p.appendChild(cur);});st.cssObserver.observe(_F,{childList:true});}
}
var _bH=['[data-slot="sidebar"] [data-sidebar-row],','[data-slot="sidebar"] [data-sidebar-row] *:not(input):not(textarea):not([contenteditable="true"]),',
'[data-slot="sidebar"] [role="option"],','[data-slot="sidebar"] [role="option"] *:not(input):not(textarea):not([contenteditable="true"]) {',
'  -webkit-touch-callout: none !important;','  -webkit-user-select: none !important;','  user-select: none !important;','}','[data-slot="sidebar"] input,',
'[data-slot="sidebar"] textarea,','[data-slot="sidebar"] [contenteditable="true"] {','  -webkit-touch-callout: default !important;','  -webkit-user-select: text !important;',
'  user-select: text !important;','}'
].join('\n');function _G(){_cA(_s,_bH,st.config.longPressContextMenu);}
function _l(e){return(e&&typeof e.pointerId==='number')?e.pointerId:0;}
function _ar(el){if(!el||el.nodeType!==1)return false;var tag=el.tagName?el.tagName.toUpperCase():'';if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return true;
if(el.isContentEditable)return true;if(typeof el.getAttribute==='function'){var ce=el.getAttribute('contenteditable');if(ce===''||ce==='true'||ce==='plaintext-only')return true;}
return false;}
function _ae(el){if(!el||el.nodeType!==1)return false;if(typeof el.getAttribute==='function'){if(el.getAttribute('data-t3-focus-ui')==='true')return true;
if(el.getAttribute('role')==='menu')return true;}
if(el.classList&&typeof el.classList.contains==='function'&&el.classList.contains('dropdown-glass')){return true;}
return false;}
function _b7(el){var cur=(el&&el.nodeType===3)?el.parentNode:el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('.dropdown-glass, [role="menu"]'))return true;
}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(_ae(cur)&&(!cur.getAttribute||cur.getAttribute('data-t3-focus-ui')!=='true'))return true;cur=cur.parentNode;}
return false;}
function _P(el){if(!el)return false;try{var keys=Object.getOwnPropertyNames(el);for(var i=0;i<keys.length;i++){var k=keys[i];if(k.indexOf('__reactProps$')===0){var _dj=el[k];
if(_dj&&typeof _dj.onContextMenu==='function')return true;}
}
}catch(_){}
return false;}
function _bt(el){var cur=el;if(cur&&typeof cur.closest==='function'){try{if(cur.closest('[data-slot="sidebar"]'))return true;}catch(_){}
}
while(cur&&cur!==document&&cur!==doc.documentElement){if(typeof cur.getAttribute==='function'&&cur.getAttribute('data-slot')==='sidebar')return true;cur=cur.parentNode;}
return false;}
function _as(_c6){var el=_c6;if(el&&el.nodeType===3)el=el.parentNode;if(!el||el.nodeType!==1)return null;var _aC=el;while(_aC&&_aC!==document&&_aC!==doc.documentElement){
if(_ar(_aC)||_ae(_aC))return null;_aC=_aC.parentNode;}
var cur=el;while(cur&&cur!==document&&cur!==doc.body&&cur!==doc.documentElement&&cur.id!=='root'){if(typeof cur.oncontextmenu==='function')return cur;if(_P(cur))return cur;
if(typeof cur.getAttribute==='function'){if(cur.getAttribute('data-sidebar-row')!==null)return cur;if(cur.getAttribute('role')==='option'&&_bt(cur))return cur;
if(cur.getAttribute('data-thread-item')!==null||cur.getAttribute('data-testid')==='sidebar-project-folder'){if(typeof cur.querySelector==='function'){
var row=cur.querySelector('[data-sidebar-row]');if(row)return row;}
}
}
cur=cur.parentNode;}
return null;}
function _t(x,y){if(!document||!doc.body||typeof doc.createElement!=='function')return;try{$t();var _H=mk('div','t3f-ripple');_H.setAttribute('data-t3-focus-ui','true');
_H.style.cssText='left:'+Math.round(x-20)+'px;top:'+Math.round(y-20)+'px;';doc.body.appendChild(_H);var _cr=function(){_H.style.transform='scale(1.15)';_H.style.opacity='0';};
if(typeof requestAnimationFrame==='function')requestAnimationFrame(_cr);else setTimeout(_cr,16);setTimeout(function(){if(_H.parentNode)_H.parentNode.removeChild(_H);},260);
}catch(_){}
}
function $b(){var lp=st.longPress;if(lp.timer){clearTimeout(lp.timer);lp.timer=null;}
lp.pointerId=null;lp.rawTarget=null;lp.target=null;}
function _I(){var lp=st.longPress;lp.timer=null;if(!st.config.longPressContextMenu||!lp.target||lp.target.isConnected===false){$b();return;}
var target=lp.target;var rawTarget=(lp.rawTarget&&lp.rawTarget.isConnected!==false)?lp.rawTarget:target;var _dH=(lp.pointerId!==null)?lp.pointerId:0;
var _dt=lp.pointerType||'touch';var clientX=lp.lastX;var clientY=lp.lastY;var screenX=lp.screenX;var screenY=lp.screenY;lp.triggered=true;lp.suppressNativeCtxUntil=Date.now()+900;
if(typeof PointerEvent==='function'&&rawTarget&&typeof rawTarget.dispatchEvent==='function'){lp.ignoringSyntheticCancel=true;try{
rawTarget.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,cancelable:true,composed:true,pointerId:_dH,pointerType:_dt,isPrimary:true
}));}catch(_){}finally{lp.ignoringSyntheticCancel=false;}
}
try{var sel=(typeof window.getSelection==='function')?window.getSelection():null;if(sel&&sel.rangeCount>0&&typeof sel.removeAllRanges==='function')sel.removeAllRanges();}catch(_){}
var _bu=false;lp.dispatchingSynthetic=true;try{var _bv=null;if(typeof MouseEvent==='function'){_bv=new MouseEvent('contextmenu',{bubbles:true,cancelable:true,composed:true,view:$w,
button:2,buttons:2,clientX:clientX,clientY:clientY,screenX:screenX,screenY:screenY
});}else if(document&&typeof doc.createEvent==='function'){_bv=doc.createEvent('MouseEvents');_bv.initMouseEvent('contextmenu',true,true,$w,0,screenX,screenY,clientX,clientY,
false,false,false,false,2,null
);}
if(_bv&&typeof target.dispatchEvent==='function'){target.dispatchEvent(_bv);_bu=true;}
}catch(_){}finally{lp.dispatchingSynthetic=false;}
if(_bu){lp.triggerCount+=1;_t(clientX,clientY);try{if(typeof navigator!=='undefined'&&typeof navigator.vibrate==='function')navigator.vibrate(15);}catch(_){}
$a();}
}
function _W(){var lp=st.longPress;if(lp.installed||typeof window==='undefined'||typeof window.addEventListener!=='function')return;lp.installed=true;
window.addEventListener('pointerdown',function(e){if(!st.config.longPressContextMenu)return;if(e.isPrimary===false){$b();return;}
lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;$b();if(e.pointerType==='mouse')return;
if(typeof e.button==='number'&&e.button!==0)return;var target=_as(e.target);if(!target)return;lp.pointerId=_l(e);lp.pointerType=e.pointerType||'touch';
lp.rawTarget=(e.target&&e.target.nodeType===3)?e.target.parentNode:e.target;lp.target=target;lp.startX=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:0;
lp.startY=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:0;lp.lastX=lp.startX;lp.lastY=lp.startY;
lp.screenX=(typeof e.screenX==='number'&&Number.isFinite(e.screenX))?e.screenX:lp.startX;lp.screenY=(typeof e.screenY==='number'&&Number.isFinite(e.screenY))?e.screenY:lp.startY;
lp.timer=setTimeout(_I,_bW);},true);window.addEventListener('pointermove',function(e){if(!lp.timer||_l(e)!==lp.pointerId)return;
var cx=(typeof e.clientX==='number'&&Number.isFinite(e.clientX))?e.clientX:lp.lastX;var cy=(typeof e.clientY==='number'&&Number.isFinite(e.clientY))?e.clientY:lp.lastY;lp.lastX=cx;
lp.lastY=cy;if(typeof e.screenX==='number'&&Number.isFinite(e.screenX))lp.screenX=e.screenX;if(typeof e.screenY==='number'&&Number.isFinite(e.screenY))lp.screenY=e.screenY;
if(Math.hypot(cx-lp.startX,cy-lp.startY)>_aR)$b();},true);window.addEventListener('pointerup',function(e){if(lp.pointerId===null||_l(e)!==lp.pointerId)return;if(lp.triggered){
if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$b();},true);window.addEventListener('pointercancel',function(e){if(lp.ignoringSyntheticCancel)return;if(lp.pointerId===null||_l(e)!==lp.pointerId)return;if(lp.triggered){
lp.suppressTouchEndUntil=Date.now()+300;lp.suppressClickUntil=Date.now()+600;lp.triggered=false;}
$b();},true);window.addEventListener('touchstart',function(e){if(!st.config.longPressContextMenu)return;if(e.touches&&e.touches.length>1)$b();else if(!lp.triggered){
lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
},{capture:true,passive:true});window.addEventListener('touchend',function(e){if(!st.config.longPressContextMenu)return;if(lp.triggered||Date.now()<lp.suppressTouchEndUntil){
if(e.cancelable!==false&&typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();lp.suppressTouchEndUntil=0;}
},{capture:true,passive:false});window.addEventListener('scroll',function(){if(lp.timer)$b();},{capture:true,passive:true});window.addEventListener('contextmenu',function(e){
if(!lp.dispatchingSynthetic&&(lp.triggered||Date.now()<lp.suppressNativeCtxUntil)){if(typeof e.preventDefault==='function')e.preventDefault();
if(typeof e.stopPropagation==='function')e.stopPropagation();if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();}
},true);['click','mousedown','mouseup'].forEach(function(_c7){window.addEventListener(_c7,function(e){if(Date.now()<lp.suppressClickUntil&&!_b7(e.target)){
if(typeof e.preventDefault==='function')e.preventDefault();if(typeof e.stopPropagation==='function')e.stopPropagation();
if(typeof e.stopImmediatePropagation==='function')e.stopImmediatePropagation();if(_c7==='click')lp.suppressClickUntil=0;}
},true);});}
function $P(){var lp=st.longPress;_G();if(!st.config.longPressContextMenu){$b();lp.triggered=false;lp.suppressTouchEndUntil=0;lp.suppressClickUntil=0;lp.suppressNativeCtxUntil=0;}
$a();}
var _bY=2500;var _6=2000;var _a0=35;function $u(v){if(typeof v==='number')return Number.isFinite(v)?v:0;if(typeof v==='string'){var _a$=v.trim();if(!_a$)return 0;
if(/^\d+$/.test(_a$)){var num=Number(_a$);return Number.isFinite(num)?num:0;}
var $i=Date.parse(_a$);return Number.isFinite($i)?$i:0;}
return 0;}
function _a1(raw){if(!raw||typeof raw!=='object')return'';if(raw.latestRun&&typeof raw.latestRun==='object'){return String(raw.latestRun.runId||raw.latestRun.id||'');}
return String(raw.latestRunId||raw.runId||'');}
function _bI(raw,pendingCount){var completedAtMs=0,runStatus='';
function res(b,r,k,ls){return{bucket:b,reason:r||'',attentionKey:k||'',completedAtMs:completedAtMs,latestRunStatus:ls!==undefined?ls:runStatus};}
if(!raw||typeof raw!=='object')return res('idle');var rt=(raw.runtime&&typeof raw.runtime==='object')?raw.runtime:null;var rts=String((rt&&rt.status)||'').toLowerCase();
var _dM=String((rt&&rt.lastErrorClass)||'').toLowerCase();var lt=(raw.latestRun&&typeof raw.latestRun==='object')?raw.latestRun:null;
runStatus=String((lt&&(lt.status||lt.state||lt.phase))||raw.runStatus||raw.status||raw.phase||'').toLowerCase();var runId=_a1(raw);
completedAtMs=Math.max($u(lt&&lt.completedAt),$u(raw.completedAt));var _at=$u(raw.lastVisitedAt);
var _dN=completedAtMs>0&&runStatus!=='interrupted'&&runStatus!=='cancelled'&&(_at<=0||completedAtMs>_at);
var _c$=runStatus==='failed'&&(_at<=0||completedAtMs<=0||completedAtMs>_at);var _dO=String(raw.attentionReason||raw.blockedReason||raw.error||'').toLowerCase();
var _au=Number(pendingCount||raw.pendingRequestCount||raw.pendingApprovalCount||0);if(Array.isArray(raw.pendingRequests))_au=Math.max(_au,raw.pendingRequests.length);
if(Array.isArray(raw.pendingApprovals))_au=Math.max(_au,raw.pendingApprovals.length);var sub=String(raw.pendingSubagentRequest||'').toLowerCase();
if(raw.hasPendingApprovals===true||sub==='approval'||raw.needsApproval===true||runStatus==='approval'||runStatus==='needs_approval'||_au>0)return res('attention','approval','approval:'+(runId||_au||'1'));
if(raw.hasPendingUserInput===true||sub==='user_input'||raw.needsInput===true||runStatus==='input'||runStatus==='needs_input'||(!rt&&!lt&&String(raw.status||'').toLowerCase()==='waiting'))return res('attention','input','input:'+(runId||'1'));
if(Number(raw.pendingGuestMessageCount||0)>0||runStatus==='request')return res('attention','request','request:'+Number(raw.pendingGuestMessageCount||1));
if((rts==='failed'&&_dM==='usage_limit')||runStatus==='limited')return res('attention','limited','limited:'+(runId||'1'));
if(rts==='failed'||raw.hasError===true||_dO==='failed'||(/^(?:failed|error|errored)$/.test(runStatus)&&(_c$||!rt)))return res('attention','failed','failed:'+(runId||completedAtMs||'1'));
if(/^(?:preparing|queued|starting|running|waiting)$/.test(rts)||/^(?:preparing|queued|starting|running|working|waiting_for_children)$/.test(runStatus)||raw.isRunning===true||raw.running===true)
return res('running',(rts==='running'&&raw.blockedOnThreadWait===true)?'waiting':(rts||runStatus||'running'));
if(!raw.hasPendingUserInput&&raw.interactionMode==='plan'&&raw.hasActionableProposedPlan===true)return res('attention','plan','plan:'+(runId||'1'));
if((runStatus==='completed'&&_dN)||(completedAtMs===0&&_at===0&&/^(?:completed|done|succeeded)$/.test(runStatus))||raw.unread===true||raw.hasUnread===true||Number(raw.unreadCount||0)>0)return res('completed','completed','',runStatus||'completed');
return res('idle');}
function _av(envId,threadId){if(envId&&threadId)return'/'+encodeURIComponent(envId)+'/'+encodeURIComponent(threadId);if(threadId)return'/'+encodeURIComponent(threadId);return'';}
function $1(val){if(!val)return[];if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;if(!val)return[];if(Array.isArray(val))return val;
if(typeof Symbol!=='undefined'&&Symbol.iterator&&typeof val[Symbol.iterator]==='function'){var _bJ=[];try{for(var _ba of val){
if(Array.isArray(_ba)&&_ba.length===2&&_ba[1]&&typeof _ba[1]==='object')_bJ.push(_ba[1]);else _bJ.push(_ba);}
return _bJ;}catch(_){}
}
if(val instanceof Map||(typeof val.forEach==='function'&&typeof val.size==='number')){var arr=[];val.forEach(function(item){arr.push(item);});return arr;}
if(typeof val==='object')return Object.keys(val).map(function(k){return val[k];});return[];}
function _bK(val){var set=Object.create(null);if(!val)return set;if(typeof val==='object'&&val._tag==='Success'&&'value'in val)val=val.value;try{
if(val&&typeof val.forEach==='function')val.forEach(function(k){set[String(k)]=true;});else if(Array.isArray(val)){for(var i=0;i<val.length;i++)set[String(val[i])]=true;}
}catch(_){}
return set;}
function $Q(item){if(!item||typeof item!=='object'||typeof item.id!=='string')return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item||'cwd'in item)return true;if((typeof item.title==='string'||typeof item.name==='string')&&
!('projectId'in item)&&!('latestRun'in item)&&!('runtime'in item)&&!('archivedAt'in item)&&!('threadId'in item)&&!('status'in item)&&!('isRunning'in item)
)return true;return false;}
function _aD(item){if(!item||typeof item!=='object')return false;if($Q(item))return false;
if('workspaceRoot'in item||'memberProjects'in item||'physicalProjectKey'in item)return false;var _dI=typeof item.id==='string'||typeof item.threadId==='string';
if(!_dI)return false;return('projectId'in item||'latestRun'in item||'runtime'in item||'hasPendingApprovals'in item||'hasPendingUserInput'in item||'archivedAt'in item||
'lastVisitedAt'in item||'pendingGuestMessageCount'in item||'status'in item||'phase'in item||'isRunning'in item||'unread'in item||'hasUnread'in item||'unreadCount'in item
);}
function $W($f,atom,$A){try{var val=$f.get(atom);var _u=$1(val);if(_u.length===0)return;var _cE=_u[0];if(!$A.projectsAtom&&$Q(_cE)){$A.projectsAtom=atom;return;}
if(!$A.threadsAtom&&_aD(_cE)){$A.threadsAtom=atom;if(!$A.source)$A.source='duck-node';return;}
if(!$A.pendingAtom&&val instanceof Map&&_u.length>0&&Array.isArray(_cE)){$A.pendingAtom=atom;}
}catch(_){}
}
function _aE($r,$A){if(!$r||typeof $r!=='object')return;if('visibleThreadShellsAtom'in $r&&$V($r.visibleThreadShellsAtom)){$A.threadsAtom=$r.visibleThreadShellsAtom;
$A.source='entities-visible';}else if('threadShellsAtom'in $r&&$V($r.threadShellsAtom)&&$A.source!=='entities-visible'){$A.threadsAtom=$r.threadShellsAtom;$A.source='entities-all';
}
if('projectsAtom'in $r&&$V($r.projectsAtom))$A.projectsAtom=$r.projectsAtom;if('hiddenThreadKeysAtom'in $r&&$V($r.hiddenThreadKeysAtom))$A.hiddenKeysAtom=$r.hiddenThreadKeysAtom;}
async function _a2($f,$M){var _z={threadsAtom:null,projectsAtom:null,hiddenKeysAtom:null,pendingAtom:null,source:''};var _cF=/\/assets\/entities-[^/?#]+\.js(?:[?#]|$)/i;
for(var i=0;i<$M.length;i++){var url=$M[i];if(!_cF.test(url))continue;try{var mod=await import(url);var keys=Object.keys(mod);for(var k=0;k<keys.length;k++)_aE(mod[keys[k]],_z);
if(!_z.threadsAtom||!_z.projectsAtom){for(var j=0;j<keys.length;j++){var _bl=mod[keys[j]];if($V(_bl))$W($f,_bl,_z);else if(_bl&&typeof _bl==='object'){var _bL=Object.keys(_bl);
for(var s=0;s<_bL.length;s++){if($V(_bl[_bL[s]]))$W($f,_bl[_bL[s]],_z);}
}
}
}
}catch(_){}
}
if(_z.threadsAtom&&_z.projectsAtom)return _z;if($f&&$f.nodes instanceof Map){$f.nodes.forEach(function(_,_cx){if($V(_cx))$W($f,_cx,_z);});}
return _z;}
function _ak(){var items=[];try{var _bb=doc.querySelectorAll('a[href]');var _aS=Object.create(null);for(var i=0;i<_bb.length;i++){var a=_bb[i];var href=a.getAttribute('href')||'';
var m=href.match(/^\/([^/?#]+)\/([^/?#]+)(?:[?#]|$)/);if(!m)continue;var envId=decodeURIComponent(m[1]);var threadId=decodeURIComponent(m[2]);
if(envId==='assets'||envId==='settings'||envId==='api')continue;var key=envId+':'+threadId;if(_aS[key])continue;_aS[key]=true;
var title=(a.textContent||'').replace(/\s+/g,' ').trim();if(!title)continue;var cls=(a.className||'')+' '+(a.innerHTML||'');var bucket='idle';var reason='';
if(/animate-spin|spinner|running|text-sky-|bg-sky-/i.test(cls)){bucket='running';reason='running';}
else if(/failed|destructive|error|red-|amber-|approval|waiting/i.test(cls)){bucket='attention';reason=/failed|error|red-/i.test(cls)?'failed':'input';}
items.push({id:threadId,environmentId:envId,title:title.slice(0,80),projectName:'',bucket:bucket,reason:reason,attentionKey:bucket==='attention'?(reason+':dom'):'',
completedAtMs:0,latestRunStatus:'',routePath:'/'+m[1]+'/'+m[2],updatedAt:Date.now()-i*1000,runId:''
});}
}catch(_){}
return items;}
function $R($Z,_b,$v,_b0){var _q=Object.create(null);for(var p=0;p<_b.length;p++){var _n=_b[p];if(_n&&typeof _n.id==='string'){var _b8=String(_n.title||_n.name||'').trim();if(_b8){
_q[_n.id]=_b8;if(_n.environmentId)_q[String(_n.environmentId)+':'+_n.id]=_b8;}
}
}
var _a3=_bK(_b0);var _Q=Object.create(null);if($v instanceof Map){$v.forEach(function(val,key){var count=Array.isArray(val)?val.length:Number(val||0);
if(key&&count>0)_Q[String(key)]=count;});}else if($v&&typeof $v==='object'){Object.keys($v).forEach(function(key){
var count=Array.isArray($v[key])?$v[key].length:Number($v[key]||0);if(count>0)_Q[String(key)]=count;});}
var $N=[];for(var i=0;i<$Z.length;i++){var t=$Z[i];if(!t||typeof t!=='object'||$Q(t))continue;if(t.archived===true||t.deleted===true)continue;
if(t.archivedAt!==null&&t.archivedAt!==undefined&&t.archivedAt!=='')continue;var id=String(t.id||t.threadId||'');if(!id)continue;var envId=String(t.environmentId||t.envId||'');
if(_a3[envId+'\u0000'+id]||_a3[envId+':'+id]||_a3[id])continue;var _bw=String(t.projectId||'');var title=String(t.title||t.name||'未命名会话').trim();var cls=_bI(t,_Q[id]||0);
var updatedAt=Math.max($u(t.updatedAt),$u(t.lastActivityAt),$u(t.latestUserMessageAt),$u(t.latestRun&&(t.latestRun.completedAt||t.latestRun.startedAt||t.latestRun.requestedAt)),
$u(t.runtime&&t.runtime.updatedAt),$u(t.createdAt),0
);var _da=String(t.projectName||(_bw&&envId&&_q[envId+':'+_bw])||(_bw&&_q[_bw])||''
);$N.push({id:id,environmentId:envId,title:title.slice(0,96),projectName:_da.slice(0,48),bucket:cls.bucket,reason:cls.reason,attentionKey:cls.attentionKey,
completedAtMs:cls.completedAtMs,latestRunStatus:cls.latestRunStatus,routePath:_av(envId,id),updatedAt:updatedAt,runId:_a1(t)
});}
var _bx={attention:0,running:1,completed:2,idle:3};$N.sort(function(a,b){var wa=_bx[a.bucket]!==undefined?_bx[a.bucket]:4;var wb=_bx[b.bucket]!==undefined?_bx[b.bucket]:4;
if(wa!==wb)return wa-wb;return(b.updatedAt||0)-(a.updatedAt||0);});var attentionCount=0;var runningCount=0;var completedCount=0;for(var n=0;n<$N.length;n++){
if($N[n].bucket==='attention')attentionCount+=1;else if($N[n].bucket==='running')runningCount+=1;else if($N[n].bucket==='completed')completedCount+=1;}
return{attentionCount:attentionCount,runningCount:runningCount,completedCount:completedCount,totalCount:$N.length,threads:$N.slice(0,40)
};}
function _bM(kind){if(!st.config.radarSound)return;try{var Ctx=$w.AudioContext||$w.webkitAudioContext||(typeof AudioContext!=='undefined'?AudioContext:null);if(!Ctx)return;
var ctx=new Ctx();var now=ctx.currentTime;var _dk=(kind==='failed')?[520,420]:(kind==='attention'?[660,880]:[587,784]);for(var i=0;i<_dk.length;i++){var osc=ctx.createOscillator();
var gain=ctx.createGain();osc.type='sine';osc.frequency.value=_dk[i];var t0=now+i*0.11;gain.gain.setValueAtTime(0.0001,t0);gain.gain.exponentialRampToValueAtTime(0.08,t0+0.02);
gain.gain.exponentialRampToValueAtTime(0.0001,t0+0.14);osc.connect(gain);gain.connect(ctx.destination);osc.start(t0);osc.stop(t0+0.16);}
setTimeout(function(){try{ctx.close();}catch(_){}},600);}catch(_){}
}
function _7(){if(st.toast.timer){clearTimeout(st.toast.timer);st.toast.timer=null;}
if(st.toast.el&&st.toast.el.parentNode){st.toast.el.parentNode.removeChild(st.toast.el);}
st.toast.el=null;}
function _aw(_ao){if(!document||!doc.body||typeof doc.createElement!=='function')return;$t();_7();var box=mk('div','t3f-toast');box.setAttribute('data-t3-focus-ui','true');
$D(box,$H());if(_ao.onClick)box.style.cursor='pointer';var dot=mk('span','t3f-dot','',box);dot.style.background=_ao.dotColor||'#3B82F6';var _cs=mk('div','t3f-col','',box);
mk('div','t3f-tt',_ao.title||'',_cs);if(_ao.sub)mk('div','t3f-st',_ao.sub,_cs);if(_ao.actionLabel)mk('span','t3f-tact',_ao.actionLabel,box);if(_ao.onClick){
box.addEventListener('click',function(){var fn=_ao.onClick;_7();fn();});}
doc.body.appendChild(box);st.toast.el=box;st.toast.timer=setTimeout(_7,_ao.durationMs||4800);}
function _R(text,_dg){var dot=_dg==='error'?'#EF4444':(_dg==='amber'?'#F59E0B':(_dg==='green'?'#22C55E':'#3B82F6'));_aw({title:text,dotColor:dot,durationMs:2400});}
function _af(kind,reason){if(reason==='approval')return'待审批';if(reason==='input')return'待输入';if(reason==='plan')return'方案待确认';if(reason==='request')return'有新消息';
if(reason==='limited')return'额度受限';if(kind==='failed'||reason==='failed')return'执行出错';if(kind==='completed')return'已完成';if(reason==='waiting')return'等待中';return'运行中';}
function $$(item,kind){st.radar.alertCount+=1;var _cR=_af(kind,item&&item.reason);var dotColor=(kind==='failed')?'#EF4444':(kind==='completed'?'#22C55E':'#F59E0B');_bM(kind);_aw({
dotColor:dotColor,title:'['+_cR+'] '+((item&&item.title)||'会话状态更新'),sub:(item&&item.projectName)?(item.projectName+' · 点击立即切换'):'点击立即切换至此会话',actionLabel:'切换',durationMs:4800,
onClick:function(){if(item&&item.id)_a(item.environmentId||'',item.id);}
});}
function _a(environmentId,threadId){var env=String(environmentId||'').trim();var tid=String(threadId||'').trim();if(!tid)return false;try{
var _db=doc.querySelectorAll('[data-sidebar-row]');for(var r=0;r<_db.length;r++){var _cS=_db[r].getAttribute('data-sidebar-row')||'';if(_cS===tid||_cS.indexOf(tid)!==-1){
_db[r].click();return true;}
}
var _bb=doc.querySelectorAll('a[href]');for(var i=0;i<_bb.length;i++){var href=_bb[i].getAttribute('href')||'';
if(href.indexOf('/'+tid)!==-1&&(!env||href.indexOf('/'+env+'/')!==-1)){_bb[i].click();return true;}
}
}catch(_){}
var path=_av(env,tid);try{if(typeof history!=='undefined'&&typeof history.pushState==='function'){history.pushState({},'',path);
if(typeof PopStateEvent==='function')window.dispatchEvent(new PopStateEvent('popstate',{state:{}}));else window.dispatchEvent(new Event('popstate'));setTimeout(function(){
if(location.pathname.indexOf(tid)===-1)location.assign(location.origin+path);},250);return true;}
}catch(_){}
try{location.assign(location.origin+path);}catch(_){}
return true;}
function _al(threads){if(!threads||threads.length===0)return;var r=st.radar;var now=Date.now();var _by=Object.create(null);var _ag=!r.seeded;if(_ag){r.seeded=true;r.seededAt=now;}
var _ck=_ag||(now-r.seededAt)<_6;var _dP=(typeof document==='undefined')?true:(doc.visibilityState!=='hidden');for(var i=0;i<threads.length;i++){var item=threads[i];
var key=(item.environmentId||'')+'::'+item.id;_by[key]={bucket:item.bucket,reason:item.reason,runId:item.runId||'',
completedAtMs:item.completedAtMs||0,attentionKey:item.attentionKey||''
};if(_ck||!st.config.radarAlerts)continue;var _du=Boolean(_dP&&typeof location==='object'&&location.pathname&&location.pathname.indexOf('/'+item.id)!==-1);if(_du)continue;
var _cG=r.prevStates[key];if(!_cG){if(item.attentionKey)$$(item,item.reason==='failed'?'failed':'attention');continue;}
if((_cG.bucket==='running'&&item.bucket==='completed')||(item.completedAtMs>0&&item.completedAtMs>(_cG.completedAtMs||0)&&item.latestRunStatus==='completed')
){$$(item,'completed');}else if(item.attentionKey&&_cG.attentionKey!==item.attentionKey){$$(item,item.reason==='failed'?'failed':'attention');}
}
r.prevStates=_by;}
function $k(){var r=st.radar;if(!st.config.threadRadar)return;var $y=null;if(st.sharedRegistry&&r.threadsAtom){try{var $Z=$1(st.sharedRegistry.get(r.threadsAtom));
var _b=r.projectsAtom?$1(st.sharedRegistry.get(r.projectsAtom)):[];var _cT=r.hiddenKeysAtom?st.sharedRegistry.get(r.hiddenKeysAtom):null;
var $v=r.pendingAtom?st.sharedRegistry.get(r.pendingAtom):null;if($Z.length>0||r.source==='entities-visible'||r.source==='entities-all'){$y=$R($Z,_b,$v,_cT);}
}catch(_){}
}
if(!$y){$y=$R(_ak(),[],null,null);}
r.attentionCount=$y.attentionCount;r.runningCount=$y.runningCount;r.completedCount=$y.completedCount;r.totalCount=$y.totalCount;r.threads=$y.threads;_al($y.threads);$c();var _ct=[
$y.attentionCount,$y.runningCount,$y.completedCount,$y.totalCount,$y.threads.slice(0,8).map(function(x){return x.id+':'+x.bucket+':'+x.reason;}).join('|')
].join('#');if(_ct!==r.lastSnapshotKey){r.lastSnapshotKey=_ct;$a();}else{$2();}
}
function $X(){var r=st.radar;if(r.debounceTimer)return;r.debounceTimer=setTimeout(function(){r.debounceTimer=null;$k();},220);}
async function _w(){var r=st.radar;if(!st.config.threadRadar||r.attaching)return;if(r.attached&&r.source==='entities-visible')return;r.attaching=true;try{var _1=$s();
var $f=await _v(_1);if(!st.config.threadRadar)return;if($f){var _m=await _a2($f,_1);if(_m.threadsAtom&&(!r.attached||_m.threadsAtom!==r.threadsAtom)){
for(var u=0;u<r.unsubs.length;u++){try{r.unsubs[u]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=_m.threadsAtom;r.projectsAtom=_m.projectsAtom;r.hiddenKeysAtom=_m.hiddenKeysAtom;r.pendingAtom=_m.pendingAtom;r.source=_m.source;r.attached=true;
r.attempts=0;try{r.unsubs.push($f.subscribe(_m.threadsAtom,$X));}catch(_){}
if(_m.projectsAtom){try{r.unsubs.push($f.subscribe(_m.projectsAtom,$X));}catch(_){}
}
if(_m.pendingAtom){try{r.unsubs.push($f.subscribe(_m.pendingAtom,$X));}catch(_){}
}
$k();return;}
}
}catch(_){}finally{r.attaching=false;}
r.attempts+=1;$k();if(st.config.threadRadar&&r.attempts<_a0&&(!r.attached||r.source!=='entities-visible')){if(r.retryTimer)clearTimeout(r.retryTimer);
r.retryTimer=setTimeout(_w,1500);}
}
function _g(){var r=st.radar;if(st.config.threadRadar){if(!r.pollTimer){r.pollTimer=setInterval(function(){if(st.config.threadRadar)$k();},_bY);}
if(!r.attached||r.source!=='entities-visible'){r.attempts=0;_w();}else{$k();}
}else{if(r.pollTimer){clearInterval(r.pollTimer);r.pollTimer=null;}
if(r.retryTimer){clearTimeout(r.retryTimer);r.retryTimer=null;}
if(r.debounceTimer){clearTimeout(r.debounceTimer);r.debounceTimer=null;}
for(var i=0;i<r.unsubs.length;i++){try{r.unsubs[i]();}catch(_){}
}
r.unsubs=[];r.threadsAtom=null;r.projectsAtom=null;r.hiddenKeysAtom=null;r.pendingAtom=null;r.attached=false;r.attentionCount=0;r.runningCount=0;r.completedCount=0;r.totalCount=0;
r.threads=[];$c();$a();}
}
function _J(){var _bR=['[data-testid="composer-editor"]','[data-workspace-area="composer"] [contenteditable="true"]','[data-chat-composer-overlay="true"] [contenteditable="true"]',
'[data-workspace-area="composer"] textarea','[data-chat-composer-overlay="true"] textarea','main .ProseMirror[contenteditable="true"]',
'main [contenteditable="true"][role="textbox"]','main textarea','[contenteditable="true"][role="textbox"]'
];for(var i=0;i<_bR.length;i++){try{var _aF=doc.querySelectorAll(_bR[i]);for(var j=0;j<_aF.length;j++){var el=_aF[j];
if(!el||(el.closest&&el.closest('[data-t3-focus-ui]')))continue;var $p=typeof el.getBoundingClientRect==='function'?el.getBoundingClientRect():null;
if(!$p||$p.height===0||($p.width>0&&$p.height>0))return el;}
}catch(_){}
}
var active=doc.activeElement;if(active&&(active.tagName==='TEXTAREA'||active.isContentEditable)&&(!active.closest||!active.closest('[data-t3-focus-ui]'))){return active;}
return null;}
function _aQ(el,text){try{el.focus();}catch(_){}
var value=typeof el.value==='string'?el.value:'';var start=typeof el.selectionStart==='number'?el.selectionStart:value.length;
var end=typeof el.selectionEnd==='number'?el.selectionEnd:value.length;var next=value.slice(0,start)+text+value.slice(end);try{
var _dl=el.tagName==='INPUT'?window.HTMLInputElement.prototype:window.HTMLTextAreaElement.prototype;var _b9=_dl?Object.getOwnPropertyDescriptor(_dl,'value'):null;
if(_b9&&typeof _b9.set==='function')_b9.set.call(el,next);else el.value=next;}catch(_){el.value=next;}
try{el.setSelectionRange(start+text.length,start+text.length);}catch(_){}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){try{el.dispatchEvent(new Event('input',{bubbles:true}));}catch(_){}
}
try{el.dispatchEvent(new Event('change',{bubbles:true}));}catch(_){}
return true;}
function _X(el,text){try{el.focus({preventScroll:true});}catch(_){try{el.focus();}catch(_){}}
var sel=typeof window.getSelection==='function'?window.getSelection():null;if(sel&&typeof doc.createRange==='function'){try{
var _dz=sel.rangeCount>0&&typeof el.contains==='function'&&el.contains(sel.getRangeAt(0).commonAncestorContainer);if(!_dz){var r=doc.createRange();r.selectNodeContents(el);
r.collapse(false);sel.removeAllRanges();sel.addRange(r);}
}catch(_){}
}
var _aG=false;try{if(typeof doc.execCommand==='function')_aG=Boolean(doc.execCommand('insertText',false,text));}catch(_){}
if(!_aG&&typeof DataTransfer==='function'&&typeof ClipboardEvent==='function'){try{var dt=new DataTransfer();dt.setData('text/plain',text);
el.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:dt}));_aG=true;}catch(_){}
}
if(!_aG){try{if(typeof doc.createTextNode==='function'){var _bc=sel&&sel.rangeCount>0?sel.getRangeAt(0):null;var tn=doc.createTextNode(text);if(_bc){_bc.deleteContents();
_bc.insertNode(tn);_bc.setStartAfter(tn);_bc.collapse(true);sel.removeAllRanges();sel.addRange(_bc);}else{el.appendChild(tn);}
}else{el.textContent=(el.textContent||'')+text;}
}catch(_){el.textContent=(el.textContent||'')+text;}
try{if(typeof InputEvent==='function'){el.dispatchEvent(new InputEvent('input',{bubbles:true,cancelable:true,inputType:'insertText',data:text}));}else{
el.dispatchEvent(new Event('input',{bubbles:true}));}
}catch(_){}
}
return true;}
function _K(_bO){var text=typeof _bO==='string'?_bO:String(_bO||'');if(!text)return false;var el=_J();if(!el){_R('未找到当前输入框','amber');return false;}
if(el.tagName==='TEXTAREA'||el.tagName==='INPUT')return _aQ(el,text);return _X(el,text);}
function $K(){var bar=st.phrases.barEl;if(!bar)return;if(!st.config.quickPhrasesEnabled){bar.style.display='none';return;}
var _b_=_J();if(!_b_){bar.style.display='none';return;}
var _a4=null;try{_a4=doc.querySelector('[data-chat-composer-overlay="true"], [data-workspace-area="composer"]')||_b_;}catch(_){_a4=_b_;}
var $p=(_a4&&typeof _a4.getBoundingClientRect==='function')?_a4.getBoundingClientRect():null;var vw=window.innerWidth||1024;var vh=window.innerHeight||768;
var _L=st.config.quickPhrasesCollapsed;if($p&&$p.height>0&&$p.width>0){var _dc=Math.max(8,Math.round(vh-$p.top+6));var _cU=Math.max(10,Math.round($p.left+8));
var _dQ=Math.max(180,Math.min(vw-_cU-62,Math.round($p.width-16)));bar.style.left=_cU+'px';bar.style.bottom=_dc+'px';bar.style.maxWidth=_L?'none':(_dQ+'px');}else{
bar.style.left='16px';bar.style.bottom='84px';bar.style.maxWidth=_L?'none':'calc(100vw - 84px)';}
bar.style.display='flex';}
function $m(){if(!st.config.quickPhrasesEnabled||st.phrases.posTimer)return;st.phrases.posTimer=setTimeout(function(){st.phrases.posTimer=null;$K();},80);}
function $S(){var qp=st.phrases;if(!document||!doc.body)return;if(!st.config.quickPhrasesEnabled){if(qp.barEl&&qp.barEl.parentNode)qp.barEl.parentNode.removeChild(qp.barEl);
qp.barEl=null;return;}
$t();var bar=qp.barEl;if(!bar){bar=mk('div','t3f-qp');bar.id='t3-ipad-quick-phrases';bar.setAttribute('data-t3-focus-ui','true');doc.body.appendChild(bar);qp.barEl=bar;}
$D(bar,$H());var _L=st.config.quickPhrasesCollapsed;bar.innerHTML='';var _a5=mk('button','t3f-qptog',_L?'短语 ›':'短语 ‹',bar);_a5.type='button';
_a5.addEventListener('pointerdown',function(e){if(e&&e.preventDefault)e.preventDefault();});_a5.addEventListener('click',function(){
st.config.quickPhrasesCollapsed=!st.config.quickPhrasesCollapsed;$B(st.config);$S();$a();});if(!_L){var _aF=st.config.quickPhrases||[];for(var i=0;i<_aF.length;i++){(function(_c8){
var _bN=mk('button','t3f-qpchip',_c8,bar);_bN.type='button';_bN.addEventListener('pointerdown',function(e){if(e&&e.preventDefault)e.preventDefault();});
_bN.addEventListener('click',function(){_K(_c8);});})(_aF[i]);}
}
$K();}
function $g(){var qp=st.phrases;if(st.config.quickPhrasesEnabled){if(!qp.installedListeners&&typeof window!=='undefined'&&typeof window.addEventListener==='function'){
qp.installedListeners=true;window.addEventListener('resize',$m,{passive:true});
if(typeof window.visualViewport!=='undefined'&&window.visualViewport&&typeof window.visualViewport.addEventListener==='function'){
window.visualViewport.addEventListener('resize',$m);window.visualViewport.addEventListener('scroll',$m);}
}
if(!qp.observer&&typeof MutationObserver!=='undefined'&&doc.body){qp.observer=new MutationObserver($m);qp.observer.observe(doc.body,{childList:true,subtree:true});}
$S();}else{if(qp.observer){try{qp.observer.disconnect();}catch(_){}
qp.observer=null;}
if(qp.posTimer){clearTimeout(qp.posTimer);qp.posTimer=null;}
$S();}
}
function _r(target){if(!target||target.nodeType!==1)return null;if(typeof target.closest==='function'){
if(target.closest('[data-t3-focus-ui]')||target.closest('[data-slot="sidebar"]')||target.closest('pre[data-t3-fold]')||target.closest('nav')||target.closest('header')){return null;
}
}
var img=(target.tagName&&target.tagName.toUpperCase()==='IMG')?target:(target.closest?target.closest('img'):null);if(!img&&target.closest){
var btn=target.closest('button, a, [role="button"]');if(btn&&typeof btn.querySelectorAll==='function'){var _bS=btn.querySelectorAll('img');if(_bS.length===1)img=_bS[0];}
}
if(!img)return null;if(img.closest&&(img.closest('[data-t3-focus-ui]')||img.closest('[data-slot="sidebar"]')||img.closest('nav')||img.closest('header'))){return null;}
var $p=typeof img.getBoundingClientRect==='function'?img.getBoundingClientRect():null;var w=$p?$p.width:0;var h=$p?$p.height:0;var nw=img.naturalWidth||0;
var nh=img.naturalHeight||0;if(w<44&&h<44&&nw<80&&nh<80)return null;return img;}
function _am(){var out=[];var _aS=Object.create(null);try{var _3=doc.querySelectorAll('main img, [data-timeline-row-id] img, [data-message-id] img, .prose img');
if(!_3||_3.length===0)_3=doc.querySelectorAll('img');for(var i=0;i<_3.length;i++){var im=_r(_3[i]);if(!im)continue;var src=im.currentSrc||im.src||'';if(!src||_aS[src])continue;
_aS[src]=true;out.push({src:src,alt:String(im.alt||'').trim()});}
}catch(_){}
return out;}
function $h(){var lb=st.lightbox;if(!lb.open)return;if(lb.imgEl){
lb.imgEl.style.transform='translate3d('+Math.round(lb.tx)+'px,'+Math.round(lb.ty)+'px,0) scale('+lb.scale.toFixed(3)+')';}
if(lb.infoEl){lb.infoEl.textContent=(lb.index+1)+' / '+lb.items.length+' · '+Math.round(lb.scale*100)+'%';}
}
function closeLightbox(){var lb=st.lightbox;lb.open=false;if(lb.backdropEl&&lb.backdropEl.parentNode)lb.backdropEl.parentNode.removeChild(lb.backdropEl);lb.backdropEl=null;
lb.imgEl=null;lb.infoEl=null;lb.prevBtn=null;lb.nextBtn=null;lb.items=[];lb.scale=1;lb.tx=0;lb.ty=0;}
function _8(_cJ){var lb=st.lightbox;if(!lb.open||lb.items.length<=1)return;lb.index=(lb.index+_cJ+lb.items.length)%lb.items.length;lb.scale=1;lb.tx=0;lb.ty=0;
if(lb.imgEl)lb.imgEl.src=lb.items[lb.index].src;$h();}
function _M(src,alt){if(!src||!document||!doc.body)return false;if(st.lightbox.open)closeLightbox();var items=_am();var idx=-1;for(var i=0;i<items.length;i++){
if(items[i].src===src){idx=i;break;}
}
if(idx===-1){items.unshift({src:src,alt:alt||''});idx=0;}
var lb=st.lightbox;lb.open=true;lb.items=items;lb.index=idx;lb.scale=1;lb.tx=0;lb.ty=0;$t();var $O=mk('div','t3f-lb');$O.setAttribute('data-t3-focus-ui','true');
var _cV=mk('div','t3f-lb-top','',$O);var _dR=mk('div','t3f-lb-info','',_cV);var _cW=mk('div','t3f-lb-acts','',_cV);function _bm(txt,fn){var b=mk('button','t3f-lb-btn',txt,_cW);
b.type='button';b.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();fn();});return b;}
_bm('重置',function(){lb.scale=1;lb.tx=0;lb.ty=0;$h();});_bm('原图',function(){try{window.open(lb.items[lb.index].src,'_blank','noopener');}catch(_){}});_bm('✕',closeLightbox);
var _ah=mk('div','t3f-lb-stage','',$O);var imgEl=mk('img','t3f-lb-img','',_ah);imgEl.src=items[idx].src;imgEl.alt=items[idx].alt||'';if(items.length>1){
var _dm=function(label,_dh,_cJ){var nb=mk('button','t3f-lb-nav',label,_ah);nb.type='button';nb.style[_dh?'left':'right']='12px';
nb.addEventListener('click',function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();_8(_cJ);});return nb;};lb.prevBtn=_dm('‹',true,-1);lb.nextBtn=_dm('›',false,1);}
var $e={mode:'',startDist:1,startScale:1,sx:0,sy:0,stx:0,sty:0,moved:false,lastTap:0};_ah.addEventListener('touchstart',function(e){if(!e.touches)return;$e.moved=false;
if(e.touches.length===2){$e.mode='pinch';$e.startDist=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
$e.startScale=lb.scale;}else if(e.touches.length===1){$e.mode=lb.scale>1.05?'pan':'swipe';$e.sx=e.touches[0].clientX;$e.sy=e.touches[0].clientY;$e.stx=lb.tx;$e.sty=lb.ty;}
},{passive:true});_ah.addEventListener('touchmove',function(e){if(!e.touches)return;if($e.mode==='pinch'&&e.touches.length===2){if(e.cancelable!==false)e.preventDefault();
var _cH=Math.max(1,Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY));
lb.scale=Math.min(5,Math.max(1,$e.startScale*(_cH/$e.startDist)));if(lb.scale<=1.02){lb.tx=0;lb.ty=0;}
$e.moved=true;$h();}else if(e.touches.length===1){var dx=e.touches[0].clientX-$e.sx;var dy=e.touches[0].clientY-$e.sy;if(Math.hypot(dx,dy)>8)$e.moved=true;if($e.mode==='pan'){
if(e.cancelable!==false)e.preventDefault();lb.tx=Math.max(-600,Math.min(600,$e.stx+dx));lb.ty=Math.max(-600,Math.min(600,$e.sty+dy));$h();}
}
},{passive:false});_ah.addEventListener('touchend',function(e){if($e.mode==='swipe'&&e.changedTouches&&e.changedTouches.length===1){var dx=e.changedTouches[0].clientX-$e.sx;
var dy=e.changedTouches[0].clientY-$e.sy;if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.4){closeLightbox();return;}
}
if(!$e.moved&&e.touches&&e.touches.length===0){var now=Date.now();if(now-$e.lastTap<280){$e.lastTap=0;if(lb.scale>1.2){lb.scale=1;lb.tx=0;lb.ty=0;}
else{lb.scale=2.5;}
$h();}else{$e.lastTap=now;}
}
$e.mode='';},{passive:true});_ah.addEventListener('click',function(e){if(e.target===_ah&&!$e.moved)closeLightbox();});$O.appendChild(_ah);doc.body.appendChild($O);lb.backdropEl=$O;
lb.imgEl=imgEl;lb.infoEl=_dR;$h();return true;}
function _9(){if(st.lightbox.installed)return;st.lightbox.installed=true;_N(doc,'click',function(e){if(!st.config.imageLightbox||st.lightbox.open||st.ui.drawerOpen)return;
if(Date.now()<st.longPress.suppressClickUntil)return;var img=_r(e.target);if(!img)return;var src=img.currentSrc||img.src||'';if(!src)return;pd(e);
if(_ay(e.stopPropagation))e.stopPropagation();if(_ay(e.stopImmediatePropagation))e.stopImmediatePropagation();_M(src,img.alt||'');},true);}
var _bZ=['main pre[data-t3-fold="collapsed"] {','  position: relative !important;','  max-height: 240px !important;','  overflow: hidden !important;',
'  padding-bottom: 42px !important;','}','main pre[data-t3-fold="expanded"] {','  position: relative !important;','  padding-bottom: 42px !important;','}',
'main pre[data-t3-fold]::after {','  content: attr(data-t3-fold-label);','  position: absolute;','  left: 0;','  right: 0;','  bottom: 0;','  height: 38px;','  display: flex;',
'  align-items: center;','  justify-content: center;','  font-family: -apple-system, BlinkMacSystemFont, system-ui, sans-serif;','  font-size: 12px;','  font-weight: 600;',
'  cursor: pointer;','  color: #2563EB;','  background: linear-gradient(to bottom, rgba(248,250,252,0.25), rgba(241,245,249,0.96) 42%);',
'  border-top: 1px solid rgba(15,23,42,0.07);','}','html.dark main pre[data-t3-fold]::after {','  color: #93C5FD;',
'  background: linear-gradient(to bottom, rgba(15,23,42,0.2), rgba(15,23,42,0.95) 42%);','  border-top: 1px solid rgba(255,255,255,0.10);','}'
].join('\n');function _T(){_cA(_A,_bZ,st.config.codeBlockFold);}
function _c(){st.codeFold.scanTimer=null;try{if(!st.config.codeBlockFold){var _b$=doc.querySelectorAll('[data-t3-fold]');for(var f=0;f<_b$.length;f++){
_b$[f].removeAttribute('data-t3-fold');_b$[f].removeAttribute('data-t3-fold-label');}
return;}
var _ca=doc.querySelectorAll('main pre, [data-timeline-row-id] pre, [data-message-id] pre, .prose pre');if(!_ca||_ca.length===0)_ca=doc.querySelectorAll('pre');
for(var i=0;i<_ca.length;i++){var pre=_ca[i];if(!pre||(pre.closest&&(pre.closest('[data-slot="sidebar"]')||pre.closest('[data-t3-focus-ui]'))))continue;
var text=pre.textContent||'';var _bz=text?text.split('\n').length:0;var sh=pre.scrollHeight||0;if(_bz>=18||sh>360){var mode=pre.getAttribute('data-t3-fold')||'collapsed';
if(!pre.getAttribute('data-t3-fold'))pre.setAttribute('data-t3-fold','collapsed');var lbl=mode==='expanded'
?('▴ 收起长代码（共 '+Math.max(_bz,18)+' 行）')
:('▾ 展开全部代码（共 '+Math.max(_bz,18)+' 行）');if(pre.getAttribute('data-t3-fold-label')!==lbl)pre.setAttribute('data-t3-fold-label',lbl);}
}
}catch(_){}
}
function _aH(){if(!st.config.codeBlockFold||st.codeFold.scanTimer)return;st.codeFold.scanTimer=setTimeout(_c,200);}
function _a6(){if(st.scroll.btnEl||!doc.body)return;$t();var btn=mk('button','t3f-scroll');btn.id='t3-ipad-scroll-btn';btn.type='button';
btn.setAttribute('data-t3-focus-ui','true');btn.setAttribute('aria-label','回到底部');
btn.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>';
$D(btn,$H());btn.addEventListener('click',_h);doc.body.appendChild(btn);st.scroll.btnEl=btn;}
function $o(visible){_a6();st.scroll.visible=Boolean(visible&&st.config.scrollToBottomBtn);if(!st.scroll.btnEl)return;if(st.scroll.visible){$D(st.scroll.btnEl,$H());
st.scroll.btnEl.style.display='flex';}else{st.scroll.btnEl.style.display='none';}
}
function _h(){var target=st.scroll.container;if(!target||target.isConnected===false){try{var _bA=doc.querySelectorAll('main, main div');var _dA=null;var _dn=0;
for(var i=0;i<_bA.length;i++){var c=_bA[i];var sh=c.scrollHeight||0;var ch=c.clientHeight||0;if(sh>ch+200&&(c.clientWidth||0)>=240&&sh>_dn){_dA=c;_dn=sh;}
}
target=_dA||doc.scrollingElement||doc.documentElement;}catch(_){}
}
if(!target)return false;try{if(typeof target.scrollTo==='function')target.scrollTo({top:target.scrollHeight,behavior:'smooth'});else target.scrollTop=target.scrollHeight;}catch(_){
target.scrollTop=target.scrollHeight;}
$o(false);return true;}
function _j(){if(!st.scroll.installed&&typeof window!=='undefined'){st.scroll.installed=true;_N(window,'scroll',function(e){if(!st.config.scrollToBottomBtn)return;
var el=(e&&e.target===document)?(doc.scrollingElement||doc.documentElement):(e?e.target:null);if(!el||el.nodeType!==1)return;var tag=el.tagName?el.tagName.toUpperCase():'';
if(tag==='PRE'||tag==='CODE'||tag==='TEXTAREA')return;
if(el.closest&&(el.closest('[data-t3-focus-ui]')||el.closest('[data-slot="sidebar"]')||el.closest('.dropdown-glass, [role="menu"]')))return;
var sh=el.scrollHeight||0,ch=el.clientHeight||0,cw=el.clientWidth||0;if(sh<=ch+200||(cw>0&&cw<240))return;st.scroll.container=el;var _cH=sh-ch-(el.scrollTop||0);
if(_cH>280)$o(true);else if(_cH<120)$o(false);},{capture:true,passive:true});}
if(!st.codeFold.installed){st.codeFold.installed=true;_N(doc,'click',function(e){if(!st.config.codeBlockFold||!e.target||!_ay(e.target.closest))return;
var pre=e.target.closest('pre[data-t3-fold]');if(!pre)return;try{var sel=_ay(window.getSelection)?window.getSelection():null;if(sel&&String(sel.toString()||'').length>0)return;
}catch(_){}
var $p=_ay(pre.getBoundingClientRect)?pre.getBoundingClientRect():null;if($p&&$p.height>0&&!(e.clientY>=$p.bottom-52&&e.clientY<=$p.bottom+4))return;
var next=(ga(pre,'data-t3-fold')||'collapsed')==='collapsed'?'expanded':'collapsed';var _bz=pre.textContent?pre.textContent.split('\n').length:18;
pre.setAttribute('data-t3-fold',next);pre.setAttribute('data-t3-fold-label',(next==='expanded'?'▴ 收起长代码（共 ':'▾ 展开全部代码（共 ')+Math.max(_bz,18)+' 行）');
if(next==='collapsed'&&_ay(pre.scrollIntoView)){try{pre.scrollIntoView({block:'nearest'});}catch(_){}
}
},true);}
}
function $l(){_T();if(st.config.codeBlockFold){if(!st.codeFold.observer&&typeof MutationObserver!=='undefined'&&doc.body){st.codeFold.observer=new MutationObserver(_aH);
st.codeFold.observer.observe(doc.body,{childList:true,subtree:true});}
_c();}else{if(st.codeFold.observer){try{st.codeFold.observer.disconnect();}catch(_){}
st.codeFold.observer=null;}
if(st.codeFold.scanTimer){clearTimeout(st.codeFold.scanTimer);st.codeFold.scanTimer=null;}
_c();}
if(!st.config.scrollToBottomBtn)$o(false);}
function __(){if(st.shortcutsInstalled||typeof window==='undefined')return;st.shortcutsInstalled=true;_N(window,'keydown',function(e){if(e.isComposing)return;if(e.key==='Escape'){
if(st.lightbox.open){pd(e);closeLightbox();return;}
if(st.ui.drawerOpen){pd(e);$0();return;}
}
if(st.lightbox.open){if(e.key==='ArrowLeft'){pd(e);_8(-1);return;}
if(e.key==='ArrowRight'){pd(e);_8(1);return;}
}
if(!st.config.keyboardShortcuts)return;var code=e.code||'',altOnly=Boolean(e.altKey&&!e.ctrlKey&&!e.metaKey);
if((altOnly&&code==='KeyF')||((e.ctrlKey||e.metaKey)&&e.shiftKey&&!e.altKey&&code==='KeyF'&&!_ar(e.target))){pd(e);$n(true);return;}
if(altOnly&&code==='KeyM'){pd(e);if(st.ui.drawerOpen)$0();else _aL();return;}
if(altOnly&&code==='ArrowDown'){pd(e);_h();return;}
if(altOnly&&/^Digit[1-5]$/.test(code)){var item=st.radar.threads[Number(code.slice(5))-1];if(item&&item.id){pd(e);_a(item.environmentId||'',item.id);}
}
},true);}
async function $n(_bV){try{if(typeof GM!=='undefined'&&GM&&typeof GM.setFullscreen==='function'){var cur=false;
if(typeof GM.getFullscreenStatus==='function')cur=Boolean(await GM.getFullscreenStatus());else if(st.fullscreenStatus!==null)cur=st.fullscreenStatus;var next=!cur;
await GM.setFullscreen(next);st.fullscreenStatus=next;var msg=next?'已进入 Focus 全屏（长按圆点或 ⌥F 退出）':'已退出 Focus 全屏';st.ui.statusNotice=msg;
if(_bV&&!st.ui.drawerOpen)_R(msg,next?'blue':'green');$a();return next;}
st.ui.statusNotice='当前浏览器未暴露 GM.setFullscreen（仅 iPad Focus 浏览器支持）';if(_bV&&!st.ui.drawerOpen)_R(st.ui.statusNotice,'amber');$a();return null;}catch(e){
st.ui.statusNotice='切换全屏失败：'+String((e&&e.message)||e||'unknown');$a();return null;}
}
function $H(){return Boolean(doc.documentElement&&doc.documentElement.classList&&doc.documentElement.classList.contains('dark'));}
function _aI(){if(st.ui.fabWrap||!doc.body)return;$t();var $O=mk('div','t3f-fab');$O.setAttribute('data-t3-focus-ui','true');$O.style.bottom=Math.round(st.config.fabBottomPx)+'px';
var _a7=mk('button','t3f-fab-btn','',$O);_a7.type='button';_a7.setAttribute('data-t3-focus-ui','true');_a7.setAttribute('aria-label','T3 Code iPad 控制台（长按切全屏）');
var dot=mk('span','t3f-fab-dot','',_a7);var _dJ=mk('span','t3f-fab-badge','',$O);doc.body.appendChild($O);var startX=0;var startY=0;var _bg=st.config.fabBottomPx;var _$=false;
var $T=false;var $9=null;var $q=null;function _ai(){if($9){clearTimeout($9);$9=null;}
}
$O.addEventListener('pointerdown',function(e){$q=e.pointerId;startX=e.clientX||0;startY=e.clientY||0;_bg=st.config.fabBottomPx;_$=false;$T=false;_ai();$9=setTimeout(function(){
$9=null;if(_$||$q===null)return;$T=true;var $p=(typeof $O.getBoundingClientRect==='function')?$O.getBoundingClientRect():null;
var rx=($p&&$p.width>0)?($p.left+$p.width/2):((window.innerWidth||1024)-30);var ry=($p&&$p.height>0)?($p.top+$p.height/2):((window.innerHeight||768)-st.config.fabBottomPx-24);
_t(rx,ry);try{if(navigator.vibrate)navigator.vibrate(18);}catch(_){}
$n(true);},_ci);try{$O.setPointerCapture(e.pointerId);}catch(_){}
});$O.addEventListener('pointermove',function(e){if($q!==e.pointerId)return;var dy=(e.clientY||0)-startY;var dx=(e.clientX||0)-startX;if(Math.hypot(dx,dy)>8)_ai();
if(Math.abs(dy)>8)_$=true;if(_$){var _cX=Math.max(80,(window.innerHeight||800)-68);var _bB=Math.min(_cX,Math.max(16,_bg-dy));st.config.fabBottomPx=_bB;
$O.style.bottom=Math.round(_bB)+'px';}
});function _dv(e){_ai();if($q!==null&&e.pointerId!==undefined&&$q!==e.pointerId)return;$q=null;if($T){$T=false;return;}
if(_$)$B(st.config);else _aL();}
$O.addEventListener('pointerup',_dv);$O.addEventListener('pointercancel',function(){_ai();$q=null;$T=false;});st.ui.fabWrap=$O;st.ui.circleBtn=_a7;st.ui.dotEl=dot;
st.ui.badgeEl=_dJ;$2();}
function $2(){if(!st.ui.dotEl||!st.ui.badgeEl)return;var r=st.radar;var bg=st.bgSync;var _dB=st.config.threadRadar?r.attentionCount:0;
var run=Math.max(st.config.bgThreadSync?bg.syncedCount:0,st.config.threadRadar?r.runningCount:0);var _dC=st.config.threadRadar?r.completedCount:0;var dotColor='#9CA3AF';var _d=0;
var _bd='#3B82F6';if(_dB>0){dotColor='#F59E0B';_d=_dB;_bd='#F59E0B';}else if(run>0){dotColor='#3B82F6';_d=run;_bd='#3B82F6';}else if(_dC>0){dotColor='#22C55E';_d=_dC;_bd='#16A34A';
}else if((st.config.bgThreadSync&&bg.mounted)||(st.config.threadRadar&&r.attached)){dotColor='#22C55E';}else if(st.config.bgThreadSync||st.config.threadRadar){dotColor='#F59E0B';}
st.ui.dotEl.style.background=dotColor;if(_d>0){st.ui.badgeEl.style.background=_bd;st.ui.badgeEl.style.display='block';st.ui.badgeEl.textContent=_d>99?'99+':String(_d);}else{
st.ui.badgeEl.style.display='none';}
}
function $0(){st.ui.drawerOpen=false;st.ui.statusNotice='';if(st.ui.backdropEl&&st.ui.backdropEl.parentNode)st.ui.backdropEl.parentNode.removeChild(st.ui.backdropEl);
st.ui.backdropEl=null;st.ui.drawerEl=null;}
function $d(){var $_=st.ui.drawerEl;if(!$_)return;$t();var _bn=$H();$D(st.ui.backdropEl,_bn);$D($_,_bn);$_.innerHTML='';var container=mk('div','t3f-dr-in','',$_);
var _cY=mk('div','t3f-hd','',container);var _bT=mk('div','t3f-hd-l','',_cY);mk('div','t3f-ht','T3 Code',_bT);mk('span','t3f-tag','iPad v2',_bT);
var _aJ=mk('button','t3f-cls','',_cY);_aJ.type='button';_aJ.setAttribute('aria-label','关闭');
_aJ.innerHTML='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
_aJ.addEventListener('click',$0);var _an=st.radar.attentionCount+st.radar.runningCount+st.radar.completedCount;var _dd=mk('div','t3f-tabs','',container);
[['radar',_an>0?('会话雷达 ('+_an+')'):'会话雷达'],['settings','功能设置']].forEach(function(_aa){var tb=mk('button','t3f-tab'+(st.ui.activeTab===_aa[0]?' on':''),_aa[1],_dd);tb.type='button';
tb.addEventListener('click',function(){st.ui.activeTab=_aa[0];$d();});});if(st.ui.statusNotice)mk('div','t3f-note',st.ui.statusNotice,container);function $E(label,_cy,_dw,onClick){
var b=mk('button','t3f-fbtn'+(_dw?' pri':''));b.type='button';if(_cy)mk('span','t3f-icw','',b).innerHTML=_cy;mk('span','',label,b);b.addEventListener('click',onClick);return b;}
var _cu=(st.fullscreenStatus===true)?'退出全屏':((st.fullscreenStatus===false)?'Focus 全屏':'切换全屏');
var _cZ='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
var _bh='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>';
if(st.ui.activeTab==='radar'){var _c0=mk('div','t3f-fgrid','',container);[['active','活跃 '+_an],['attention','待处理 '+st.radar.attentionCount],
['running','运行中 '+st.radar.runningCount],['completed','完成 '+st.radar.completedCount],['all','全部 '+st.radar.totalCount]
].forEach(function(_aa){var fb=mk('button','t3f-fpill'+(st.ui.radarFilter===_aa[0]?' on':''),_aa[1],_c0);fb.type='button';fb.addEventListener('click',function(){
st.ui.radarFilter=_aa[0];$d();});});var _bo=mk('div','t3f-list','',container);var _aK=st.radar.threads.filter(function(item){var f=st.ui.radarFilter;
if(f==='active')return item.bucket==='attention'||item.bucket==='running'||item.bucket==='completed';if(f==='all')return true;return item.bucket===f;});if(!st.config.threadRadar){
mk('div','t3f-empty','会话雷达已关闭，请在「功能设置」中开启。',_bo);}else if(_aK.length===0){mk('div','t3f-empty',st.radar.totalCount>0?'当前筛选暂无会话，可切到「全部」查看。':'暂未检测到会话数据（请确认页面已完成加载）。',_bo);}else{
for(var ti=0;ti<_aK.length;ti++){(function(item,_bD,_dx){var _a8=mk('button','t3f-rbtn'+(_dx?' div':''),'',_bo);_a8.type='button';var dotColor=item.bucket==='attention'
?(item.reason==='failed'?'#EF4444':'#F59E0B')
:(item.bucket==='running'?'#3B82F6':(item.bucket==='completed'?'#22C55E':'#94A3B8'));mk('span','t3f-dot','',_a8).style.background=dotColor;var _cv=mk('div','t3f-col','',_a8);
mk('div','t3f-tt',item.title,_cv);var _c1=item.bucket==='idle'?'空闲':_af(item.reason==='failed'?'failed':item.bucket,item.reason);
mk('div','t3f-st',(item.projectName?(item.projectName+' · '):'')+_c1,_cv);if(_bD<5&&st.config.keyboardShortcuts)mk('span','t3f-hk','⌥'+(_bD+1),_a8);
_a8.addEventListener('click',function(){$0();_a(item.environmentId||'',item.id);});})(_aK[ti],st.radar.threads.indexOf(_aK[ti]),ti>0);}
}
var _bp=mk('div','t3f-acts','',container);_bp.appendChild($E(_cu,_cZ,true,function(){$n(true);}));_bp.appendChild($E('测试提醒','',false,function(){api.testRadarAlert();
st.ui.statusNotice='已发出测试顶部提醒与状态检测';$d();}));_bp.appendChild($E('刷新',_bh,false,function(){$j();}));}else{var _de=mk('div','t3f-chips','',container);function _e(text,cls,dotColor){
var _bN=mk('span','t3f-chip'+(cls?(' '+cls):''),'',_de);mk('span','t3f-cdot','',_bN).style.background=dotColor;mk('span','',text,_bN);}
var _aN=Math.max(st.bgSync.syncedCount,st.radar.runningCount);if(!st.config.bgThreadSync&&!st.config.threadRadar)_e('后台同步已关','','#94A3B8');
else if(_aN>0)_e('同步 · '+_aN+' 运行','b','#3B82F6');else if(st.bgSync.mounted||st.radar.attached)_e('雷达/同步就绪','g','#22C55E');else _e('等待挂载','a','#F59E0B');
if(!st.wakeLock.supported)_e('不支持亮屏锁','','#94A3B8');else if(st.config.wakeLockMode==='off')_e('亮屏锁关','','#94A3B8');else if(st.wakeLock.active)_e('亮屏生效','g','#22C55E');
else _e('亮屏待机','','#94A3B8');_e('图片 '+st.imgPreload.loadedUrls.size+' 张','','#94A3B8');function tog(_dS,title,_b9,_o,key,div,fn,_cg,_cz){
var row=mk('div','t3f-row'+(div?' div':''),'',_dS);var left=mk('div','t3f-col','',row);mk('div','t3f-rt',title,left);mk('div','t3f-rd',_b9,left);if(_cg&&_cz){
var eb=mk('button','t3f-eb',_cg,row);eb.type='button';eb.addEventListener('click',_cz);}
var sw=mk('button','t3f-sw'+(_o?' on':''),'',row);sw.type='button';sw.setAttribute('role','switch');sw.setAttribute('aria-checked',_o?'true':'false');
sw.setAttribute('aria-label',title);mk('span','t3f-thm','',sw);sw.addEventListener('click',function(){if(key){st.config[key]=!_o;$B(st.config);}
if(fn)fn(!_o);});}
mk('div','t3f-gh','后台与提醒',container);var _do=mk('div','t3f-card','',container);[['切会话后台持续加载','切换对话时继续拉取运行结果',st.config.bgThreadSync,'bgThreadSync',$6],
['多会话雷达与顶部提醒','后台待审批/完成/出错时顶部横幅提示',st.config.threadRadar&&st.config.radarAlerts,'',function(n){st.config.threadRadar=n;st.config.radarAlerts=n;$B(st.config);_g();}],
['提醒提示音','状态变化弹出横幅时轻响提示',st.config.radarSound,'radarSound',$a]
].forEach(function(sp,idx){tog(_do,sp[0],sp[1],sp[2],sp[3],idx>0,sp[4]);});var _cw=mk('div','t3f-row div','',_do);var _cb=mk('div','t3f-col','',_cw);mk('div','t3f-rt','亮屏防休眠',_cb);
mk('div','t3f-rd',st.wakeLock.lastError?('受限: '+st.wakeLock.lastError):'运行自动亮屏，空闲30秒释放',_cb);var _c2=mk('div','t3f-seg','',_cw);
[['auto','自动'],['always','常亮'],['off','关闭']].forEach(function(_aa){var mb=mk('button','t3f-segb'+(st.config.wakeLockMode===_aa[0]?' on':''),_aa[1],_c2);mb.type='button';
mb.addEventListener('click',function(){st.config.wakeLockMode=_aa[0];$B(st.config);$c();$a();});});mk('div','t3f-gh','触控与阅读',container);var _dp=mk('div','t3f-card','',container);
var _bC=mk('div','t3f-c2','',_dp);[['长按触发右键','侧栏长按 0.46s 菜单','longPressContextMenu',$P],['快捷短语栏','输入栏上方常用胶囊','quickPhrasesEnabled',function(){$g();$a();}],
['图片手势灯箱','双击/双指缩放与下滑关闭','imageLightbox',$a],['聊天图片预加载','后台预解析与缓存图片','imagePreload',$J],['回到底部按钮','上翻历史显示 ↓ 回底','scrollToBottomBtn',function(){$l();$a();}],
['长代码自动折叠','超过 18 行代码点击展开','codeBlockFold',function(){$l();$a();}],['外接键盘快捷键','⌥F全屏 ⌥M面板 ⌥1~5 ⌥↓','keyboardShortcuts',$a],
['Litong 浅色主题','侧栏按状态分色显示卡片','litongTheme',function(){$5();$a();}]
].forEach(function(sp,idx){tog(_bC,sp[0],sp[1],st.config[sp[2]],sp[2],idx>=2,sp[3],idx===1?(st.ui.phraseEditorOpen?'收起':'管理'):'',idx===1?function(){
st.ui.phraseEditorOpen=!st.ui.phraseEditorOpen;$d();}:null);if(idx%2===1&&_bC.lastChild)_bC.lastChild.setAttribute('class',_bC.lastChild.getAttribute('class')+' odd');});
if(st.ui.phraseEditorOpen){var pe=mk('div','t3f-pe','',_dp);var _dK=mk('div','t3f-pwrap','',pe);(st.config.quickPhrases||[]).forEach(function(_dL,_dT){
var pc=mk('span','t3f-pchip','',_dK);mk('span','',_dL,pc);var del=mk('button','t3f-pdel','×',pc);del.type='button';_N(del,'click',function(){
st.config.quickPhrases.splice(_dT,1);$B(st.config);$g();$d();});});var _cc=mk('div','t3f-prow','',pe);var inp=mk('input','t3f-inp','',_cc);inp.type='text';
inp.placeholder='新增常用指令...';var _c3=mk('button','t3f-ibtn pri','添加',_cc);_c3.type='button';_N(_c3,'click',function(){var val=String(inp.value||'').trim().slice(0,80);
if(!val)return;if(st.config.quickPhrases.indexOf(val)===-1)st.config.quickPhrases.push(val);$B(st.config);$g();$d();});var _c4=mk('button','t3f-ibtn','默认',_cc);_c4.type='button';
_N(_c4,'click',function(){st.config.quickPhrases=$4.slice();$B(st.config);$g();$d();});}
if(st.ui.backupOpen){var _dD=mk('div','t3f-bbox','',container);var bTa=mk('textarea','t3f-ta','',_dD);bTa.value=api.exportConfig();var _dE=mk('div','t3f-brow','',_dD);
_dE.appendChild($E('复制 JSON','',false,function(){try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(bTa.value);}catch(_){}
st.ui.statusNotice='配置 JSON 已尝试复制到剪贴板（也可全选文本框复制）';$d();}));_dE.appendChild($E('应用导入','',true,function(){
st.ui.statusNotice=api.importConfig(bTa.value)?'配置已导入并立即生效':'JSON 格式无效，未修改配置';$d();}));}
var _bq=mk('div','t3f-acts','',container);_bq.appendChild($E(_cu,_cZ,true,function(){$n(true);}));_bq.appendChild($E('重新检测',_bh,false,function(){st.ui.statusNotice='已刷新运行状态与预加载队列';
$j();}));_bq.appendChild($E('备份/恢复','',false,function(){st.ui.backupOpen=!st.ui.backupOpen;$d();}));}
mk('div','t3f-hint','提示：长按右下角圆点直接切换全屏 · 侧栏长按 0.46s 打开右键菜单',container);$_.appendChild(container);}
function _aL(){if(st.ui.drawerOpen||!doc.body)return;$t();st.ui.drawerOpen=true;var _bn=$H();var $Y=mk('div','t3f-bk');$Y.setAttribute('data-t3-focus-ui','true');$D($Y,_bn);
$Y.style.cssText='z-index:2147483645';$Y.addEventListener('click',function(e){if(e.target===$Y)$0();});var $_=mk('div','t3f-dr','',$Y);$_.setAttribute('data-t3-focus-ui','true');
$D($_,_bn);doc.body.appendChild($Y);st.ui.backdropEl=$Y;st.ui.drawerEl=$_;$d();var _bU=function(){$Y.style.opacity='1';$_.style.opacity='1';$_.style.transform='scale(1)';};
if(typeof requestAnimationFrame==='function')requestAnimationFrame(_bU);else setTimeout(_bU,16);}
function $a(){$2();if(st.ui.drawerOpen)$d();}
function _dF(){$t();$5();_aI();_W();_9();_j();__();$P();$6();_g();$J();$g();$l();$c();_N(doc,'visibilitychange',function(){if(doc.visibilityState==='visible')$j();else{$b();$c();}
});_N($w,'pageshow',$j);_N($w,'focus',$c);_N($w,'online',$j);_N(doc,'pointerdown',function(){if(st.config.wakeLockMode!=='off'&&!st.wakeLock.active)$c();},{passive:true});}
var api={getState:function(){return{config:Object.assign({},st.config,{quickPhrases:(st.config.quickPhrases||[]).slice()}),bgSync:{mounted:st.bgSync.mounted,
syncedCount:st.bgSync.syncedCount,state:st.bgSync.state
},radar:{enabled:st.config.threadRadar,attached:st.radar.attached,source:st.radar.source,attentionCount:st.radar.attentionCount,runningCount:st.radar.runningCount,
completedCount:st.radar.completedCount,totalCount:st.radar.totalCount,alertCount:st.radar.alertCount,threads:st.radar.threads.slice()
},longPress:{enabled:st.config.longPressContextMenu,triggerCount:st.longPress.triggerCount,cssApplied:Boolean(doc.getElementById(_s))
},wakeLock:{supported:st.wakeLock.supported,active:st.wakeLock.active,lastError:st.wakeLock.lastError,lastRecoveredAt:st.wakeLock.lastRecoveredAt
},imagePreload:{loadedCount:st.imgPreload.loadedUrls.size,pendingCount:_bf()
},lightbox:{open:st.lightbox.open,index:st.lightbox.index,scale:st.lightbox.scale
},scrollBtnVisible:st.scroll.visible,codeFoldCssApplied:Boolean(doc.getElementById(_A)),litongThemeApplied:Boolean(doc.getElementById($3))
};},setConfig:function(_cK){if(_cK&&typeof _cK==='object'){_Y(st.config,_cK);$B(st.config);$5();$P();$6();_g();$J();$g();$l();$c();}
return api.getState();},toggleFullscreen:function(toast){return $n(toast);},recheckNow:$j,openPanel:_aL,closePanel:$0,openThread:_a,insertPhrase:_K,openLightbox:_M,
closeLightbox:closeLightbox,scrollToBottom:_h,testRadarAlert:function(){var target=st.radar.threads[0]||{id:'demo-thread',environmentId:'',title:'测试会话：等待你的审批确认',
projectName:'T3 Code',reason:'approval'
};$$(target,'attention');return true;},exportConfig:function(){return JSON.stringify(st.config,null,2);},importConfig:function(_bP){try{
var $i=(typeof _bP==='string')?JSON.parse(_bP):_bP;if(!$i||typeof $i!=='object')return false;api.setConfig($i);return true;}catch(_){return false;}
}
};$w.__t3IpadFocusSuite=api;if($w!==window)window.__t3IpadFocusSuite=api;if(doc.readyState==='loading'){doc.addEventListener('DOMContentLoaded',_dF,{once:true});}else{_dF();}
})();
