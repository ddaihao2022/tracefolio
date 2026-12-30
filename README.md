<div align="center">

# 迹线 Tracefolio

**把散落的代码，自动变成拿得出手的作品证据。**

本地优先的 Electron 桌面作品证据库，为开发者、竞赛选手与升学申请者而做。

[![GitHub release](https://img.shields.io/github/v/release/ddaihao2022/tracefolio)](https://github.com/ddaihao2022/tracefolio/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-d9f28b.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Windows%20x64-17191f.svg)](https://github.com/ddaihao2022/tracefolio/releases)

</div>

## 为什么做迹线

你做过很多项目，但到了写简历、准备作品集或升学材料的时候，却很难立刻说清楚：

- 哪些项目真正做完了，哪些还只是半成品？
- 最近半年到底推进了哪些事情？
- 比赛获奖、上线链接和用户反馈分别能证明什么？
- 面对不同机会，怎样快速整理出一份可信的项目履历？

迹线直接读取本地 Git 仓库与工程文件，把这些碎片整理成持续更新的作品证据。它不替你编故事，只帮你找到那些真实发生过的成果。

## 核心功能

### GitHub 项目导入

连接 GitHub 后，可以导入你有权访问的公开、私有与组织仓库，无需先克隆到本地：

- 自动复用本机 GitHub CLI 登录，或使用 Personal Access Token
- 导入仓库描述、默认分支、语言分布、Star 数与真实提交量
- 自动读取依赖清单识别框架
- 与本地已有远程仓库自动去重
- Token 使用 Windows 系统加密存储，不写入明文备份
- 断开连接时仅移除 GitHub 项目，保留本地项目和成果证据

### 手动管理项目

不想要的项目可以从详情抽屉一键移除。迹线会记住排除标识，重新扫描本地目录或同步 GitHub 时不会再次导入；在「设置与数据 → 已移除项目」中可以随时恢复全部。

### 本地项目扫描

选择项目文件夹即可扫描，自动识别：

- Git 提交数量、最近提交时间与远程仓库
- 主要编程语言与技术栈
- React、Vue、Express、Electron、Flask 等常见框架
- README、测试、CI、LICENSE、版本标签等工程信号

### 工程成熟度评估

通过 9 项可检查的工程信号，区分「想法」「进行中」与「可展示」，让项目状态一目了然。评分用于发现缺口，不构成绝对评价。

### 成果证据记录

为项目记录比赛、奖项、上线地址、用户反馈、证书文件与项目说明。每一条证据都可以在导出履历时单独引用。

### 项目成长追踪

重新扫描时对比历史快照，记录新增提交、成熟度变化与活跃状态。项目不是一张静态截图，而是一条持续生长的迹线。

### 一键导出作品履历

将项目、技术栈、工程信号与成果证据导出为 Markdown，可直接用于简历、作品集、自我介绍或升学材料。

### 本地优先与数据备份

- 不需要账号，不上传代码
- 项目数据保存在本机
- 支持 JSON 数据备份与恢复
- 扫描过程只读取本地文件

## 下载与运行

### Windows 便携版

前往 [Releases](https://github.com/ddaihao2022/tracefolio/releases/latest) 下载：

```text
Tracefolio-1.0.0-portable.exe
```

双击即可运行，无需安装。

> 当前版本未做商业代码签名。如果 Windows SmartScreen 提示未知发布者，确认文件来自本仓库 Release 后，可选择「仍要运行」。

### 从源码运行

需要 Node.js 20 或更高版本。

```bash
git clone https://github.com/ddaihao2022/tracefolio.git
cd tracefolio
npm install
npm start
```

### 打包 Windows 便携版

```bash
npm run dist
```

成品输出到 `dist/` 目录。

## 快速开始

1. 打开迹线，点击「添加项目」
2. 选择包含 `.git` 目录或项目文件的文件夹
3. 等待扫描完成，在「项目作品」中查看技术版图与成熟度
4. 点击「连接 GitHub」，复用 GitHub CLI 登录或填写只读 Token
5. 在「成果证据」中补充奖项、链接、反馈与证书
6. 随时重新扫描或同步 GitHub，让迹线记录新的进展
7. 在「履历导出」中生成 Markdown；登录后用户名自动用于展示与导出，未登录时可在设置中填写展示名称

建议从一个正在维护的真实项目开始，再逐步把过去的作品加入进来。

## 隐私说明

迹线不包含遥测、广告或云端同步。本地项目的扫描、分析与存储均在本机完成；只有主动连接 GitHub 后，才会通过 GitHub 官方 API 读取你有权访问的仓库信息。

你需要自行妥善保管项目数据与导出的履历文件。如果备份中包含证书路径、内部链接或其他敏感信息，分享前请先检查。

## 技术栈

- [Electron](https://www.electronjs.org/) — 跨平台桌面应用
- Node.js — 文件扫描、Git 分析与本地存储
- 原生 HTML / CSS / JavaScript — 无前端框架依赖

## 项目结构

```text
tracefolio/
├── assets/          # 应用图标与构建资源
├── src/
│   ├── main.js      # 主进程：扫描、Git 分析、存储与导出
│   ├── preload.js   # 安全的 IPC 桥接
│   ├── app.js       # 界面与交互
│   ├── index.html   # 应用入口
│   └── styles.css   # 界面样式
├── package.json
└── README.md
```

## 路线图

- [x] 本地 Git 仓库扫描与技术栈识别
- [x] 工程成熟度评估
- [x] 成果证据记录
- [x] 项目成长追踪
- [x] Markdown 履历导出与 JSON 备份
- [x] GitHub 仓库导入、私有仓库支持与凭证加密存储
- [ ] macOS / Linux 构建
- [ ] 更多语言与框架识别
- [ ] 更细粒度的履历模板

## 贡献

欢迎提交 Issue 或 Pull Request。提交前请确保：

- 新功能经过真实项目验证
- 不引入遥测或未经授权的数据上传
- 保持本地优先与轻量依赖
- 提交信息使用英文 conventional commit 格式

## 许可证

[MIT](LICENSE) © 2026 代鱼
