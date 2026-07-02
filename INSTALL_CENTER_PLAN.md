# AI 一键安装中心 — 实现计划

## 页面结构（共6屏）

### 第一屏：Hero 区
- 标题：「一键安装所有热门 AI」
- 副标题：无需配置环境，无需代码基础。支持 Windows / macOS
- 标签：远程协助安装｜本地部署｜API 接入｜持续更新
- 主按钮：一键安装

### 第二屏：支持的产品卡片
- Claude
- OpenClaw
- Hermes
- Codex

每个产品包含：
- 名称
- 简短描述
- 安装命令（可复制）

### 第三屏：安装命令区
- macOS / Windows 切换标签
- 一键复制命令框
- 显示支持的依赖和环境配置

### 第四屏：AI 模型 Logo 墙
分成三组展示：

**国内模型**
- MiniMax
- Kimi（月之暗面）
- DeepSeek
- 智谱 GLM
- 通义千问
- 豆包

**国外模型**
- Claude (Anthropic)
- GPT-4o (OpenAI)
- Codex
- Gemini（预留）

**开源模型**
- Groq (Llama 3.3)
- SiliconFlow
- Llama, Gemma, Mistral, Yi, InternLM, Phi

### 第五屏：安装后即可体验的功能
- AI 助理
- AI 编程
- AI 写文章
- AI 做 PPT
- AI 做 Excel
- AI 自媒体
- AI 运营
- AI 客服
- AI 数据分析
- AI 浏览网页
- AI 文件管理
- AI 自动办公
- AI 工作流
- AI Agent
- MCP 工具
- Browser Use
- 本地知识库
- 多模型切换

### 第六屏：我们提供
✅ 一键安装
✅ 远程安装
✅ Windows
✅ macOS
✅ API 配置
✅ 国内模型接入
✅ 国外模型接入
✅ 持续更新
✅ 技术支持

### 第七屏：FAQ
- 常见问题解答

---

## 实现步骤

### 步骤 1：修改导航栏（Navbar.tsx）
- 添加「一键安装」导航链接

### 步骤 2：创建新页面（app/install/page.tsx）
- 实现上述6屏内容
- 参考 Raycast + Vercel + Cursor 的设计风格

### 步骤 3：添加必要的组件
- 复制命令按钮组件
- Logo 墙展示组件
- FAQ 折叠组件

### 步骤 4：添加样式
- 保持与现有设计系统一致
- 使用现有的 CSS 变量

---

## 设计参考

### Raycast 风格元素
- 简洁的 Hero 区
- 大标题 + 副标题 + CTA 按钮
- 灰色背景下的卡片布局

### Vercel 风格元素
- 渐变文字效果
- 网格布局
- 简洁的命令复制区

### Cursor 风格元素
- 功能特性网格
- Logo 墙展示
- 黑白灰为主的配色

---

## 文件修改列表

1. **components/Navbar.tsx** — 添加导航链接
2. **app/install/page.tsx** — 新建安装中心页面
3. **app/install/layout.tsx** — 可选，页面独立配置

---

## 页面路由

访问路径：`/install`
