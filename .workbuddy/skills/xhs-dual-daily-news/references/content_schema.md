# `template/content.js` 字段说明

每天只需覆盖写入这个文件（保留结构、替换内容），`template/app.js` 会把数据绑定到 4 个 HTML，`render.py` 再输出 8 张 1080×1440 卡片。每个领域 = 1 张封面 + 3 张内页。

文件顶层为 `window.XHS_CONTENT = { common, ai, finance, links }`。

## common（全局署名）
| 字段 | 说明 |
|---|---|
| `brand` | 固定 `@QuantCorner · 午读手记`，不出现学校/专业字眼 |
| `edgeNote` | 固定 `今天的纸边笔记` |

## ai / finance（两个领域结构类似）
| 字段 | 说明 |
|---|---|
| `pageTitle` | 页面标题，如 `AI 前沿午报` / `金融与量化午报` |
| `date` | 展示日期 `YYYY.MM.DD` |
| `issue` | 期号 `VOL.NN`，与 `issue_counter.txt` 一致 |
| `coverTitleA` / `coverTitleB` | AI 封面的两行大标题（如 `AI` + `前沿午报`）；金融用 `coverTitle` 单字段 |
| `sectionTitle` | 封面「今日要闻」栏标题；金融另有 `sectionTitleEn`（如 `SUMMARY`） |
| `headlines` | 封面 3 条要闻数组，每条 `{ no, title, note }`（金融为 `{ no, title, desc }`）；`no` 是 `01`~`03`，`note`/`desc` 写「信源 · 时间」 |
| `folioLeft` / `folioLink` | 封面页码（如 `01 / 04`）与跳转提示 |
| `pages` | 3 张内页数组，每张结构见下 |

### pages[i]（内页）
AI 风格字段：
| 字段 | 说明 |
|---|---|
| `storyLabel` | 如 `今日头条 01` |
| `storyTitleTop` / `storyTitleBottom` | 内页大标题上下两行 |
| `points` | 2 条要点数组，每条 `{ no, title, desc }`；`desc` 保留信源与数字口径 |
| `observationLabel` | 固定 `QuantCorner 观察` |
| `observation` | 一句话技术/量化锐评（贴合克制研究范） |
| `innerFolioBack` / `innerFolioRight` | 返回提示与页码 `02 / 04` 等 |

金融风格字段：
| 字段 | 说明 |
|---|---|
| `storyTitle` / `storySubtitle` | 内页标题与副标题 |
| `dataTitle` | 数据摘录框标题 |
| `metrics` | 2 个指标数组，每条 `{ label, value }`（如 `{ label: "RATE", value: "25bp" }`） |
| `dataNote` | 数据口径与来源说明，注明是否双源印证 |
| `stories` | 2 条正文数组，每条 `{ no, title, desc }` |
| `observationLabel` / `observation` | 同上 |
| `innerFolioBack` / `innerFolioRight` | 同上 |

## links（页间跳转文件名）
| 字段 | 值 |
|---|---|
| `aiCover` / `aiInner` | `ai-news.html` / `ai-news-02.html` |
| `financeCover` / `financeInner` | `finance-news.html` / `finance-news-02.html` |

## 内容纪律（与 news_policy.md 一致）
- 每条要闻/要点保留原始信源名与发布时间；核心数字须官方一手或双源交叉印证，无法核实的剔除，禁止编造。
- 估计值要注明「估计值，非官方统计」。
- 卡片内不出现学校或专业字眼；每张内页都有一句「QuantCorner 观察」。
- 期号按 `issue_counter.txt` 递增，日期为运行当天。
- 文案字数硬限制（见 `account_profile.md`）：【标题】≤20 字符、【正文】≤1000 字符，标签不计入；`verify_outputs.py` 会自动校验。
