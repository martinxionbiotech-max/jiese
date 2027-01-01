# selfcontrolatlas.com 深度审计（Round 1，2026-12）

- 审计对象：**线上构建**。本地 `npm run build` 可复现：本地 sitemap 266 个 URL 与线上逐条一致，抽检 `<title>` 相同，线上 contact 页同样渲染 `{OPERATOR-EMAIL}`。
- 仓库：`martinxionbiotech-max/jiese` @ `fe4349c`（main）；数据子站 `martinxionbiotech-max/data.jiese` @ `8c07574`（main）
- 构建：主站 272 HTML（271 页 + 404），sitemap 266（271 − 5 个 noindex）；数据子站 119 页，sitemap 119
- 工具：`static-site-content-audit/scripts/site-audit.py dist` + 本轮复算（`<main>` 5-gram、外链、schema、占位符）
- 本轮为**基线**，没有 before。

## 总表（站点七维）

| 维度 | 权重 | 得分 | 加权分 | 主要扣分点 |
|---|---:|---:|---:|---|
| 完整度 | 15% | 62 | 9.3 | 运营主体披露全站是占位符；无 accessibility / 站内搜索；数据子站无 404 |
| SEO | 20% | 42 | 8.4 | title 204/271 >60；description 251/271 越界 |
| AIO | 15% | 25 | 3.8 | llms 覆盖 18/266；sidecar 0；真实外链只有 22 页 / 2 个域名 |
| 数据一致性 | 15% | 68 | 10.2 | 统计数字与数据一致；224 个内容文件的日期全同一天 |
| 原创性 | 15% | 28 | 4.2 | 整页 4,525 对 >0.12，最高 0.505；正文中位 45 词 |
| 主观见解 | 10% | 8 | 0.8 | 0 页署名立场 |
| 内容深度 | 10% | 22 | 2.2 | 全站 `<main>` 中位 356 词，107/271 页 <300 |
| **综合** | **100%** | | **38.9** | |

---

## 1. 完整度 — 62

- 271 个索引页（266 sitemap + 5 noindex synthetic），无孤儿页，点击深度 0:1 / 1:27 / 2:243，0 个不可达页，0 条内链断链；404 页存在，robots 指向 `sitemap-index.xml`，`_redirects` 5 条目标全部存在。
- 信任/合规页 10 张：`about` 999 词、`methodology` 1001、`editorial-policy` 843、`privacy-policy` 1214、`terms` 1035、`disclaimer` 977、`cookie-policy` 907、`crisis-resources` 747、`advertising-disclosure` 649、`contact` 577。**缺 `/accessibility/`**。
- **运营主体披露是空的**：全站 272 个 HTML 的页脚都是 `Maintained by {OPERATOR-INFO}`；`/about/` 的 “Who makes this” 是 `{OPERATOR-INFO}`；`{OPERATOR-EMAIL}` 出现在 contact / privacy-policy / terms / editorial-policy / disclaimer 等页（源码常量：`const OPERATOR_INFO = "{OPERATOR-INFO}"`）。**0 个可核验的运营主体、0 个可用邮箱**。
- 数据子站没有 404 页：`/this-page-does-not-exist-xyz/` 返回 200 首页（soft 404）；主站同一测试为 404。
- 没有站内搜索；首页没有入口的搜索/索引页。
- noindex 隔离：5 个 synthetic 记录 `noindex` 且不在 sitemap 中（sitemap `synthetic` 命中 0），统计页按 `privacy_status !== 'synthetic'` 排除。

## 2. SEO — 42

- **title**：中位 69 字符；204/271 超过 60，9/271 短于 30。超长主要是模板硬拼品牌后缀：去掉 `| Porn Recovery Knowledge Platform` / `— Porn Recovery Knowledge Platform`（35–38 字符）后只剩 **9 页** >60。例：`Two Years: From Reported Physical Weakness to Gradual Improvement — Porn Recovery Knowledge Platform`（100）。
- **description**：中位 117 字符；<140 有 191 页、>155 有 60 页，按 140–155 口径越界 **251/271**（site-audit 的 140–165 口径为 242）。例：`/advertising-disclosure/` 58、`/editorial-policy/` 63、`/experiences/cm-106/` 65；经验页描述由 `${title}: ${reported_problem}` 生成，时长时短不一。
- 重复 title / 重复 description / 重复 canonical 均为 0；H1=1 全站 271；canonical 271/271；断链 0；noindex 5（synthetic）。
- 另一个模板后果：238 个 title 以 `Platform` 结尾，品牌后缀是「长度合规」的主要障碍，不是标题内容本身。

## 3. AIO — 25

