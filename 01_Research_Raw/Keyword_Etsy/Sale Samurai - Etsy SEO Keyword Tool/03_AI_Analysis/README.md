# Sale Samurai - AI分析工作区

## 📝 目录用途

此目录存放AI（如Cursor/Claude）对Sale Samurai的分析草稿，为后续整合到产品文档做准备。

---

## 📁 建议文件结构

### 推荐文件

#### 1. pain_points_analysis.md
**内容**：差评痛点分类与频次统计

**格式示例**：
```markdown
## 痛点分类

### 1. 数据准确性问题 🔥🔥🔥🔥🔥 (提及频次：45%)
- "搜索量数据完全不对"（12条）
- "关键词建议都是无关的"（8条）
- ...

### 2. 性能问题 🔥🔥🔥 (提及频次：30%)
- "加载超过1分钟"（7条）
- "经常崩溃"（5条）
- ...

### 3. 付费墙过高 🔥🔥 (提及频次：15%)
- "免费版几乎没用"（4条）
- ...
```

---

#### 2. code_structure.md
**内容**：技术架构分析

**格式示例**：
```markdown
## 技术栈
- Manifest Version: V2 / V3
- 核心API: chrome.storage, chrome.tabs
- 数据获取方式: REST API / 爬虫

## 关键代码片段
- manifest.json中的权限设置
- background.js中的API调用逻辑

## 技术风险识别
- 是否有反爬虫机制？
- 数据更新频率？
```

---

#### 3. feature_gaps.md
**内容**：功能缺失总结

**格式示例**：
```markdown
## 用户期待但缺失的功能

1. **批量导出功能** (10条评价提及)
2. **历史数据对比** (7条评价提及)
3. **移动端支持** (5条评价提及)
```

---

#### 4. competitive_advantages.md
**内容**：竞品优势点（从好评中提取）

**格式示例**：
```markdown
## Sale Samurai的优势

1. **关键词研究深度** (好评高频词)
2. **UI界面友好** (部分用户认可)
```

---

## 🤖 AI工作流建议

### Step 1: 读取源代码
```
请AI分析：
- 01_Source_Code/manifest.json
- 01_Source_Code/background.js

输出到：code_structure.md
```

### Step 2: 读取差评
```
请AI分析：
- 02_User_Feedback/reviews_negative.txt

输出到：pain_points_analysis.md
```

### Step 3: 交叉验证
```
结合代码和差评，找到"技术原因导致的痛点"

输出到：root_cause_analysis.md
```

---

## ⚠️ 注意事项

- **允许粗糙**：此目录是草稿区，不需要完美格式
- **快速迭代**：AI分析可以多次运行，覆盖更新
- **数据溯源**：每个结论注明来源（如：第X条评价）

---

## ✅ 分析进度

- [ ] code_structure.md - 技术架构分析
- [ ] pain_points_analysis.md - 痛点分类统计
- [ ] feature_gaps.md - 功能缺失总结
- [ ] competitive_advantages.md - 竞品优势提取

---

**状态**: 🔍 待分析
