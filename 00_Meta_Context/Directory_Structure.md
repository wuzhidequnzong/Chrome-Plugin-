# 目录结构说明

## 设计原则

本项目的目录结构遵循以下原则：
1. **按工作流分层**：原始数据 → 分析处理 → 决策产出
2. **按关键词隔离**：未来可扩展到其他赛道（POD, Dropshipping等）
3. **按竞品对象分组**：每个竞品独立文件夹，避免混淆
4. **三层数据结构**：源代码 → 用户反馈 → AI分析

---

## 完整目录树

```
Etsy-Extension-Project/
│
├── .cursorrules                             # AI工作流规则（Cursor/Claude使用）
├── README.md                                # 项目总览
│
├── 00_Meta_Context/                         # 【元信息区】
│   ├── Methodology.md                       # "痛苦指数"方法论详解
│   ├── Project_Phases.md                    # 项目阶段定义（Phase 1-4）
│   └── Directory_Structure.md               # 本文档
│
├── 01_Research_Raw/                         # 【原始调研区】
│   │
│   ├── Keyword_Etsy/                        # 针对"Etsy"关键词的调研
│   │   │
│   │   ├── Summary_List.md                  # Top 10竞品总览
│   │   │                                    # 内容：插件名、链接、安装量、评分、更新时间
│   │   │
│   │   ├── Sale_Samurai/                    # 竞品1示例
│   │   │   ├── 01_Source_Code/              # 插件源代码
│   │   │   │   ├── manifest.json            # 插件配置
│   │   │   │   ├── background.js            # 后台脚本
│   │   │   │   ├── content.js               # 内容脚本
│   │   │   │   └── ...                      # 其他源文件
│   │   │   │
│   │   │   ├── 02_User_Feedback/            # 用户评价
│   │   │   │   ├── reviews_negative.txt     # 1-2星差评（重点）
│   │   │   │   ├── reviews_neutral.txt      # 3星中评
│   │   │   │   └── reviews_positive.txt     # 4-5星好评
│   │   │   │
│   │   │   └── 03_AI_Analysis/              # AI分析草稿
│   │   │       ├── pain_points_analysis.md  # 痛点分类与频次统计
│   │   │       ├── code_structure.md        # 技术架构分析
│   │   │       └── feature_gaps.md          # 功能缺失总结
│   │   │
│   │   ├── Etags/                           # 竞品2
│   │   │   ├── 01_Source_Code/
│   │   │   ├── 02_User_Feedback/
│   │   │   └── 03_AI_Analysis/
│   │   │
│   │   ├── Everbee/                         # 竞品3（按需添加）
│   │   │   └── ...
│   │   │
│   │   └── [其他竞品]/                      # 动态扩展
│   │
│   └── Keyword_Dropshipping/                # 【预留】未来其他赛道
│       └── README.md                        # 说明当前为空，预留扩展
│
├── 02_Product_Docs/                         # 【产品文档区】
│   ├── Competitor_Matrix.md                 # 竞品横向对比矩阵
│   │                                        # 格式：表格对比（功能/性能/定价/痛点）
│   │
│   ├── Pain_Points_Summary.md               # 痛点汇总与优先级
│   │                                        # 格式：按严重度+频次排序
│   │
│   ├── MVP_Requirements.md                  # MVP需求文档（PRD）
│   │                                        # 格式：用户故事 + 功能清单 + 非功能需求
│   │
│   └── Tech_Feasibility.md                  # 技术可行性评估
│                                            # 格式：架构方案 + 风险评估 + 时间预估
│
└── 04_Dev_Src/                              # 【开发源码区】
    └── README.md                            # 说明Phase 2启动后使用
```

---

## 各目录详细说明

### 📁 `00_Meta_Context/` - 元信息区

**作用**：项目的"宪法"，定义方法论和工作流。

**何时使用**：
- 项目启动时阅读
- 新成员onboard时参考
- 方法论调整时更新

**谁维护**：项目负责人

---

### 📁 `01_Research_Raw/` - 原始调研区

**作用**：存放未经整合的原始数据，按关键词和竞品隔离。

**目录层级逻辑**：
```
第1层：按关键词隔离（Keyword_Etsy / Keyword_Dropshipping）
       → 为什么？未来可能研究多个赛道，避免混淆

第2层：竞品对象分组（Sale_Samurai / Etags / ...）
       → 为什么？每个竞品独立分析，便于对比

第3层：数据类型分类（01_Source_Code / 02_User_Feedback / 03_AI_Analysis）
       → 为什么？相同类型数据统一管理，AI分析更高效
```