- `llms.txt` 2,163 字节，20 条链接、18 个 URL；sitemap 266 → 缺 **248**（覆盖率 6.8%），没列任何 experiences / problems 详页。
- markdown sidecar 0 个（271 页），未声明 `<link rel="alternate" type="text/markdown">`。
- Schema（按 `@type` 计）：`Article` 192、`FAQPage` 45、`BreadcrumbList` 270、`Organization` 271、`WebPage` 21、`CollectionPage` 9、`WebSite` 1、`Dataset` 1、`AboutPage` 1、`ContactPage` 1。**179/192 个 Article 没有 `author`/`publisher`**，179 条 `datePublished` 全为 2026-10-04；45 个 `FAQPage` 每页只有 1 个 `Question`（单问页更合适 `QAPage`）。
- **真实外链**（`<main>` 内 `<a href="http…">`，剔除自有域名与子域）：**26 条 / 22 页 / 2 个域名**（doi.org 14、icd.who.int 12），占 271 页的 8.1%；experiences、patterns、triggers、recovery 全部为 0；problems 12/45、analysis 8/8。`site-audit.py` 的 “pages with external links 271/271” 是 canonical/og 绝对 URL 的假阳性，已按 `<main>` 重算。
- robots.txt：AI 爬虫（GPTBot / ClaudeBot / PerplexityBot / OAI-SearchBot 等）全部 Allow，并写 `Content-Signal: search=yes, ai-input=yes, ai-train=yes`，sitemap 指向正确。
- `og:image` 只有 7/271 页（7 张 hero webp）；`og:site_name` 0/271。
- 数据子站有 51 个 `ScholarlyArticle`、11 个 `ClaimReview`，50/119 页有外链（PubMed 89、doi.org 51），是站点的证据层；主站没有把这些引用接进经验/题目页，只链回数据站索引。

## 4. 数据一致性 — 68

- 统计页与数据一致：`124 real community experience records`、`28/124 relapse`、trigger 计数（frustration 12、stress 8、nighttime 7…）、strategy 计数（structured schedule 62）均与 `src/content/experiences/*.md` 复算一致。
- llms.txt 的计数与数据一致（124 experiences、45 questions、12 patterns、22 triggers、16 strategies）；数据子站 llms 的 51 research / 30 topics / 11 claims / 4 controversies 也与构建页数（去索引页）一致。
- sitemap 266 = 271 − 5 noindex；synthetic 不进 sitemap、不进 statistics 的代码过滤生效；pattern 的 `supporting_experiences` 未引用 synthetic。
- 扣分：**224 个内容文件的 `last_updated` 全部是 `2026-10-04`，124 个经验的 `date_collected` 也全部是 `2026-10-04`**——同一批日期，无法作为逐条新鲜度证据；`Article.datePublished` 也跟着全站同天。
- 45/45 个 question 的 `related_experiences` 只列 `synthetic-*`（见内容审计）。

## 5. 原创性 — 28

- `site-audit.py`（整页 5-gram，>0.12）：**4,525 对，最高 0.505**（`/experiences/cm-066/` ↔ `/experiences/cm-097/`）。
- 自算 `<main>` 5-gram >0.12：**8,558 对**，其中 **8,256 对是 experiences↔experiences**（124 个经验页几乎两两相似）；triggers↔triggers 231 对、recovery↔recovery 55 对。
- 源文件正文（去 frontmatter）中位 **45 词**（min 32，max 122），正文 5-gram >0.12 的篇对是 **0**。
- 也就是说：叙事句本身是各页自己写的、不重复，但每页只有 ~45 词正文，页面剩下 ~250 词是共享模板；整页口径的重复是模板地板，但「正文只有 45 词」是内容深度问题（见 §7）。模板地板不删页，修法是加厚正文和压缩共享块。

## 6. 主观见解 — 8

- “In our view / our position / we believe / we think”在 `dist` **0 页**；`site-audit.py` 的 1/271 是误报（不构成署名立场）。
- 7 篇 analysis 有编辑结论（如 “the clearest single intervention: physical distance from the phone”），但无人称、无署名立场块，按口径计 0。
- 全站无 byline / reviewedBy / 作者页（Editorial Policy 明确「不声称有具名医学专业人员」——这点诚实，但不能替代编辑立场）。

## 7. 内容深度 — 22

- 全站 `<main>` 总词数 96,447，平均 356/页；**107/271 页 <300 词**。各页族中位：experiences 312（其中源正文 45）、problems 434、triggers 343、strategies 225、patterns 302、recovery 216、relapse 186、analysis 592、tools 80–178、首页 241、start 280、research 269。
- 数据子站：research 285（min 219）、topics 482（min 117）、claims 188、controversies 277。
- 表格 131 个（131 页各 1 张），`<h2>` 2,839 个；大部分表格是 snapshot 表；无一张可复算的数据表/算例。
- 最大页 1,376 词（analysis），全站没有 ≥1,800 词的核心页；`/analysis/` 8 页是唯一像 editorial deep-dive 的页族。

## 配置检查（§1b 清单）

