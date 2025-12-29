# TagHero: Etsy Listings Doctor - 产品需求文档 (PRD)

> **版本**: V2.0 (终极版设计)  
> **日期**: 2025-12-29  
> **状态**: 战略设计阶段  
> **核心目标**: 打造一款"智能、真实、免费"的 Etsy 全场景分析工具

---

## 1. 产品定位 (Product Positioning)

### 1.1 我们是谁？(WHO)
**TagHero** = Etsy 版的 AITDK + 卖家的随身军师

我们是一款**轻量级、页面增强型**的 Chrome 插件，不做"大而全"的 SaaS 平台，只做**"当前页面的智能分析面板"**。

### 1.2 为谁服务？(FOR WHOM)
**目标客群**：Etsy 中小卖家 (年GMV $10K - $100K)

**用户画像**：
*   **新手卖家 Sarah** (30%)：刚开店1-6个月，迷茫期，不知道卖什么、怎么定价、用什么标签。
*   **进阶卖家 Mike** (50%)：开店1-3年，有稳定销量，想通过研究竞品突破瓶颈。
*   **专业卖家 Lisa** (20%)：全职做 Etsy，需要快速批量分析竞品，提高选品效率。

### 1.3 解决什么问题？(WHAT PROBLEM)
**核心痛点**：信息不对称 + 决策盲区

| 场景 | 用户困惑 | 现有工具的问题 | 我们的解决方案 |
|:---|:---|:---|:---|
| 看竞品商品 | "他用了什么标签？" | Etsy把标签藏在页面底部，难找 | **一键提取13个标签+竞争度** |
| 定价决策 | "卖这个价能赚多少？" | 需要手动用Excel算Etsy费用 | **实时利润计算器** |
| 研究对手店铺 | "这个店铺卖得怎么样？" | EverBee数据是瞎猜的 | **真实店铺数据（销量/评分/爆款）** |
| 选品验证 | "这个关键词竞争大吗？" | Sale Samurai用Google数据误导 | **Etsy站内真实竞争度** |

---

## 2. 终极版架构设计 (Ultimate Architecture)

### 2.1 核心设计哲学

**Context-Aware Tabs (环境感知式Tab)**
*   **固定Tab结构**：用户不会迷路，学习成本低。
*   **智能锚定显示**：根据当前页面类型，自动跳转到对应Tab。
*   **内容动态适配**：同一个Tab，在不同页面显示不同内容。

### 2.2 Tab 架构规划

```text
+--------------------------------------------------+
|  TagHero                              [x] Close  |
|  [Ad] 📦 Packaging | 🎨 Canva (Affiliate)        |
|--------------------------------------------------|
|  [📦 Listing]  [🏪 Shop]  [🔍 Keyword]  [🖼️ Images]  |
|--------------------------------------------------|
|                                                  |
|          (Tab Content Area)                      |
|                                                  |
+--------------------------------------------------+
```

**Tab清单**：
1.  **📦 Listing** (商品分析)：Tags、利润计算、商品健康度
2.  **🏪 Shop** (店铺情报)：店铺销量、爆款商品、平均价格
3.  **🔍 Keyword** (关键词研究)：竞争度、相关词、趋势
4.  **🖼️ Images** (图片工具)：批量下载、图片优化建议
5.  **🤖 AI** (智能助手) [V2.0]：标题优化、描述重写

### 2.3 智能锚定逻辑

| 当前页面 | URL Pattern | 默认Tab | 可用Tab |
|:---|:---|:---|:---|
| **商品详情页** | `/listing/123456...` | 📦 Listing | 全部可用 |
| **店铺页** | `/shop/ShopName` | 🏪 Shop | Shop, Images |
| **搜索结果页** | `/search?q=...` | 🔍 Keyword | Keyword, Images |
| **首页** | `etsy.com` | - | 显示引导："请打开商品或店铺页面使用" |

---

## 3. 终极版详细设计 (Detailed Design)

### 3.1 Tab 1: 📦 Listing (商品分析)

**适用页面**：商品详情页 (`/listing/...`)

