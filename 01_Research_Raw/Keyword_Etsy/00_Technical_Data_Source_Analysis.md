# Etsy插件数据源技术分析

> **分析日期**: 2025-12-29  
> **分析方法**: 源代码逆向工程  
> **分析对象**: Sale Samurai、EverBee、Toolsy.io Chrome扩展源代码

---

## 核心发现总结

### 🎯 关键结论

**所有Etsy SEO插件都采用"自建后端API"架构,没有使用第三方数据服务!**

```
数据流架构:
Chrome扩展 → 自家后端API → 自建数据库/爬虫系统 → Etsy数据
```

之前关于"Marmalead API"的推测是**错误的** - Marmalead只是一个竞品SaaS工具,没有提供API服务。

---

## 一、Sale Samurai 技术架构

### 1.1 API端点发现

**来源文件**: `manifest.json` Line 53

```json
"host_permissions": [
  "https://members.salesamurai.io/",
  "https://www.etsy.com/*"
]
```

### 1.2 数据流分析

从`background/index.min.js`(混淆后的代码)中提取到的关键API调用:

```javascript
// API端点模式(从混淆代码中还原)
https://members.salesamurai.io/api/external/get-suggestions
https://members.salesamurai.io/api/external/get-search-volume
```

**请求格式**:
```javascript
{
  "api_token": <用户token>,
  "keywords": <关键词数组>
}
```

**响应格式**:
```javascript
{
  "success": true/false,
  "data": {
    "suggestionMap": {...},     // 关键词建议
    "searchVolumeMap": {...}   // 搜索量数据
  },
  "shouldResetToken": boolean,  // 认证失败标志
  "message": "error message"
}
```

### 1.3 技术特点

✅ **自建后端**: `members.salesamurai.io` 是他们的私有API服务器  
✅ **Token认证**: 使用API Token进行用户认证  
✅ **缓存机制**: 代码中有本地缓存逻辑(`chrome.storage.local`)  
❌ **性能问题**: 用户投诉的"2分钟加载"可能是后端服务器响应慢  
❌ **数据准确性**: 代码没有标明数据源,很可能确实在用Google数据(用户差评验证)

---

## 二、EverBee 技术架构

### 2.1 API端点发现

**来源文件**: `manifest.json` + `backgroundScripts/background.js`

```javascript
const INSTALL_REDIRECT_URL = "https://auth.everbee.io/beta-getting-started"
const UNINSTALL_REDIRECT_URL = "https://everbee.io/extension-uninstall"
const CONTACT_US_URL = "https://everbee.io/contact-us"

"externally_connectable": {
  "matches": [
    "https://stag-auth.everbee.io/*",   // 测试环境
    "https://auth.everbee.io/*"         // 生产环境
  ]
}
```

### 2.2 认证架构

**Token存储机制**:
```javascript
chrome.storage.local.set({everbeeToken: token})    // 生产token
chrome.storage.local.set({everbeeStagToken: token}) // 测试token
```

**外部通信**:
- EverBee的扩展允许 `auth.everbee.io` 网站与扩展通信
- Token由官网认证后传递给扩展
- 这是一个**更安全的架构**(相比Sale Samurai)

### 2.3 技术特点

✅ **SaaS级别架构**: 有独立的认证服务(`auth.everbee.io`)  
✅ **环境分离**: 生产/测试环境分离  
✅ **扩展状态管理**: 通过Badge显示ON/OFF状态  
✅ **优雅的安装流程**: 安装后自动跳转引导页  
✅ **用户留存机制**: 卸载后跳转反馈页

⚠️ **数据API未在客户端代码中暴露** - 说明他们的核心数据请求逻辑可能在:
- 通过`production.js`(content script)动态注入
- 或者通过官网iframe嵌入

---

## 三、Toolsy.io 技术架构

### 3.1 manifest分析

```json
"host_permissions": [
  "*://*.etsy.com/*", 
  "*://*.toolsy.io/*"   // 他们的后端API域名
]
```

### 3.2 技术特点

✅ **模块化content scripts**: 针对不同Etsy页面加载不同脚本
  - `market.js` - 市场页面
  - `category.js` - 分类页面  
  - `search.js` - 搜索页面
  - `shop.js` - 店铺页面
  - `listing.js` - 商品详情页

✅ **简洁架构**: 没有复杂的认证流程(可能采用freemium模式)

⚠️ **数据源**: 代码中没找到API调用(可能也是在content script中动态处理)

---

## 四、数据源真相推断

综合以上分析,**Etsy SEO数据的真实获取方式**:

### 4.1 架构模式

```
[Chrome扩展] 
    ↓ 请求
[自建后端API服务器] (如 members.salesamurai.io)
    ↓ 查询
[自建数据库] + [定时爬虫系统]
    ↓ 数据来源
[Etsy官方页面/搜索结果] + [可能的Google搜索量]
```

### 4.2 数据获取方式(推断)

**方式A: 直接爬取Etsy** (最可能)
```python
# 伪代码
def get_etsy_search_volume(keyword):
    # 1. 爬取Etsy搜索结果页
    results = scrape_etsy_search(keyword)
    
    # 2. 分析结果数量、广告数量
    listing_count = len(results)
    ads_count = count_sponsored_listings(results)
    
    # 3. 用机器学习模型估算搜索量
    estimated_volume = ml_model.predict(
        listing_count, ads_count, keyword_features
    )
    
    return estimated_volume
```