| 检查 | 结果 |
|---|---|
| robots.txt | OK；`Sitemap:` 指向存在的 `sitemap-index.xml`；AI 爬虫 Allow + Content-Signal |
| `_redirects` | 5 条目标全部存在（`/sitemap.xml`、`/privacy`、`/terms-of-use`、`/cookies`、`/medical-disclaimer`） |
| `_headers` | 仓库没有 `_headers` 文件 |
| og:image | 7/271（仅 hero 图），其余 264 页无分享图 |
| www 主机 | `https://www.selfcontrolatlas.com/` 返回 **200**（不 301 到 apex），canonical 指 apex |
| Organization logo | `logo-header.png` 933×160，短边 160≥112 可用；非方形，建议 512×512 |
| BreadcrumbList | 270/271（根页无，符合预期） |
| canonical 主机 | 全站统一 `https://selfcontrolatlas.com`，无混用 |
| llms.txt 覆盖 | 18/266 URL（6.8%），缺 248 |
| markdown sidecar | 0/271；无 alternate 声明 |
| 多语言 | 单语英文（`<html lang="en">`），无 hreflang，符合单语站 |
| 法务页 | 10 页并存；缺 accessibility |
| 遗留代码 | `dist/`、`node_modules/`、`package-lock.json` 已 gitignore；`TODO`/`console.log` 0 |
| 静态资源 | `public/images` 7 张 hero 图都被引用；`public/logo-header.png`、`favicon.png` 都在 |
| 占位符 | **`{OPERATOR-INFO}` 272/272 页；`{OPERATOR-EMAIL}` 5 页**（contact / privacy / terms / editorial / disclaimer） |

## 短板（最差的三项）

1. **运营主体披露是占位符**（`{OPERATOR-INFO}` 全站 footer）——YMYL/敏感主题站最硬的可信度项缺失；同时 `{OPERATOR-EMAIL}` 让「联系/更正」这条路径根本走不通。
2. **原创性被模板压住 + 正文过薄**：经验页 124 个，源正文中位 45 词，整页 5-gram 8,256 对相似（最高 0.505）。读者拿到的「经验」其实是 45 词摘要 + 250 词固定框架。
3. **AIO 的机器可读层薄**：llms 6.8% 覆盖、0 sidecar、只有 22 页有外链（2 个域名）。对 AI 检索站来说，这是最大的流量缺口。

## 修复清单（按 权重 × 可提升分 排序）

| # | 动作 | 页数 | 预估增益 | 工时 |
|---:|---|---:|---:|---:|
| 1 | 修 title/description 生成：品牌后缀只在 ≤60 时拼；description 重写到 140–155 | 204 + 251 | SEO 42→88，**+9.2** | 4–6h |
| 2 | 经验页加厚：把 45 词的源正文扩到 150–250 词（只写该条已有事实，不编新事实）+ 压缩共享模板 | 124 | 原创 28→55、深度 22→35，**+4.8** | 12–18h |
| 3 | 加 `Our view` 立场块（analysis 7 + 45 problems 的高流量页） | 7–20 | 主观 8→45，**+3.7** | 3–5h |
| 4 | AIO：llms.txt 全量覆盖（266）+ 271 个 `index.md` sidecar + alternate 声明 | 271 | AIO 25→50，**+3.8** | 3–4h |
| 5 | 薄页补内容：strategies(17)/recovery(12)/relapse(6)/tools(2)/hubs，补到 ≥400–600 词，加可复算数据 | ~45 | 深度 22→40，**+1.8** | 8–12h |
| 6 | 补 `{OPERATOR-INFO}` / `{OPERATOR-EMAIL}`（需业主：主体名、地址、邮箱）+ accessibility 页 | 272 | 完整度 62→76，**+2.1** | 0.5h + 等资料 |
| 7 | 每个 problem 补 1–3 条真实外链引用（DOI/PubMed/WHO）；analysis 补 references | 45 + 7 | AIO 25→33，**+1.2** | 6–10h |
| 8 | schema：单问页 `FAQPage`→`QAPage`；192 个 Article 补 author/publisher；og:image 覆盖 271 | 271 | AIO +0.8 | 2–3h |
| 9 | 数据子站：补 404；title 66 条、desc 106 条收敛；llms 覆盖 119 | 119 | 综合 +1.2 | 3–4h |
| 10 | www→apex 301、站内搜索入口 | 1 | +0.4 | 1h |
| 11 | 内容自洽：6 个 pattern 的 supporting_experiences <3（alone-at-home 0 条）；45/45 题 `related_experiences` 全是 synthetic | 12 + 45 | 内容审计口径，+0.8 | 1–2h |

**全部执行后预估：38.9 → 66–70。**

> 注：第 1、4 是「模板/产物级」一次改动覆盖全站；第 2、7 是内容级，需要逐页写。第 6 项不是写作能解决的：没有业主提供的运营主体与邮箱，`{OPERATOR-INFO}` 只能保持占位。