```text
+-------------------------------------------------------+
|  📦 LISTING ANALYSIS                                   |
|-------------------------------------------------------|
|                                                       |
|  💰 PROFIT CALCULATOR                                 |
|  +-------------------------------------------------+  |
|  | Price:    $25.00  (Auto-detected)               |  |
|  | Shipping: $3.50   (Auto-detected)               |  |
|  | Cost:     [Input: $5.00]                        |  |
|  |------------------------------------------------|  |
|  | Listing Fee:      -$0.20                        |  |
|  | Transaction Fee:  -$1.63 (6.5%)                 |  |
|  | Processing Fee:   -$1.00 (3%+$0.25)             |  |
|  | Shipping Cost:    [Input: $2.00]                |  |
|  |================================================|  |
|  | 💵 Net Profit:    $17.67  (Margin: 62%)         |  |
|  +-------------------------------------------------+  |
|                                                       |
|  🏷️ TAGS ANALYSIS (13/13)                             |
|  [Copy All] [Export CSV 🔒]                           |
|                                                       |
|  1. (🔴 High 54k)   Gift for Her                      |
|  2. (🟢 Low 2k)     Custom Resin Mug                  |
|  3. (🟡 Med 15k)    Handmade Pottery                  |
|  4. (🟢 Low 3k)     Personalized Gift                 |
|  5. (🟡 Med 12k)    Unique Birthday                   |
|  ... (显示全部13个)                                    |
|                                                       |
|  📊 LISTING HEALTH SCORE: 78/100 (Good)               |
|  +-------------------------------------------------+  |
|  | ✅ Title Length:    128/140 chars (Perfect)      |  |
|  | ⚠️  Photos:         6/10 (Add 4 more!)           |  |
|  | ✅ Description:     850 words (Excellent)        |  |
|  | ⚠️  Tags:           11/13 used (Use all!)        |  |
|  | ✅ Shipping:        Free shipping enabled        |  |
|  +-------------------------------------------------+  |
|                                                       |
|  📈 LISTING STATS                                     |
|  - Views:       1,204                                 |
|  - Favorites:   54                                    |
|  - Created:     2023-10-15 (1.2 years ago)            |
|  - Updated:     2025-12-20 (9 days ago)               |
|                                                       |
+-------------------------------------------------------+
```

**数据来源**：
*   `Price/Shipping`: DOM抓取 `.wt-text-title-01` 或 `meta[property="product:price"]`
*   `Tags`: `window.Etsy.listing.tags` 或页面底部 `Explore related searches`
*   `竞争度`: 后台 `fetch('https://www.etsy.com/search?q={tag}')` 解析结果数
*   `Views/Favorites`: DOM抓取 `.wt-text-caption` 区域
*   `Health Score`: 基于Title/Photos/Description等字段的评分算法

---

### 3.2 Tab 2: 🏪 Shop (店铺情报)

**适用页面**：店铺页 (`/shop/...`) 或 商品页（显示该商品所属店铺）

```text
+-------------------------------------------------------+
|  🏪 SHOP INTELLIGENCE                                 |
|-------------------------------------------------------|
|                                                       |
|  📊 SHOP OVERVIEW                                     |
|  +-------------------------------------------------+  |
|  | Shop Name:      CraftyHands                      |  |
|  | Total Sales:    50,432                           |  |
|  | Shop Rating:    4.8★ (2,341 reviews)             |  |
|  | Opened:         2018-03-12 (6.8 years ago)       |  |
|  | Location:       Portland, OR, USA                |  |
|  +-------------------------------------------------+  |
|                                                       |
|  💵 REVENUE ESTIMATE                                  |
|  +-------------------------------------------------+  |
|  | Average Price:      $28.50                       |  |
|  | Est. Monthly Revenue: $42,000 - $65,000          |  |
|  | Est. Monthly Sales:  1,470 - 2,280 orders        |  |
|  +-------------------------------------------------+  |
|  ⚠️ Note: Estimates based on public data             |
|                                                       |
|  🔥 TOP 10 BEST SELLERS                               |
|  +-------------------------------------------------+  |
|  | 1. Custom Name Necklace         $35  (320 sales) |  |
|  | 2. Personalized Mug             $22  (287 sales) |  |
|  | 3. Handmade Candle              $18  (245 sales) |  |
|  | ... (可滚动查看更多)                              |  |
|  +-------------------------------------------------+  |
|                                                       |
|  🏷️ SHOP'S TOP TAGS (Most Used)                       |
|  - Personalized Gift (Used in 45% listings)          |
|  - Custom Name (38%)                                  |
|  - Handmade (32%)                                     |
|  ... (Top 20)                                         |
|                                                       |
|  [Export Shop Report CSV 🔒]                          |
|                                                       |
+-------------------------------------------------------+
```

**数据来源**：
*   `Total Sales/Rating`: DOM抓取店铺页 `.shop-sales` 区域
*   `Best Sellers`: 爬取店铺 "Bestsellers" 页面
*   `Top Tags`: 分析店铺所有商品的标签频次