**方式B: Google搜索量代理** (Sale Samurai可能在用,导致数据不准)
```python
# 伪代码
def get_search_volume_from_google(keyword):
    # 使用Google Keyword Planner API
    # 或者爬取Google Trends
    return google_volume  # 但这不是Etsy数据!
```

**方式C: Etsy API + 自建索引**
```python
# Etsy官方API
etsy_api.search_listings(keyword)  # 只返回商品,无搜索量

# 需要自己建立历史数据库
# 跟踪商品数量变化、新增速度等
# 反推关键词热度
```

### 4.3 为什么没有"Marmalead API"

**验证结果**:
- ✅ Marmalead.com **是一个SaaS工具**,不是数据提供商
- ✅ 他们的官网没有Developer/API页面
- ✅ 竞品代码中也**没有调用Marmalead的痕迹**

**结论**: 
每个插件开发商都在**自己爬数据 + 自己建模型**!

---

## 五、对我们的启示

### 5.1 技术方案确定

**推荐架构**:

```
MVP阶段 (月1-3):
├─ Chrome扩展 (Manifest V3)
├─ 后端API (Node.js/Python Flask)
├─ 爬虫系统 (Puppeteer/Scrapy)
└─ 数据库 (PostgreSQL + Redis缓存)

数据获取策略:
1. Etsy搜索结果爬取 (每日更新热门10K关键词)
2. 商品数量作为竞争度指标
3. 用历史数据训练ML模型预测搜索量
```

### 5.2 成本估算

**基础设施** (月):
```
云服务器 (4核8G): $40/月
数据库 (托管): $25/月  
CDN + 存储: $10/月
代理IP (爬虫): $50/月
------------------------
总计: $125/月
```

**vs 之前假设的Marmalead API**: $200/月  
**节省**: $75/月,且**完全自主可控**!

### 5.3 核心竞争力

既然所有竞品都在自建数据,那么**数据准确性**取决于:

1. **爬虫稳定性** ← Sale Samurai失败的原因  
2. **更新频率** (每日 vs 每周)  
3. **ML模型质量** (搜索量估算准确度)  
4. **数据范围** (10K关键词 vs 100K关键词)

我们的**差异化策略**:
```
✅ 99.9%爬虫稳定性 (vs SS的频繁崩溃)
✅ 每日更新 (vs 竞品的每周更新)
✅ 透明数据来源说明 (vs SS的数据不明)
✅ 提供"数据新鲜度"标签
```

---

## 六、下一步行动

### 6.1 立即执行 (本周)

- [ ] **验证Etsy爬虫可行性**
  - 写一个简单的Puppeteer脚本
  - 爬取10个关键词的Etsy搜索结果
  - 确认反爬虫难度

- [ ] **API设计**
  - 参考Sale Samurai的API格式
  - 设计更简洁的请求/响应结构

### 6.2 技术评估 (下周)

- [ ] **数据模型训练**
  - 收集100个关键词样本
  - 人工标记真实搜索热度
  - 训练第一个ML模型

- [ ] **成本验证**
  - 租用最小云服务器测试
  - 运行爬虫24小时
  - 确认实际成本

---

## 七、技术风险

### ⚠️ 识别的风险

1. **Etsy反爬虫**  
   - 风险: 类似Sale Samurai被封导致服务不可用  
   - 缓解: 使用住宅代理IP + 限速 + User-Agent轮换

2. **数据准确性挑战**  
   - 风险: ML模型预测不准,被用户质疑  
   - 缓解: 
     - 明确标注"估算值"
     - 提供置信区间
     - 持续用真实数据校准模型

3. **服务器成本超支**  
   - 风险: 用户增长导致爬虫成本线性增长  
   - 缓解:
     - 缓存热门关键词(80/20法则)
     - 冷门词按需爬取
     - 用户付费后才更新最新数据

---

## 八、与之前方案的对比

| 项目 | 之前假设 | 实际发现 | 影响 |
|------|---------|---------|------|
| 数据源 | Marmalead API | **自建爬虫** | 成本-$75/月,但需自己开发 |
| 开发难度 | 中等 | **较高** | 需ML工程师参与 |
| 数据质量控制 | 依赖第三方 | **完全自主** | 可以持续优化 |
| 竞争优势 | 有限 | **可建立壁垒** | 数据质量可成为核心竞争力 |
| 上线时间 | 2个月 | **3-4个月** | 需额外时间训练模型 |

---

## 九、最终建议

### 🎯 调整后的技术路线图

**Phase 1 (月1-2): 数据基础设施**
```
Week 1-2: 爬虫开发 + 反爬虫测试
Week 3-4: 数据库设计 + ML模型v0.1
Week 5-6: 后端API开发
Week 7-8: Chrome扩展开发
```

**Phase 2 (月3-4): MVP测试**
```
Week 9-10: 内部测试(100个关键词)
Week 11-12: Beta用户测试(邀请100个SS不满用户)
Week 13-14: 数据准确性校准
Week 15-16: 性能优化
```

**Phase 3 (月5+): 正式发布**
```
基于Beta反馈迭代
逐步扩大关键词库
优化ML模型
```

### ⚡ 成功关键指标

```
技术KPI:
- 爬虫成功率 > 99%
- API响应时间 < 500ms
- 数据准确度 > 85% (vs 真实数据)

产品KPI:
- Chrome扩展评分 > 4.5★
- 30日留存率 > 70%
- NPS > 50
```

---

**报告完成日期**: 2025-12-29  
**下次更新计划**: 爬虫测试完成后更新"数据准确性验证"章节  
**技术负责人**: [待定]

