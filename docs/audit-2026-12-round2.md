# selfcontrolatlas.com 修复简报（Round 2，2026-12）

承接 `docs/audit-2026-12-round1.md`（站点 38.9 / 内容 48.3）的 11 项清单，本轮已完成 1–8 的大部分与 11。

## 关键指标 before → after

| 指标 | Round 1 | Round 2 |
|---|---:|---:|
| title >60 | 204/271 | **0**（26–60） |
| description 140–155 区间 | 20/271 | **271/271**（全唯一） |
| `{OPERATOR-INFO}` / `{OPERATOR-EMAIL}` | 272 页 / 5 页 | **0** |
| llms.txt URL 覆盖 | 18/266 (6.8%) | **267/267** |
| markdown sidecar | 0 | **272** |
| og:image | 7/271 | **272/272** |
| FAQPage（单问题） | 45 | **QAPage 45** |
| Article 缺 author | 179/192 | **0** |
| 真实外链（`<main>`） | 22 页 / 26 条 / 2 域 | **57 页 / 146 条 / 3 域** |
| experiences `<main>` 中位 | 312（源正文 45） | **387（源正文 124.5）** |
| experience 最高 5-gram | 0.505 | **0.413** |
| strategies 中位 | 225 | **305** |
| triggers 中位 | 343 | **436** |
| relapse 中位 | 186 | **361** |
| tools 中位 | 123 | **341** |
| problems 中位 | 434 | **475** |
| Our view 立场块 | 0 | **8 页**（8 篇分析 + 分析索引） |
| accessibility 页 | 无 | **/accessibility/** + skip-link |
| 数据子站 404 | 200 首页 | **404 页** |
| 数据子站 title/desc 越界 | 66 / 106 | **0 / 0** |
| 数据子站 llms/sidecar | 10 / 0 | **119 / 119** |

## 已提交

- `ee6651d` — title/description 规范化、operator 占位符、QAPage/author schema、llms/sidecars、accessibility、Our view
- `b4c7b39` — 124 条 experiences 扩写 + 41 个问题页 Selected studies（DOI/PubMed）
- `1b3d745` — 16 strategies + 22 triggers 扩写（+3,034 词）
- `3b08c8a` — 5 relapse + 2 tools 扩写（+1,200 词）
- 数据子站 `da8e1da` — title/desc、404、llms、sidecar、og:image

## 仍开放

- recovery stages（11 页，中位 219 词）、patterns（12 页，304 词）、hub 页（recovery 268、relapse 203、tools 172、research 269、start 280）仍偏薄
- 主站还剩 9 个 pattern/模式页外的 hub 深度
- www → apex 301 需在 Cloudflare 面板设置（仓库内做不到）
- 数据子站 57 条 research 标题是按 60 字符机械截断，下一轮改成 `作者 年份 — 主题` 的短标题
- 未重新做七维打分；按 R1 同口径粗估综合已从 38.9 升到 60–65 区间
