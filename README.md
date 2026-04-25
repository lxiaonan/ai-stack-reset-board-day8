# AI 工具栈瘦身指挥台 | AI Stack Reset Board

## 中文介绍

### 这是什么

这是一个本地优先的 AI 工具栈决策网站，专门解决“工具越买越多、流程越搭越重、续费越来越乱”的现实问题。你可以把自己正在用的 AI 工具、设计工具、知识工具和自动化工具统一录进来，然后看清楚三件事：

- 哪些工具在真正撑住你的工作流
- 哪些工具其实高度重叠，正在重复付费
- 哪些订阅即将续费，必须在扣费前做决定

它不是“帮你评测所有 AI 工具”的资讯站，也不是靠模型 key 才能工作的空壳顾问。它是一块可以直接在浏览器里用的本地决策工作台。

### 为什么今天做这个

今天的选题来自同日研究里两个很强的现实信号：

- [LINUX DO: 腾了很多工具之后，我反而开始回到最朴素的工作流](https://linux.do/t/topic/1924286)
- [LINUX DO: AI开发大半年了，唠唠嗑](https://linux.do/t/topic/1671481)
- [掘金: 我的 AI 工作流：如何用 AI 提升 10 倍效率](https://juejin.cn/post/7621644374153412654)
- [掘金: 我做AI效率实战，不聊概念](https://juejin.cn/post/7611179521161969718)

这些讨论都指向同一个问题：大家缺的不是更多工具，而是一个能把“工具数量、工作流覆盖、重复成本、续费窗口”放在同一张图里审视的实际产品。

### 创新点

- 把“工具盘点 + 流程覆盖 + 重叠诊断 + 续费决策 + 场景对比”串成一个连续工作流，而不是单点表格或记账页
- 不做空泛 AI 推荐，而是用真实可解释的本地规则计算 `Keep / Watch / Cancel`
- 提供 `Lean / Core / Explore` 三种工具栈方案对比，帮助你在“省钱、稳态覆盖、探索新工具”之间做取舍
- 自带历史快照和 Memo 导出，适合每月做一次工具栈复盘

### 真实实现与 fallback

- 今天真实实现的是：工具录入、类别支出统计、流程覆盖映射、重叠信号识别、续费窗口提醒、Lean/Core/Explore 场景比较、Markdown Memo 复制、JSON 导入导出、历史快照对比、中英切换
- 当前没有接入任何外部模型或订阅平台 API；推荐结果来自浏览器内的确定性规则计算，这是刻意选择的诚实 fallback，不是假装已经接入 AI 顾问
- 页面核心数据保存在本地浏览器环境里，适合个人或小团队做自我盘点；如果要长期留档，建议导出 JSON

### 小白使用文档

- [详细小白使用文档（中英双语）](./docs/BEGINNER-GUIDE.md)

### 预览

![项目截图](./docs/screenshot.png)

![演示 GIF](./docs/demo.gif)

### 核心功能

- 录入 AI 工具、设计工具、文档工具和自动化工具的订阅信息
- 自动换算月等效成本和年成本
- 用工作流阶段映射检查 Research / Writing / Design / Build / Meetings / Automation 覆盖
- 自动识别高重叠组合，提示哪些地方在做重复付费
- 生成 `Keep / Watch / Cancel` 决策建议
- 比较 `Lean / Core / Explore` 三种工具栈方案的成本与覆盖差异
- 标记 45 天内即将续费的风险工具
- 生成决策 Memo，可直接复制
- 支持 JSON 导入导出和历史快照
- 产品内置可见的中英文切换按钮

### 使用方式

1. 先点击“载入示例”，快速理解页面结构。
2. 在 Step 1 把自己的工具录入进去，至少填名称、价格、续费日期、最近使用、覆盖流程。
3. 在 Step 2 看流程覆盖和高重叠提示，确认哪些工具其实在重复覆盖同一流程。
4. 在 Step 3 比较 Lean / Core / Explore 三种方案，选择一个作为当前推荐方案。
5. 在 Step 4 查看即将续费工具、复制 Memo、保存快照或导出 JSON。

### 本地运行

```bash
npm install
npm run dev
```

默认开发地址通常为 `http://127.0.0.1:5173/`。

## English

### What It Is

AI Stack Reset Board is a local-first decision website for people whose AI stack has become too crowded, too expensive, and too fragile. It helps you see three things clearly:

- which tools truly support your workflow
- which subscriptions overlap too much
- which renewals need a decision before the next billing date

It is not a generic AI tool review site, and it is not a fake advisor that only works if you bring a model key. It is a practical browser-based decision board.

### Why This Project Today

Today’s concept came from same-day signals that pointed to the same friction:

- [LINUX DO: After trying too many tools, I came back to the simplest workflow](https://linux.do/t/topic/1924286)
- [LINUX DO: Half a year into AI development, here are the headaches](https://linux.do/t/topic/1671481)
- [Juejin: My AI workflow and how I actually improved efficiency](https://juejin.cn/post/7621644374153412654)
- [Juejin: I only want AI efficiency workflows that truly land in daily work](https://juejin.cn/post/7611179521161969718)

These discussions point to the same real need: people do not need more tools, they need one place to review tool count, workflow coverage, overlap cost, and renewal pressure together.

### Innovation

- Connects inventory, workflow coverage, overlap diagnosis, renewal planning, and scenario comparison into one continuous workflow
- Avoids vague “AI says keep this” logic and instead ships a transparent local rule engine for `Keep / Watch / Cancel`
- Adds `Lean / Core / Explore` stack comparison so users can trade off savings, coverage, and experimentation deliberately
- Includes snapshots and memo export for recurring monthly stack reviews

### What Really Works Today

- The shipped build really supports tool intake, category spend analysis, workflow-stage mapping, overlap signals, renewal alerts, Lean/Core/Explore comparison, Markdown memo copy, JSON import/export, snapshot history, and a visible bilingual toggle
- There is no external model integration or subscription-platform API in the current version; the recommendation engine is deterministic and local by design, which is the honest working fallback
- Core data stays in local browser storage, so export JSON if you want long-term archival

### Beginner Guide

- [Detailed beginner guide in Chinese and English](./docs/BEGINNER-GUIDE.md)

### Preview

![Project screenshot](./docs/screenshot.png)

![Demo GIF](./docs/demo.gif)

### Core Features

- Track AI, design, documentation, and automation subscriptions in one place
- Convert each plan into monthly and yearly cost views
- Map tools against Research, Writing, Design, Build, Meetings, and Automation stages
- Detect overlap signals where multiple tools are covering the same workflow
- Generate `Keep / Watch / Cancel` recommendations
- Compare `Lean / Core / Explore` stack scenarios
- Surface renewals due within 45 days
- Generate a decision memo you can copy immediately
- Support JSON import/export and snapshot history
- Includes a visible Chinese / English language switch inside the product

### How To Use

1. Start with `Load Demo` so you can understand the structure quickly.
2. In Step 1, add your real tools with price, renewal date, last used date, and covered workflow stages.
3. In Step 2, inspect workflow coverage and overlap signals.
4. In Step 3, compare Lean, Core, and Explore scenarios and choose the scenario you want to use for the memo.
5. In Step 4, review the renewal window, copy the memo, save a snapshot, or export JSON.

### Run Locally

```bash
npm install
npm run dev
```

The development server usually runs at `http://127.0.0.1:5173/`.