**文件命名规范**：
- 源代码：保持原文件名（如`manifest.json`）
- 评价文件：`reviews_negative.txt`（必须用下划线，不用空格）
- 分析文档：`pain_points_analysis.md`（描述性命名）

**数据来源标注**：
每个竞品文件夹建议包含一个`_metadata.txt`：
```
插件名称: Sale Samurai
Chrome Web Store ID: abcdefghijk123456
数据爬取时间: 2025-12-27
安装量: 50,000+
评分: 2.8星
```

---

### 📁 `02_Product_Docs/` - 产品文档区

**作用**：存放"多竞品对比后"的决策级文档。

**核心区别**：
- `01_Research_Raw/` = 单个竞品的原始数据
- `02_Product_Docs/` = 多竞品整合后的战略决策

**文档关系**：
```
Competitor_Matrix.md        （横向对比）
      ↓
Pain_Points_Summary.md      （痛点优先级）
      ↓
MVP_Requirements.md         （需求定义）
      ↓
Tech_Feasibility.md         （技术评估）
      ↓
决策：GO / NO-GO
```

**产出格式要求**：
- 使用Markdown表格（便于对比）
- 每个结论附数据来源（如：引用差评原文）
- 版本标注（如：v20251227）

---

### 📁 `04_Dev_Src/` - 开发源码区

**作用**：Phase 2启动后的代码实现区域。

**当前状态**：空（Phase 1不涉及代码）

**未来结构预览**：
```
04_Dev_Src/
├── manifest.json          # Chrome插件配置
├── background.js          # 后台脚本
├── content.js             # 内容脚本
├── popup/                 # 弹窗UI
├── options/               # 设置页面
└── utils/                 # 工具函数
```

---

## 工作流示例

### 场景1：添加新竞品分析

```bash
# 1. 创建竞品文件夹
mkdir -p "01_Research_Raw/Keyword_Etsy/Everbee/01_Source_Code"
mkdir -p "01_Research_Raw/Keyword_Etsy/Everbee/02_User_Feedback"
mkdir -p "01_Research_Raw/Keyword_Etsy/Everbee/03_AI_Analysis"

# 2. 下载源代码（手动操作）
# Chrome → Extensions → Everbee → 复制文件到 01_Source_Code/

# 3. 爬取评价（脚本或手动）
# 输出到：02_User_Feedback/reviews_negative.txt

# 4. AI分析
# Cursor/Claude读取源代码和差评 → 输出到 03_AI_Analysis/
```

### 场景2：生成竞品对比矩阵

```bash
# 读取多个竞品的 03_AI_Analysis/ 数据
# 整合到：02_Product_Docs/Competitor_Matrix.md

# 示例表格格式：
| 竞品 | 安装量 | 评分 | 核心痛点 | 技术架构 |
|------|--------|------|---------|---------|
| Sale Samurai | 50K | 2.8 | 数据不准 | API逆向 |
| Etags | 30K | 3.2 | 付费墙高 | 爬虫 |
```

---

## 扩展性设计

### 未来赛道扩展
当需要研究新赛道（如POD, Shopify等）：
```bash
# 直接新建关键词目录
mkdir -p "01_Research_Raw/Keyword_POD"
mkdir -p "01_Research_Raw/Keyword_Shopify"

# 复用相同的三层结构
```

### 竞品数量增加
当某个关键词下竞品超过10个：
```bash
# 在 Summary_List.md 中维护完整列表
# 只深度分析Top 3-5个（三层结构）
# 其他竞品仅记录基础信息
```

---

## 注意事项

### ✅ 应该做
- **保持目录命名一致性**（下划线，不用空格）
- **数据溯源**（每个分析结论注明来源）
- **版本控制**（重大更新用日期标注）

### ❌ 不应该做
- **不要混合不同关键词的数据**（严格隔离）
- **不要在`01_Research_Raw/`直接写决策文档**（应在`02_Product_Docs/`）
- **不要在Phase 1写代码**（`04_Dev_Src/`暂时为空）

---

**目录结构版本**：v1.0 (2025-12-27)  
**维护者**：项目负责人
