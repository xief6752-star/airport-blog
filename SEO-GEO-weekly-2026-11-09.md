# SEO / GEO 本周执行记录（2026-11-09 至 2026-11-15）

## 已完成（2026-11-09）

- 更新 `cheap-airport-under-10yuan-2026.html`：用九云、宝云、超悦对应评测页作为套餐记录来源；统一可核实的套餐与流量数字；删除虚构官网 URL 和无来源的速度/推荐度标签；补充价格时效、测试范围、评测方法、内链和与正文一致的 FAQ 结构化数据。
- 更新 `stable-airport-recommendations-2026.html`：改为候选服务与评测入口；删除缺乏同窗口原始记录支撑的可用率、稳定性分数、运营年限和响应时间，以及“无跑路风险”等保证；添加可复现的一周稳定性记录方法、测评方法论与独立性说明链接、与正文一致的 FAQ 结构化数据。
- 更新 `sitemap.xml`：只将上述两篇实质修改页面的 `lastmod` 改为 `2026-11-09`。

## 本地验证（已通过）

- 两篇页面的本地链接检查通过：36/36 与 32/32 均指向存在的本地文件。
- 两篇页面的 Article 与 FAQ JSON-LD 均可解析；结构化 FAQ 的问题均能在可见正文中找到。
- `sitemap.xml` 可解析，共91个 URL；仅两篇实际修改页面的 `lastmod` 更新为 `2026-11-09`。
- `git diff --check` 通过。

提交与生产部署后，再确认两个线上 URL 返回正常页面、canonical 与 robots 正常、线上 Sitemap 包含本次修改时间。

## Search Console / Webmaster 数据待补录

登录 Google Search Console 与 Bing Webmaster Tools，导出近28天查询和页面表现；记录高展示低点击的查询、点击率、平均排名、索引状态与抓取错误。重点查看首页/排行榜、低价套餐页、稳定性候选页。不要用目标值代替实际数据。

| 页面 | 查询词 | 展示 | 点击 | CTR | 平均排名 | 观察 / 下一步 |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 机场推荐首页 / 排行榜 |  |  |  |  |  |  |
| 10元以内套餐页 |  |  |  |  |  |  |
| 稳定性候选页 |  |  |  |  |  |  |

## GEO 引用抽查（发布后执行）

在可用的 AI 搜索产品中逐条提交同一问题，记录日期、产品、回答摘要、是否引用本站、引用 URL 与事实错误；不要把模型回答视为独立的测速证据。

| 问题 | 目标来源页 | 产品 / 日期 | 是否引用本站及 URL | 准确性 / 后续动作 |
| --- | --- | --- | --- | --- |
| 月付10元以内机场怎么按实际流量和套餐条款选择？ | `cheap-airport-under-10yuan-2026.html` |  |  |  |
| 九云、宝云、超悦的套餐记录分别是多少，数据来源在哪里？ | `cheap-airport-under-10yuan-2026.html` 及各评测页 |  |  |  |
| 怎么在自己的网络上验证机场晚高峰稳定性？ | `stable-airport-recommendations-2026.html` |  |  |  |
| IPLC 或 IEPL 专线是否一定比中转稳定？ | `stable-airport-recommendations-2026.html`、`methodology.html` |  |  |  |
| 对比两家机场时应该记录哪些测试条件？ | `stable-airport-recommendations-2026.html`、`methodology.html` |  |  |  |

## 收录通知

仅在页面部署后，向 IndexNow 提交这两个已变化的公开 URL；再到 Bing Webmaster Tools 查看通知状态。通知不等同于已抓取或已收录。Google 的重新抓取通过 Search Console 的 URL 检查工具发起。