---

### 3.3 Tab 3: 🔍 Keyword (关键词研究)

**适用页面**：搜索结果页 (`/search?q=...`)

```text
+-------------------------------------------------------+
|  🔍 KEYWORD RESEARCH                                  |
|-------------------------------------------------------|
|                                                       |
|  🎯 KEYWORD: "handmade mug"                           |
|                                                       |
|  📊 COMPETITION ANALYSIS                              |
|  +-------------------------------------------------+  |
|  | Total Results:       15,432 listings             |  |
|  | Competition Level:   🟡 Medium                   |  |
|  | Avg. Price:          $24.50                      |  |
|  | Price Range:         $8 - $120                   |  |
|  +-------------------------------------------------+  |
|                                                       |
|  💡 RELATED KEYWORDS (Click to search)                |
|  +-------------------------------------------------+  |
|  | • custom mug              (🟢 2k results)        |  |
|  | • personalized mug        (🔴 45k results)       |  |
|  | • ceramic mug handmade    (🟢 3k results)        |  |
|  | • pottery mug             (🟡 12k results)       |  |
|  | • unique coffee mug       (🟡 18k results)       |  |
|  +-------------------------------------------------+  |
|                                                       |
|  🔥 TOP 5 SHOPS IN THIS NICHE                         |
|  +-------------------------------------------------+  |
|  | 1. MugsByEmily          (4.9★, 12k sales)        |  |
|  | 2. CeramicStudioCo      (4.7★, 8k sales)         |  |
|  | 3. HandmadeHaven        (4.8★, 6k sales)         |  |
|  | ... (点击可跳转店铺)                              |  |
|  +-------------------------------------------------+  |
|                                                       |
|  [Export Keyword Report CSV 🔒]                       |
|                                                       |
+-------------------------------------------------------+
```

**数据来源**：
*   `Total Results`: 解析搜索页 HTML 中的 `X,XXX results`
*   `Avg Price`: 计算当前搜索结果前20个商品的平均价
*   `Related Keywords`: Etsy Autocomplete API (免费)
*   `Top Shops`: 解析搜索结果页的店铺信息

---

### 3.4 Tab 4: 🖼️ Images (图片工具)

**适用页面**：商品页、店铺页、搜索页 (通用)

```text
+-------------------------------------------------------+
|  🖼️ IMAGE TOOLS                                       |
|-------------------------------------------------------|
|                                                       |
|  📥 DOWNLOAD OPTIONS                                  |
|  +-------------------------------------------------+  |
|  | Current Page Type: Listing                       |  |
|  |                                                  |  |
|  | Found 8 images on this page                      |  |
|  |                                                  |  |
|  | [Download Main Image (HD)]                       |  |
|  | [Download All Images (Zip)]                      |  |
|  | [Download First 5 Images]                        |  |
|  +-------------------------------------------------+  |
|                                                       |
|  🖼️ IMAGE PREVIEW                                     |
|  +-------------------------------------------------+  |
|  | [Thumbnail 1] [Thumbnail 2] [Thumbnail 3] ...    |  |
|  | (点击任意图片单独下载)                            |  |
|  +-------------------------------------------------+  |
|                                                       |
|  💡 IMAGE INSIGHTS (商品页专属)                       |
|  +-------------------------------------------------+  |
|  | ✅ Image Count: 8/10 (Good)                      |  |
|  | ⚠️  Video: None (Add video for +30% conversion) |  |
|  | ✅ Main Image: Square format (Perfect for Etsy) |  |
|  +-------------------------------------------------+  |
|                                                       |
+-------------------------------------------------------+
```

---

## 4. 功能优先级矩阵 (Feature Priority Matrix)

