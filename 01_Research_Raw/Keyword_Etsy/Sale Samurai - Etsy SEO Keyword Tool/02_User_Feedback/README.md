# Sale Samurai - SEMrush/SimilarWeb 分析

> **官网**: https://salesamurai.io/  
> **月访问量**: 51K (SimilarWeb数据)  
> **收集方式**: 📸 **直接截图即可!**

---

## 🎯 核心数据清单 (4个关键截图)

### 📸 截图1: 流量概览页
**SimilarWeb/SEMrush 主页面截图**
```
需要的数据:
✓ 月访问量
✓ 6个月流量趋势图
✓ 跳出率
✓ 平均访问时长
```
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-9.png)
![alt text](image-10.png)
---

### 📸 截图2: 流量来源拆解
**Traffic Sources 页面截图**
```
需要看到各渠道占比:
✓ Direct (直接访问)
✓ Organic Search (自然搜索) ← 最重要
✓ Paid Search (付费广告)
✓ Referrals (外链)
✓ Social (社交媒体)
```
![alt text](image-3.png)
---

### 📸 截图3: Top关键词列表
**Organic Keywords 页面截图**
```
需要Top 5-10个关键词及:
✓ 关键词名称
✓ 月搜索量
✓ 排名位置
✓ 流量占比
```
![alt text](image-4.png)
![alt text](image-6.png)
![alt text](image-7.png)
![alt text](image-8.png)
---

### 📸 截图4: 地域分布
**Geography 页面截图**
```
需要看到:
✓ Top 5 国家/地区
✓ 各国流量占比
```
![alt text](image-5.png)
---

### ahrefs反链查询结果
![alt text](image-11.png)

## 价格
![alt text](image-12.png)


## 💡 分析重点问题

看到数据后,我想了解:

1. **流量健康度**: 51K访问量是在增长还是下降?
2. **获客成本**: 主要靠免费SEO还是付费广告?
3. **SEO策略**: 主攻哪些关键词?(etsy seo? etsy keyword tool?)
4. **用户来源**: 用户从哪里来?(是否有特殊引流渠道?)
5. **市场定位**: 主要面向哪些国家/地区?

---

## 📋 其他产品优先级

**优先分析** (同样方式截图):
1. ⭐⭐⭐⭐⭐ Sale Samurai (当前)
2. ⭐⭐⭐⭐⭐ EverBee (市场第一,必须研究)
3. ⭐⭐⭐⭐ CraftSpy (黑马,验证数据)

**按需分析**:
- Alura, Toolsy.io, ESale

---

**数据收集方式**: 直接截图 → 发给我 → 我来分析并提炼洞察


# Sale Samurai - 用户反馈收集

## 📊 数据来源

- **Chrome Web Store评价页**: *待填充链接*
- **收集日期**: *待填充*
- **总评价数**: *待填充*
- **平均评分**: *待填充*

---

## 📁 文件说明

### reviews_negative.txt
- **内容**: 1-2星差评（重点分析）
- **格式**: 每条评价占一行，包含评分、日期、评价内容
- **示例格式**:
  ```
  ★☆☆☆☆ | 2025-12-20 | 用户名 | 这个插件数据完全不准，浪费钱！
  ★★☆☆☆ | 2025-12-18 | 用户名 | 加载太慢，经常卡死...
  ```

### reviews_neutral.txt
- **内容**: 3星中评
- **用途**: 了解"还行但不够好"的原因

### reviews_positive.txt
- **内容**: 4-5星好评
- **用途**: 找到竞品的优势点（学习）

---

## 🔍 收集目标

### 优先级1：差评（1-2星）
- **最低数量**: 50条
- **重点关注**: 功能缺失、性能问题、数据准确性

### 优先级2：好评（4-5星）
- **最低数量**: 20条
- **重点关注**: 为什么用户喜欢？核心价值是什么？

---

## 🛠️ 收集方式

### 方式1：手动复制（小规模）
1. 打开Chrome Web Store评价页
2. 按评分筛选（1星 → 2星）
3. 复制到 `reviews_negative.txt`

### 方式2：爬虫脚本（大规模）
使用Python脚本批量爬取（需遵守Chrome Web Store服务条款）

---

## 📋 数据整理要求

### 格式规范
```
评分 | 日期 | 用户名 | 评价内容
```

### 示例
```
★☆☆☆☆ | 2025-12-25 | JohnDoe | Data is completely inaccurate, waste of money!
★★☆☆☆ | 2025-12-23 | JaneSmith | Too slow, crashes often. Need refund.
```

### 注意事项
- 保留原文（英文不翻译），便于AI分析
- 如有图片/截图，可单独保存在 `screenshots/` 子目录
- 标注"有帮助"票数高的评价（如：👍 45）

---

## ✅ 收集进度

- [ ] reviews_negative.txt (目标：50条+)
- [ ] reviews_neutral.txt (目标：20条)
- [ ] reviews_positive.txt (目标：20条)

---

**状态**: 🔍 待收集
