# Hydrogen 前端工作复核与新设计技能评估

日期：2026-12-05。范围：`E:/AI/WorkBuddy/hexo-blog` 当前未提交工作区相对 HEAD（df6380f），包括 preview 源文件与 public 成品。此次只检查，新增本报告；没有修改网页、重建 public、提交或推送。

## 判断

这轮确实完成了字体家族与字重调整、鼠标悬停/按压反馈、选项选中指示、实时总价动画，以及三语邮件和合同正文。首页双作品区、首屏叠加与深色 ARCHIVE 也都保留了。

但“有动效”和“交互完整”仍有距离：复制失败会报成功、键盘焦点不可见、旧字号断点残留，都是可以具体定位的问题。整体适合在现有结构上修正，不需要推倒重做。

## 已验证的结果

- `npm run check` 通过；额外 `node --check commission/apply/apply.js`、`node --check akira-viewer.js` 通过。原 check 脚本没有覆盖这两个改动文件，所以单独补查。
- 检查 public 的 12 个页面：重复 ID 为 0；页面直接引用的本地 script/link/img/source 文件缺失为 0；发布页面 noindex 为 0。此处不等于递归验证了所有正文超链接、CSS 资源或动态请求。
- 12 个关键 CSS/JS 文件与 preview 源文件逐字节相同：home/type.css、home/pages.css、home/frame.css、home/frame.js、style.css、models/style.css、models/case.css、commission/style.css、commission/commission.js、commission/apply/apply.js、akira-viewer.js、viewer.js。
- 在 JSDOM 中执行实际 apply.js，中文、日文、英文均由 $1,500 USD 变为 $1,610 USD（追加 MC2 与 1 个表情），总价更新类正确添加，合同标题与邮件正文切换到对应语言。所有 data-i18n 键在三份字典中都有对应值。没有发送邮件。
- 首页 public HTML 中 `#featured`、`#works`、`.hero-brand`、`.frame-identity`、`#craft` 均存在。深色 ARCHIVE 背景 #4b4e5c 的样式仍存在。

## 需要修正的问题

### 1. 复制反馈会谎报成功（新 Discord 逻辑与已有报价页逻辑都有）

位置：`preview/portfolio-case/home/frame.js:168-187`、`commission/apply/apply.js:600-623`。

模拟 Clipboard API 拒绝、execCommand 返回 false，实际执行后首页仍显示“已复制 Discord：sinonomemegumi”，报价页仍显示“Copied! Paste it into your email…”。后备复制没有检查布尔返回值；报价页甚至在复制前就写入成功反馈。

此外快速连续点两次 Discord 后，重放其恢复定时器，按钮最终停在“已复制”，没有恢复“Discord”：第二次把第一次的临时文案当成了原始文案。

建议：复制函数明确返回成功/失败，成功后再提示；失败时显示可手动选择的用户名/正文。按钮原始标签固定保存，重复操作取消旧恢复定时器。成功反馈需要反映结果，不能只制造按下的感觉。

### 2. 大标题断点未同步，缩窄窗口反而突然变大（本轮字号修改造成）

位置：`commission/style.css:77-80` 与 `:814-815`。

基础字号已改成 clamp(42px, 4.4vw, 58px)，但旧的 max-width:1060px 分支仍指定 68px。由 CSS 计算：窗口宽 1061px 时约 46.684px，缩到 1060px 时突然变为 68px；760px 以下又变 46px。这个突变与本轮“统一、舒适”的目标冲突。

建议：删除遗留的 68px 覆盖，统一标题角色、字重、行高与缩放公式；不同角色的标题可以有不同大小，不必机械地都用同一字号。

### 3. 14 个选项单选框的键盘焦点不可见（既有缺口，本轮没有补齐）

位置：`commission/style.css:298-350`；`commission/apply/index.html` 的 `.choice-card input`。

input 使用 opacity:0，键盘仍能进入，但卡片没有 `:has(input:focus-visible)` 或等效的可见焦点样式。新增的圆圈只表现选中状态，不能表现键盘当前位置；全局焦点规则只覆盖 a/button。

建议：把焦点轮廓画在整张卡片上，区分 focus、checked、hover、active。原生 radio 的键盘行为继续保留。

### 4. 小字对比度与字号仍欠缺（既有问题，不是本轮新回归）

位置：`commission/style.css:4`、`:41-49`、`:141-144`、`:456-459`。

按明确的实色前景/背景计算：字段标签 #76808d 对 #f4f4f4 为 3.64:1；未选语言文字 #76808d 对 #e9ecf2 为 3.38:1；order-kicker #8f97a2 对 #f4f4f4 为 2.68:1。正常小字目标应至少 4.5:1。字段标签 12px、语言文字 11px 进一步削弱阅读舒适度。对比之下，主按钮白字对 #876572 达 5.08:1，不能笼统说按钮全都对比不足。