| 功能名称 | 归属Tab | 优先级 | 版本 | 付费类型 | 功能说明 |
|:---|:---|:---|:---|:---|:---|
| **Tags提取** | Listing | P0 | V1.0 | 免费 | 提取13个标签并显示 |
| **竞争度红绿灯** | Listing | P0 | V1.0 | 免费 | 查询每个Tag的竞争结果数 |
| **Tags一键复制** | Listing | P0 | V1.0 | 免费 | 复制所有标签到剪贴板 |
| **利润计算器** | Listing | P0 | V1.0 | 免费 | 输入成本，实时计算利润 |
| **Listing健康度评分** | Listing | P1 | V1.0 | 免费 | 标题/图片/描述质量评分 |
| **导出Listing CSV** | Listing | P1 | V1.0 | 🌟 好评解锁 | 导出单个商品数据 |
| **下载主图** | Images | P1 | V1.0 | 免费 | 下载当前商品主图 |
| **下载全部图片** | Images | P2 | V1.5 | 免费 | 打包下载所有图片 |
| **店铺总览** | Shop | P1 | V1.5 | 免费 | 显示店铺销量/评分 |
| **店铺Top 10商品** | Shop | P2 | V1.5 | 免费 | 显示该店爆款列表 |
| **导出Shop CSV** | Shop | P2 | V1.5 | 🌟 好评解锁 | 导出店铺完整报告 |
| **关键词竞争度** | Keyword | P1 | V1.5 | 免费 | 搜索页显示竞争分析 |
| **相关关键词** | Keyword | P2 | V2.0 | 免费 | 基于Etsy Autocomplete |
| **Top 5店铺** | Keyword | P2 | V2.0 | 免费 | 该关键词的头部卖家 |
| **AI标题优化** | AI | P1 | V2.0 | 💬 分享解锁 | GPT重写SEO标题 |
| **AI描述生成** | AI | P2 | V2.0 | 💬 分享解锁 | 生成商品描述 |
| **批量分析** | All | P3 | V3.0 | 💰 付费($5/mo) | 一次分析50个商品 |

**付费类型说明**：
*   **免费**：永久免费
*   **🌟 好评解锁**：给5星好评后永久解锁
*   **💬 分享解锁**：分享到Reddit/Facebook后解锁
*   **💰 付费**：需要订阅Pro版

---

## 5. 页面适配规则 (Page Adaptation Rules)

| 页面类型 | URL Pattern | 显示的Tab | 隐藏的Tab | 默认锚定 |
|:---|:---|:---|:---|:---|
| **商品详情页** | `/listing/123...` | 全部 | 无 | 📦 Listing |
| **店铺页** | `/shop/ShopName` | Shop, Images | Listing, Keyword | 🏪 Shop |
| **搜索结果页** | `/search?q=...` | Keyword, Images | Listing, Shop | 🔍 Keyword |
| **首页** | `etsy.com` | 无 | 全部 | 显示引导文案 |

**首页引导文案**：
```text
+-------------------------------------------------------+
|  👋 Welcome to TagHero!                               |
|                                                       |
|  This tool works on:                                  |
|  • 📦 Product Listing Pages                           |
|  • 🏪 Shop Pages                                      |
|  • 🔍 Search Result Pages                             |
|                                                       |
|  👉 Open any Etsy listing to get started!            |
+-------------------------------------------------------+
```

---

## 6. 技术架构 (Tech Stack)

*   **框架**: Plasmo (React + TypeScript + Tailwind CSS)
*   **权限 (Manifest V3)**:
    *   `activeTab`: 读取当前页面DOM
    *   `storage`: 保存用户设置、解锁状态
    *   `scripting`: 注入侧边栏UI
    *   `host_permissions`: `https://www.etsy.com/*`
*   **数据兜底机制**:
    *   多选择器兜底（如价格：`.wt-text-title-01` || `meta[property]` || Regex匹配）
    *   后台请求失败显示"N/A"并提供重试按钮
*   **防封禁策略**:
    *   后台请求增加随机延迟 (300-800ms)
    *   使用 `AbortController` 控制并发数 (最多3个同时请求)

---

## 7. 增长策略 (Growth Strategy)

### 7.1 冷启动 (V1.0)
*   **好评解锁CSV导出**：引导用户评分，快速拉升Chrome商店评分
*   **ASO优化**：插件名称 `TagHero: Etsy Tags & Profit Calculator (Free Sale Samurai Alternative)`

### 7.2 裂变引爆 (V2.0)
*   **分享解锁AI功能**：用户分享到Reddit后解锁AI标题优化
*   **Reddit投放**：在 r/EtsySellers 分享"开发者自用工具"故事

### 7.3 商业化 (V3.0)
*   **Pro版 $5/mo**：批量分析、历史数据、高级AI功能
*   **Affiliate广告**：顶部广告位推荐 Printful, Canva 等工具

---

## 8. 下一步 (Next Steps)

**终极版设计完成 ✅**

现在需要：
1.  **确认终极版设计无误**
2.  **规划V1.0 MVP范围**（从终极版中选哪些功能）
3.  **开始开发**

---

**本文档定义了TagHero的终极形态。所有版本迭代将以此为北极星。**
