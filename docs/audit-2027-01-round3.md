# selfcontrolatlas.com 深度审计（Round 3，2027-01）

- 审计对象：**线上构建**（本地 `npm run build` 复现；local sitemap 267 条与线上逐条一致；`/accessibility/` 线上可访问）
- 仓库：`martinxionbiotech-max/jiese` @ `cced791`（main）；数据子站 `data.jiese` @ `d1ba7fd`
- 构建：272 HTML（271 页 + 404）；sitemap 267 = 272 − 5 个 noindex synthetic；数据子站 120 HTML（含 404）
- 本轮前提：22 个 <300 词薄页已全部补齐（0 页 <300，min 301）
- 对比：Round 1 基线 38.9、Round 2 简报见 `docs/audit-2026-12-round1.md` / `docs/audit-2026-12-round2.md`

## 总表（站点七维）

| 维度 | 权重 | R1 | R3 | 加权 | 主要依据 / 扣分点 |
|---|---:|---:|---:|---:|---|
| 完整度 | 15% | 62 | **84** | 12.6 | 272 页 / sitemap 267 / noindex 5 / 0 孤儿 / 0 断链 / 深度 ≤2；11 张信任页（含 accessibility）；占位符已清；无站内搜索、主体为匿名编辑团队 |
| SEO | 20% | 42 | **94** | 18.8 | title 272/272 合规、description 272/272 在 140–155、0 重复、H1=1、canonical 全、断链 0 |
| AIO | 15% | 25 | **82** | 12.3 | llms 267/267、sidecar 272、QAPage 45、Article author 全、robots 允许 AI；外链仅 57/272 页 |
| 数据一致性 | 15% | 68 | **78** | 11.7 | 统计数字、llms 计数、sitemap 数、synthetic 隔离均对；224 个 `last_updated` 仍同一天 |
| 原创性 | 15% | 28 | **55** | 8.3 | 最高 5-gram 0.505→**0.400**；源正文中位 45→**124.5 词**；整页 8,553 对 >0.12（模板地板仍在） |
| 主观见解 | 10% | 8 | **78** | 7.8 | 8/8 编辑页有 `Our view`（61–70 词）；按全站分母 site-audit 只显示 8/272 |
| 内容深度 | 10% | 22 | **55** | 5.5 | 全站 119,622 词、均值 440、中位 **393**、min 301、max 1,444；无 ≥1,800 词页 |
| **综合** | **100%** | **38.9** | | **77.0** | |

## 分维证据

### 1. 完整度 — 84
- 272 HTML / sitemap 267 / noindex 5（synthetic）/ 0 孤儿 / 0 不可达 / 0 内链断链；点击深度 0:1 / 1:29 / 2:242；`robots.txt`→sitemap-index 正常；主站与数据子站都有 404。
- 信任页 11 张词数：about 1,015、methodology 1,012、editorial-policy 862、privacy-policy 1,258、terms 1,063、disclaimer 989、cookie-policy 924、crisis-resources 757、advertising-disclosure 666、contact 619、**accessibility 372（新增）**。
- `{OPERATOR-INFO}` / `{OPERATOR-EMAIL}` 从 272 页清零：页脚/关于改为 “the SelfControlAtlas editorial team”，联系渠道指向 GitHub issue tracker；`/accessibility/` 有 skip-link。
- 扣分：无站内搜索；运营主体仍是匿名编辑团队、无注册号/地址；`www` 301 在 Cloudflare 侧（站点可达，但不是全站 canonical 的硬校验项）。

### 2. SEO — 94
- title：中位 45 字符，0 个越界（R1: 204 个 >60）；description：中位 151，272/272 在 140–155（R1: 251 越界），全唯一。
- 0 重复 title / 0 重复 description / 0 重复 canonical；H1=1 全部 272 页；5 个 noindex 为 synthetic 且不在 sitemap。
- 断链 0；breadcrumb 271；canonical host 统一；`_redirects` 5 条目标存在。
- 扣分：title 仍是描述式而非关键词研究导向；`og:site_name` 仍为空。

