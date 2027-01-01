# selfcontrolatlas.com 内容审计（Round 1，2026-12）

- 语料：主站 271 页（266 sitemap + 5 noindex synthetic）＋ 数据子站 119 页；主站 `<main>` 96,447 词，平均 356 词/页
- 内容镜头与站点七维是两把尺，不可互相替代；总分不与上月/上月（无历史）比较
- 本轮为**基线**，没有 before

## 总表（内容镜头）

| 维度 | 权重 | 得分 | 加权分 | 依据 |
|---|---:|---:|---:|---|
| 准确性 | 25% | 72 | 18.0 | 统计复算全对；表述谨慎；但主体/引文不完整 |
| 深度 | 20% | 22 | 4.4 | `<main>` 平均 356 词；107/271 页 <300 |
| 原创性 | 15% | 28 | 4.2 | 整页 4,525 对 >0.12（最高 0.505）；源正文 45 词 |
| 读者价值 | 15% | 55 | 8.3 | 入口清晰、分层标注、语气不评判；但经验内容只有摘要 |
| 结构与内链 | 10% | 68 | 6.8 | 0 孤儿、深度 ≤2、breadcrumb 270；题目只链 synthetic |
| 证据 | 10% | 35 | 3.5 | 主站仅 22 页 / 26 外链 / 2 域名；数据站较好 |
| 覆盖面 | 5% | 62 | 3.1 | 45 题 / 22 触发 / 16 策略 / 12 模式 / 124 经验 |
| **综合** | 100% | | **48.3** | |

## 1. 准确性 — 72

- 统计页 124 条真实记录、28/124 relapse、trigger/strategy 计数与 `src/content/experiences/*.md` 复算一致；llms、sitemap、数据子站计数也对上。
- 医疗口径谨慎：全站无 `MedicalWebPage` / `MedicalCondition` schema；`cure(s)/cured` 只出现在否定/边界句（“not a cure for relationship problems”）；反复声明不是诊断、不是治疗建议，且明确不声称具名医学专家。
- 扣分项：`/about/` 的 “Who makes this” 与全站页脚是无主体的 `{OPERATOR-INFO}`（无法核验谁负责）；contact 邮箱 `{OPERATOR-EMAIL}` 未落地，纠错路径断。
- 证据来源的「参考层」在数据子站（51 篇 ScholarlyArticle，PubMed 89 / DOI 51 条），但主站正文只把读者送过去，33/45 个问题页没有任何直接引用。

## 2. 深度 — 22

- 全站 `<main>` 中位 356 词；**107/271 页 <300**；无任何 ≥1,800 词的核心页（最长 1,376）。
- 分页族中位：experiences 312（其中源正文仅 45）、problems 434、triggers 343、patterns 302、strategies 225、recovery 216、relapse 186、analysis 592、tools 80–178、首页 241、start 280。
- 数据子站：research 285（min 219）、topics 482（min 117）、claims 188、controversies 277。
- 表格 131 个（131 页各 1 个），`<h2>` 2,839 个；没有可复算的算例/数据表。

## 3. 原创性 — 28

- 整页 5-gram >0.12：4,525 对，最高 0.505（`/experiences/cm-066/` ↔ `/experiences/cm-097/`）。
- 自算 `<main>`：8,558 对 >0.12；其中 **8,256 对是 experiences↔experiences**，triggers 231 对，recovery 55 对。
- **源文件正文（去 frontmatter）中位 45 词（min 32 / max 122），正文 5-gram >0.12 的篇对 = 0**：句子都是自己写的，但每条经验只有 ~45 词叙事。
- 结论：不是抄袭/改写，而是「45 词摘要 + 250 词共享模板」；整页相似是模板地板，不算重复页，修法是加厚叙事、压缩模板。

## 4. 读者价值 — 55

- 有：按「我想停 / 我总复发 / 理解冲动 / 识别触发」的入口分流（首页 6 个 entry）；四层内容标签；每个 experience 有 “What This Record Does NOT Establish”；crisis-resources 页；不评判、不夸张。
- 弱：experience 记录 45 词只是摘要，读者得不到「发生了什么、怎么试的、后来怎样」的过程；strategy/recovery/relapse 页也多是 200 词级的定义 + 提示；analysis 是唯一像「深度阅读」的页族。

## 5. 结构与内链 — 68

