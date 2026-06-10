# 🍃 正念饮食日记 · Mindful Eating Diary App

一款面向正念饮食行为研究的日记应用，帮助研究参与者记录每餐进食细节、进行日常反思，并通过数据可视化追踪一周的饮食行为趋势。

A mindful eating behavior research diary app that helps study participants log meal details, complete daily reflections, and track weekly eating behavior trends through data visualization.

---

## 📋 目录 · Table of Contents

- [项目背景](#-项目背景--project-background)
- [技术栈](#-技术栈--tech-stack)
- [项目结构](#-项目结构--project-structure)
- [功能模块](#-功能模块--feature-modules)
- [快速开始](#-快速开始--getting-started)
- [设计系统](#-设计系统--design-system)
- [开发指南](#-开发指南--development-guide)

---

## 🎯 项目背景 · Project Background

本项目源自 Figma 设计稿，通过 Figma Make 生成初始代码框架。设计原型见 [Figma 设计稿](https://www.figma.com/design/gF3Sf1huNjOtwXLA0nX0xC/Mindful-Eating-Diary-App)。

应用服务于一项为期 **14 天**的正念饮食行为研究（IRB #2026-MEL-042），旨在帮助参与者：

- 记录每餐的食物描述、进食时长、咀嚼频率
- 记录进食环境（地点、陪伴者、手机/媒体使用）
- 评估餐前心情与餐后满足感
- 完成每日反思问题
- 通过周度可视化报告观察自身饮食行为模式

---

## 🛠️ 技术栈 · Tech Stack

| 类别 · Category     | 技术 · Technology                                             |
| ------------------- | ------------------------------------------------------------- |
| **构建工具**        | [Vite 6](https://vitejs.dev/)                                 |
| **UI 框架**         | [React 18](https://react.dev/) + TypeScript                   |
| **CSS 方案**        | [Tailwind CSS v4](https://tailwindcss.com/)                   |
| **组件库**          | [shadcn/ui](https://ui.shadcn.com/)（基于 Radix UI 原语）    |
| **图表可视化**      | [Recharts](https://recharts.org/)                             |
| **动画**            | [Motion](https://motion.dev/)（原 Framer Motion）             |
| **表单处理**        | [React Hook Form](https://react-hook-form.com/)               |
| **图标**            | [Lucide React](https://lucide.dev/)                           |
| **日期处理**        | [date-fns](https://date-fns.org/)                             |
| **主题切换**        | [next-themes](https://github.com/pacocoursey/next-themes)     |
| **其他**            | Material UI、react-dnd、sonner、canvas-confetti               |

---

## 📁 项目结构 · Project Structure

```
Mindful Eating Diary App/
├── index.html                        # HTML 入口文件
├── package.json                      # 项目依赖与脚本
├── vite.config.ts                    # Vite 配置（React + Tailwind 插件、路径别名、Figma 资源解析）
├── postcss.config.mjs                # PostCSS 配置
├── pnpm-workspace.yaml               # pnpm workspace 配置
├── default_shadcn_theme.css          # shadcn/ui 默认主题（备用）
├── ATTRIBUTIONS.md                   # 第三方资源归属声明
├── guidelines/
│   └── Guidelines.md                 # AI 辅助开发规范模板
├── src/
│   ├── main.tsx                      # React 应用入口
│   ├── styles/
│   │   ├── index.css                 # 样式入口（聚合 fonts + tailwind + theme）
│   │   ├── fonts.css                 # Google Fonts 字体引入
│   │   ├── tailwind.css              # Tailwind v4 配置入口
│   │   └── theme.css                 # 全局 CSS 变量（light/dark 双主题 + shadcn token 映射）
│   └── app/
│       ├── App.tsx                   # 根组件：手机外框模拟器 + 底部导航栏 + 4 个 Tab 路由
│       └── components/
│           ├── HomePage.tsx          # 主页：研究进度、今日记录入口、近期记录
│           ├── MealEntryPage.tsx     # 用餐记录页：食物描述、照片、时长、咀嚼、环境、心情等
│           ├── DailyReflectionPage.tsx # 每日反思页：5 个反思提示 + 研究观察指标
│           ├── WeeklySummaryPage.tsx   # 周度总结页：图表分析（时长/咀嚼/环境/饥饿感）+ 研究发现
│           ├── SharedElements.tsx    # 共享 UI 组件（便签、和纸胶带、进度环、评分等）
│           ├── figma/
│           │   └── ImageWithFallback.tsx # 图片组件（带加载失败兜底）
│           └── ui/                   # shadcn/ui 组件库（40+ 组件）
│               ├── accordion.tsx     # 手风琴
│               ├── alert-dialog.tsx  # 警告对话框
│               ├── alert.tsx         # 警告提示
│               ├── aspect-ratio.tsx  # 宽高比容器
│               ├── avatar.tsx        # 头像
│               ├── badge.tsx         # 徽章
│               ├── breadcrumb.tsx    # 面包屑
│               ├── button.tsx        # 按钮
│               ├── calendar.tsx      # 日历
│               ├── card.tsx          # 卡片
│               ├── carousel.tsx      # 轮播
│               ├── chart.tsx         # 图表容器
│               ├── checkbox.tsx      # 复选框
│               ├── collapsible.tsx   # 折叠面板
│               ├── command.tsx       # 命令面板
│               ├── context-menu.tsx  # 右键菜单
│               ├── dialog.tsx        # 对话框
│               ├── drawer.tsx        # 抽屉
│               ├── dropdown-menu.tsx # 下拉菜单
│               ├── form.tsx          # 表单
│               ├── hover-card.tsx    # 悬停卡片
│               ├── input-otp.tsx     # OTP 输入
│               ├── input.tsx         # 输入框
│               ├── label.tsx         # 标签
│               ├── menubar.tsx       # 菜单栏
│               ├── navigation-menu.tsx # 导航菜单
│               ├── pagination.tsx    # 分页
│               ├── popover.tsx       # 弹出框
│               ├── progress.tsx      # 进度条
│               ├── radio-group.tsx   # 单选组
│               ├── resizable.tsx     # 可调整面板
│               ├── scroll-area.tsx   # 滚动区域
│               ├── select.tsx        # 选择器
│               ├── separator.tsx     # 分隔线
│               ├── sheet.tsx         # 侧滑面板
│               ├── sidebar.tsx       # 侧边栏
│               ├── skeleton.tsx      # 骨架屏
│               ├── slider.tsx        # 滑块
│               ├── sonner.tsx        # Toast 通知
│               ├── switch.tsx        # 开关
│               ├── table.tsx         # 表格
│               ├── tabs.tsx          # 标签页
│               ├── textarea.tsx      # 文本域
│               ├── toggle-group.tsx  # 切换组
│               ├── toggle.tsx        # 切换
│               ├── tooltip.tsx       # 工具提示
│               ├── use-mobile.ts     # 移动端检测 Hook
│               └── utils.ts          # 工具函数（cn）
```

---

## 🧩 功能模块 · Feature Modules

### 1. 🏠 主页 · HomePage

- **研究进度卡片**：展示当前第几天 / 总共 14 天，环形进度条，已完成天数打勾
- **今日状态**：显示当日是否有用餐记录、用餐次数 / 平均时长 / 平均满足感统计
- **开始记录按钮**：一键跳转到用餐记录页
- **近期记录**：以手写便签风格展示最近 3 天的记录摘要
- **研究员备注**：固定提示卡片

### 2. 📝 用餐记录 · MealEntryPage

完整的一餐记录表单，包含：

- **食物描述**：纸纹笔记本风格的多行文本输入
- **食物照片**：模拟拍照区域（点击切换状态）
- **进食时间**：开始时间 + 结束时间选择器，自动计算进食时长
- **咀嚼频率**：步进器（±5）配合快捷预设值（5~30 次/分钟）
- **进食地点**：标签选择（家里 / 宿舍 / 餐厅 / 食堂 / 办公室 / 路上 / 咖啡厅 / 其他）
- **用餐陪伴**：多选标签（独自 / 家人 / 朋友 / 同事 / 伴侣）
- **手机/媒体使用**：多选标签（手机 / 电视 / 电脑 / 音乐 / 播客 / 无）
- **餐前心情**：5 级 emoji 评分
- **餐后满足感**：5 级 emoji 评分
- **饥饿感回归时间**：单选标签
- **补充备注**：自由文本输入

### 3. 💭 每日反思 · DailyReflectionPage

- **5 个反思提示**：可展开/折叠的回答区域（正念、进食速度、环境、饥饿信号、分心）
- **进度条**：显示回答完成度
- **研究观察指标**：研究者填写的标准化评估（进食速度 + 饥饿感水平）
- **研究者备忘**：自由文本区域
- **今日整体状态**：6 种情绪标签多选（疲惫 / 愉快 / 压力大 / 分心 / 平静 / 忙碌）

### 4. 📊 本周总结 · WeeklySummaryPage

使用 **Recharts** 实现的数据可视化模块：

- **统计卡片**：平均进食时长、平均咀嚼频率、平均满足感、家中进食比例
- **进食时长趋势**：折线图，含目标线（25 分钟）
- **咀嚼频率**：柱状图
- **进食环境分布**：环形饼图
- **饥饿感规律**：日内折线图
- **研究发现**：4 条基于数据的观察发现（便签卡片展示）

---

## 🚀 快速开始 · Getting Started

### 环境要求 · Prerequisites

- **Node.js** ≥ 18
- **pnpm**（推荐，项目使用 pnpm workspace）

### 安装与运行 · Installation & Running

```bash
# 1. 安装依赖
pnpm install

# 2. 启动开发服务器
pnpm run dev

# 3. 构建生产版本
pnpm run build
```

启动后访问终端输出的本地地址（默认 `http://localhost:5173`）即可看到应用。

### 包管理器说明

项目配置了 [pnpm workspace](https://pnpm.io/workspaces)，使用 `pnpm` 可获得最佳依赖管理体验。如需使用 npm：

```bash
npm install
npm run dev
```

---

## 🎨 设计系统 · Design System

### 视觉风格 · Visual Style

应用采用「手写笔记本」风格，模拟纸质日记的使用体验：

- **字体**：中文使用 **Ma Shan Zheng**（马山正），英文使用 **Caveat**，均为手写风格字体
- **配色**：暖色调纸质主题，米色背景 + 棕色文字 + 便签纸色彩点缀
- **装饰元素**：和纸胶带（Washi Tape）、便签纸（Sticky Note）、纸纹格线（Ruled Lines）、笔记本红边线（Margin Line）
- **外框**：模拟 iPhone 手机外框（390×844px），包含状态栏、底部导航栏、Home Indicator

### 主题变量 · Theme Tokens

所有颜色通过 CSS 自定义属性定义在 `src/styles/theme.css`，支持 **light / dark** 双主题：

| 变量                   | Light 模式     | Dark 模式      | 用途                |
| ---------------------- | -------------- | -------------- | ------------------- |
| `--background`         | `#F5EFE0`      | `#2A2018`      | 页面背景            |
| `--foreground`         | `#3D2B1F`      | `#F5EFE0`      | 主文字颜色          |
| `--card`               | `#FBF7EE`      | `#352A1E`      | 卡片背景            |
| `--primary`            | `#8B5E3C`      | `#C4956A`      | 主色调（棕色系）    |
| `--secondary`          | `#8FA98A`      | `#5A7A5A`      | 辅助色（绿色系）    |
| `--accent`             | `#D4856A`      | `#D4856A`      | 强调色（陶土色）    |
| `--muted`              | `#E8DFD0`      | `#3D2F22`      | 弱化背景            |
| `--paper-line`         | `rgba(139,94,60,0.1)` | —        | 纸纹横线颜色        |
| `--paper-margin`       | `rgba(211,133,106,0.35)` | —     | 笔记本红边线颜色    |

### 共享组件 · Shared Components

`SharedElements.tsx` 提供了一系列反映设计风格的复用组件：

| 组件                   | 说明                              |
| ---------------------- | --------------------------------- |
| `WashiTape`            | 和纸胶带装饰（支持 dots/stripes/solid 图案） |
| `StickyNote`           | 手写便签纸（可自定义颜色和旋转角度） |
| `PaperRuledLines`      | 笔记本横线纸纹背景                  |
| `NotebookMarginLine`   | 笔记本左侧红边线                    |
| `SpiralBinding`        | 螺旋装订环装饰                      |
| `ProgressRing`         | SVG 环形进度条                      |
| `PencilDivider`        | 铅笔风格分隔线                      |
| `EmojiRating`          | 5 级 emoji 评分组件                 |
| `HandwrittenLabel`     | 手写英文文本（Caveat 字体）         |
| `ChineseHandwritten`   | 手写中文文本（Ma Shan Zheng 字体）  |
| `TagChip`              | 可选中标签芯片                      |
| `PaperTextarea`        | 纸纹笔记本风格的多行文本输入         |

---

## 💡 开发指南 · Development Guide

### 路径别名

项目配置了 `@` 别名指向 `src/` 目录：

```typescript
import { WashiTape } from '@/app/components/SharedElements';
```

### Figma 资源引用

Vite 配置了自定义插件解析 `figma:asset/` 前缀的导入，映射到 `src/assets/` 目录：

```typescript
import imageUrl from 'figma:asset/photo.png';
// 解析为: src/assets/photo.png
```

### Tailwind CSS v4

项目使用 Tailwind CSS v4，通过 Vite 插件集成。无需手动配置 `tailwind.config.ts`。主题 token 通过 `theme.css` 中的 `@theme inline` 块暴露给 Tailwind 使用。

### shadcn/ui 组件

项目内嵌了完整的 shadcn/ui 组件库（基于 Radix UI），所有组件位于 `src/app/components/ui/`。使用 `cn()` 工具函数（基于 clsx + tailwind-merge）合并类名。

### 应用架构

- **无路由库**：Tab 切换使用 React 状态管理（`useState`），无 URL 路由
- **状态管理**：各页面组件自管理本地状态，无全局状态库
- **数据来源**：当前为静态演示数据，实际使用时需接入后端 API

---

## 📄 第三方资源 · Third-Party Resources

- UI 组件来自 [shadcn/ui](https://ui.shadcn.com/)，基于 MIT 许可证
- 图片资源来自 [Unsplash](https://unsplash.com/)
- 图标来自 [Lucide](https://lucide.dev/)
- 原始设计来自 [Figma](https://www.figma.com/design/gF3Sf1huNjOtwXLA0nX0xC/Mindful-Eating-Diary-App)

---

## 📜 许可证 · License

本项目由 Figma Make 生成。请参考原始 Figma 设计了解许可信息。