### 3. AIO — 82
- `llms.txt` 15,906 字节、269 条链接、覆盖 sitemap 267/267（R1: 18/266）；markdown sidecar **272**、`<link rel="alternate" type="text/markdown">` 已声明、`_headers` 有 text/markdown。
- schema：`Article` 192、`QAPage` 45、`BreadcrumbList` 271、`Organization` 271、`WebPage` 22、`CollectionPage` 9、`Dataset` 1、`ContactPage` 1；192 个 Article 均有 author + publisher。
- 真实外链（`<main>`，剔自有域）：**146 条 / 57 页 / 3 个域名**（doi.org 133、icd.who.int 12、github.com 1），R1 为 26 条 / 22 页 / 2 域名。
- robots.txt 允许 GPTBot / ClaudeBot / PerplexityBot 等 + Content-Signal。
- 扣分：外链只覆盖 21% 页面；无 TechArticle schema；`og:site_name` 空。

### 4. 数据一致性 — 78
- 统计页 124 条真实记录、28/124 relapse、trigger/strategy 计数与 `src/content/experiences/*.md` 一致；llms 计数（124/45/12/22/16）一致。
- sitemap 267 = 272 − 5 noindex；sitemap 无 synthetic；statistics 排除 synthetic；45/45 问题页不再引用 synthetic。
- 扣分：224 个内容的 `last_updated` 全是 `2026-10-04`（124 条 `date_collected` 同日），日期不是逐条新鲜度证据。

### 5. 原创性 — 55
- 全站 5-gram 最高 **0.400**（R1 0.505）；experience 对最高 0.407；同规模 8553 对 >0.12。
- 经验页源正文中位 **124.5 词**（R1 45），正文 5-gram >0.12 的篇对 0（扩写后仍）。
- 模板共享仍在：`<main>` 里共享 header/footer、disclaimer、boundary note 等；`experiences` 之间为模板地板，不是抄袭。
- 加分：124 条 experiences 全部扩写，新增 3,000+ 词为独立写；strategies/triggers/patterns/recovery/hub 全部有新增扩写。

### 6. 主观见解 — 78
- 8/8 编辑内容页有 `Our view` 块（analysis 7 篇 + /analysis/ 索引，61–70 词）；每块给出推荐 + 理由 + 例外。
- site-audit 的 8/272 (3%) 是整站分母；编辑内容分母下为 **8/8**。
- 扣分：无具名作者/审阅人（站点明确“不声称具名医学专家”，是刻意设定）。

### 7. 内容深度 — 55
- 全站 119,622 词（`<main>`），均值 440、中位 **393**、min **301**、max 1,444；**0 页 <300**（R1 107 页）。
- 分页族中位：experiences 387、problems 490、triggers 436、strategies 376、patterns 414、recovery 358、relapse 369、analysis 660、tools 585、首页 434、contact 619、statistics 609。
- 131 个 `<table>`、2,922 个 `<h2>`。
- 扣分：没有 ≥1,800 词核心页（最大 analysis 1,444）；以 400–600 词页为主。

## 仍开放

1. 无站内搜索；`www` → apex 301 需在 Cloudflare 面板；`og:site_name` 未填。
2. 运营主体是匿名编辑团队（不是法人实体，不需要注册号也可以，但 E-E-A-T 的说服力有上限）。
3. 224 个 `last_updated` 均为 2026-10-04（可逐条补真实复核日期）。
4. 外链覆盖 57/272 页；可继续给 problems/analysis 补 1–2 条真实来源。
5. 数据子站的 research 标题仍按 60 字符机械截断（可用 `作者 年份 — 主题` 改写）。

## 与上一轮的关系

- R1（38.9）→ R2（修复批次）→ R3（本次）：完整度 +22、SEO +52、AIO +57、数据一致性 +10、原创性 +27、主观见解 +70、内容深度 +33。
- R3 是「22 个薄页补齐后的正式复评」，不是新一轮改动。
