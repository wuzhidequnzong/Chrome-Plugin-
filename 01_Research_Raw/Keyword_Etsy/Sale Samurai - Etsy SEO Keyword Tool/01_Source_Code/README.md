# Sale Samurai - 源代码说明

## 📦 代码来源

- **下载日期**: *待填充*
- **插件版本**: *待填充*
- **Chrome Web Store ID**: *待填充*

---

## 📁 源代码结构

请将下载解压后的插件源代码放置在此目录：

```
01_Source_Code/
├── manifest.json          # 插件配置文件（核心）
├── background.js          # 后台脚本
├── content.js             # 内容脚本
├── popup/                 # 弹窗UI
├── icons/                 # 图标资源
└── ...                    # 其他文件
```

---

## 🔍 关键文件优先级

### 必读文件（技术分析用）
1. **manifest.json** - 了解插件架构、权限、API使用
2. **background.js** - 核心逻辑、数据请求、存储
3. **content.js** - 页面交互、DOM操作

### 参考文件
- popup.html / popup.js - UI交互逻辑
- options.html / options.js - 设置页面

---

## 📋 下载步骤

1. 在Chrome安装 **Sale Samurai** 插件
2. 打开 `chrome://extensions/`
3. 启用"开发者模式"
4. 找到Sale Samurai，点击"查看详情"
5. 复制"ID"（如：abcdefghijk12345）
6. 进入目录：
   ```
   Mac: ~/Library/Application Support/Google/Chrome/Default/Extensions/[插件ID]/
   Windows: C:\Users\[用户名]\AppData\Local\Google\Chrome\User Data\Default\Extensions\[插件ID]\
   ```
7. 复制最新版本号文件夹中的所有文件到此目录

---

## ⚠️ 注意事项

- 仅用于学习和竞品分析，尊重原作者版权
- 不要直接复制商业化使用
- 重点关注技术架构和数据获取方式

---

**状态**: 🔍 待下载