建议：先加深辅助文字，并把常读的说明、选项、字段标签归并到少数清楚的字号层级。

### 5. 模型制作计划仍然跳错资料（已知未处理项，不是新回归）

位置：`models/index.html:89-124`；`source/characters/characters-data.json`。

CHARACTER 01 / 02 的图片与旧计划标签链接到 id 0 / 1，当前数据实际是怪盗少女 / 晶；CHARACTER 03 链接 id 2，当前根本没有这个 id。卡片墙内的旧计划立绘是弹窗参考图，而这个制作档案区仍指向资料页，两处行为也不一致。

建议：保留旧计划资料的身份，恢复其独立数据或改成明确的参考图入口；不能仅为了消除错链，把用户保留的旧角色资料擅自删除。

### 6. 三语范围尚未覆盖属性与浏览器标题（已有遗漏）

位置：`commission/apply/index.html` 的 title 与 placeholder；`commission/apply/apply.js` 的 applyLanguage。

实际切到 ja 后，html.lang 为 ja，合同和正文已是日文，但 document.title 仍是“直接委托申请 | 東雲 Megumi”；开工时间和需求说明的 placeholder 仍是完整英语。邮箱与 URL 示例可继续通用，不必硬翻译。

建议：补齐页面标题、自然语言 placeholder 和辅助名称；三语正文字典本身没有缺键。

## 视觉体系与资源的后续建议

首页章节、子页主标题、模型详情、表单分别在不同文件重复定义字号、颜色和交互。当前已把主要展示标题改到 Jost 400，但仍不等于建立了稳定的排版系统。总览保留深灰/青绿，委托与详情偏浅灰/灰紫，首页另有多种强调色。可以保留页面的明暗差异，统一字体角色、强调色语义、焦点轮廓与过渡时长，减少以后逐页打补丁。

单个公开资源当前为：header-art.jpg 1,031,587 字节，brand.png 1,401,936 字节，reference.png 7,856,098 字节，motion.gif 4,597,024 字节。它们值得优化，但这些文件大小不是 LCP 或卡顿的实测结论；本次没有运行性能审计。

## 新装设计技能

确认 `C:/Users/24022/.agents/skills` 是指向 `E:/AI/Agent-skills` 的联接。以下 7 项已存在且说明可读；“已安装”不等于全部命令或外部服务都已验证。

| 工具 | 对本项目的实际价值 |
| --- | --- |
| gemini-frontend-design | 检查跨页面排版、图像与动效是否有一致方向，要求查看真实渲染。 |
| extract-design-md | 从现有 CSS 抽取颜色、字体和组件状态，识别重复与冲突。 |
| google-design-md | 将经过选择的视觉规范记录为 DESIGN.md，并校验令牌引用、对比度等。 |
| modern-web-guidance | 检索实现建议。本次 search/retrieve 已运行成功，读取了表单品牌一致性和自然交互指南；缓存与临时输出均在 E 盘。 |
| a11y-debugging | 核对键盘焦点、名称、对比度，正好覆盖当前反馈不完整的问题。 |
| enhance-prompt | 使用 Stitch 制作方案时整理提示；不是直接修网页的必需步骤。 |
| google-creative-prompting | 制作新图像/视频素材时使用；不需要为了改字体和按钮调用生图。 |

对这套网站最有价值的顺序是：从现有视觉抽取规范，结合用户偏好选定规则，修实际交互，再用真实浏览器核验。新工具中的通用禁令不能覆盖用户已明确保留的双作品区、编号、首屏叠加或深色转折带，也不应借此擅自引入新的框架或强制双主题。

## 验证边界与剩余工作

- 本次没有取得新的浏览器截图，也没有运行 Lighthouse、WebGL 模型交互或真实 PDF 打印验收。
- 查询时 127.0.0.1:4012 已无法连接；宿主浏览器为 external，running=false。现有 browser-runtime 位于 C 盘且不是联接，工具启动参数未提供任务级数据/缓存路径。为遵守 D/E 盘约束，没有启动这个浏览器，也没有绕过宿主另外启动 Chrome/Playwright。
- 因此不能把本报告的 DOM 执行和 CSS 计算说成实际浏览器视觉实测。中文/日文真实字形回退、标题碰撞、完整页面节奏仍待在可将输出置于 D/E 的浏览器环境中核验。
- 建议先处理复制结果、标题断点、卡片焦点和辅助文字，再处理错链/遗漏翻译，最后统一视觉变量并进行截图验收。本次没有实施上述修复。