- 0 孤儿页；点击深度 0:1 / 1:27 / 2:243；0 不可达；0 断链；BreadcrumbList 270/271；`Related` 区块把 triggers/strategies/questions/patterns 串起来。
- 扣分：**45/45 个问题页的 `related_experiences` 全部是 5 条 `synthetic-*`（无一条真实记录）**——不仅与原始数据脱节，也踩了合成内容隔离线；数据子站无 404（unknown URL 200 返回首页）。

## 6. 证据 — 35

- 主站 `<main>` 真实外链：26 条 / 22 页 / 2 个域名（doi.org 14、icd.who.int 12），占 8.1% 页面；problems 12/45，analysis 8/8；experiences、patterns、triggers、recovery 为 0。
- 数据子站：50/119 页有外链，PubMed 89、doi.org 51、Springer 2、psychiatry.org 2、PMC 2、icd 2、findahelpline 1。
- 每题有 `evidence_status` 字段（supported/partially-supported/mixed/limited/not-established/unknown/community-reported），但页面上「References」多为 1 条或 0 条；`evidence_status` 在 build 中是否显示需复核。
- 自引（`data.selfcontrolatlas.com`）覆盖全站（455 条 href），但自引不算外部证据。

## 7. 覆盖面 — 62

- 5 个集合：experiences 124、questions 45、triggers 22、strategies 16、patterns 12；另有 recovery 11、relapse 5、analysis 7、tools 1、statistics。
- 数据层：research 51、topics 30、claims 11、controversies 4、evidence-matrix、references。
- 缺：comparison 型页面、calculator/tool 类（仅 1 个 Trigger Journal）、life-stage / 特定人群页、「what works for whom」类页；topics 有 117 词超薄页。

## 敏感主题红线核对（sensitive-topic-content）

| 红线 | 结果 |
|---|---|
| 1. 非诊断站：无诊断/治疗/用药建议 | ✅ 无 MedicalWebPage；无疗效承诺；`cure` 只在否定句 |
| 2. 社区报告 ≠ 证据 ≠ 因果 | ⚠️ 框架上写明，但 6/12 个 pattern 的 `supporting_experiences` <3（`alone-at-home` 为 0，`isolation-increases-use` / `shame-spiral` / `social-media-exposure` 各 1），与站内 `AGENT-OPERATING.md` 的 “≥3 independent experiences” 规则冲突 |
| 3. 不虚构专家/研究/统计 | ✅ 自述不声称具名医学专家；统计可复算；数据站有 DOI/PubMed |
| 4. 合成内容四处隔离 | ⚠️ noindex（5/5）、不进 sitemap（0）、统计排除（代码确认）、supporting_experiences 未引 synthetic；**但 45/45 个 question 的 `related_experiences` 只列 synthetic-***，虽然页面上标题带 “(Example Record)”，按「不进 evidence-supporting 字段」应改为真实记录或删字段 |
| 5. Schema 用 Article/WebPage，不用 MedicalWebPage | ✅ 0 个 Medical* 类型；Article / FAQPage / WebPage / CollectionPage 等 |
| 6. 证据分级明示 | ⚠️ `evidence_status` 字段存在，但主站 33/45 题无外链、无「References」；数据站引用覆盖更好 |

**综合提示**：站点的「形式合规」做得比同类好（免责声明、四层标签、不声称专家）；真正拉低的是经验内容过薄和运营主体缺失，不是敏感话题本身。

## 修复清单（与站点审计同一编号）

1. title/description 收敛（205 + 251 页）— +9.2
2. 经验页加厚（124 页）— +4.8
3. 立场块（analysis 7 + problems 高流量页）— +3.7
4. llms.txt 全量 + sidecar（271 页）— +3.8
5. 薄页补内容（strategies/recovery/relapse/tools/hubs）— +1.8
6. `{OPERATOR-INFO}` / `{OPERATOR-EMAIL}` + accessibility（272 页，需业主资料）— +2.1
7. 真实外链引用（45 problems + 7 analysis）— +1.2
8. schema：FAQPage→QAPage、Article author、og:image — +0.8
9. 数据子站 404 / meta / llms — +1.2
10. www 301、站内搜索 — +0.4
11. 内容自洽：6 个 pattern 支持度 <3；45 题 related_experiences 只引 synthetic — +0.8

（逐项工时见 `docs/audit-2026-12-round1.md`）
