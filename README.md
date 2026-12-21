<p align="center">
  <a href="https://najia-ai-course.pages.dev/">
    <img src="./assets/workbuddy-guide-banner.png" alt="WorkBuddy 全链路教学：首页预览" width="100%">
  </a>
</p>

<h1 align="center">WorkBuddy 全链路教学</h1>

<p align="center"><strong>从第一项任务，到一支 AI 团队</strong></p>

<p align="center">
  <a href="https://najia-ai-course.pages.dev/">在线阅读</a> ·
  <a href="https://najia-ai-course.pages.dev/course/">四档课程体系</a> ·
  <a href="./docs/reading-guide.md">阅读指南</a> ·
</p>

> 这不是官方功能说明书的改写，而是一本以真实任务为主线的实战读本。先完成安装和第一项工作，再进入移动办公、知识管理、专业诊断、内容自动化和多 Agent 团队，最后把一次成功变成团队可复用的工作系统。
>
> 本书同时是**[四档课程体系](./docs/course/index.md)**的主干读本：课程讲到哪一档，这里就有对应的完整实操细节，章节按课程阶段归组。

## 在线阅读

推荐访问 **[najia-ai-course.pages.dev](https://najia-ai-course.pages.dev/)** 阅读。网站提供完整侧边栏、全文搜索、章节目录、深色模式、流程图和移动端适配。

GitHub 适合了解项目和参与贡献；真正阅读本教程时，网站体验更完整。

## 你会在这里看到什么

| 部分 | 内容 |
| --- | --- |
| [四档课程体系](./docs/course/index.md) | T1 基础版 / T2 进阶版 / T3 私享家版 / T4 擒龙尊享版，以及与 28 章的对应关系 |
| 第一篇 · 使用手册 | 下载、安装、界面、第一个任务、Skill、连接器、API 和自动化 |
| 第二篇 · 案例篇 | 办公、文件、远程、资讯、知识、会议、投资、视频、自媒体和 GEO |
| 第三篇 · 进阶篇 | 打造 Skill、多 Agent 系统设计、自动化可靠性 |
| 第四篇 · 岗位与行业 | 不同岗位的使用路线和行业工作流 |
| 附录 | 常用指令模板与场景速查表 |

## 推荐阅读方式

- **想系统学一遍**：从[四档课程体系](./docs/course/index.md)进入，按 T1 → T4 顺序推进；每一档的导读页都列明了"这一档学什么、对应读本哪些章"。
- **第一次使用**：从[第 1 章](./docs/bluebook/第一篇%20使用手册：先把%20WorkBuddy%20用起来/第%201%20章%20初识%20WorkBuddy/index.md)开始，按顺序完成第一篇。
- **已经有具体任务**：直接进入第二篇对应案例，跑通后再阅读第三篇。
- **准备团队落地**：重点阅读第三、四篇，并记录权限边界、验收标准和失败回退。

更完整的路线见[如何阅读本教程](./docs/reading-guide.md)。

## 本地阅读与开发

想参与开发或改内容？先看[协作开发说明](./协作开发说明.md)（环境、命令、目录、提交流程、避坑清单，一份讲全）。

需要 Node.js 20～24，推荐 Node.js 22。

```bash
npm install
npm run dev
```

本地构建：

```bash
npm run docs:build
npm run docs:preview
```

## 目录结构

```text
najia-ai-course
├─ .github/
├─ docs/
│  ├─ .vitepress/                  # 网站配置、主题、导航与 SEO
│  ├─ bluebook/                    # 本教程正式章节
│  ├─ public/                      # 网站图片等静态资源
│  ├─ index.md                     # 网站首页
│  └─ reading-guide.md             # 阅读指南
├─ scripts/                        # 内容同步与辅助工具
└─ README.md                       # 中文项目说明
```

## 部署

本站使用 **VitePress + Cloudflare Pages + GitHub**。Cloudflare Pages 连接本仓库的 `main` 分支后，每次推送都会自动构建部署。配置见 [DEPLOYMENT.md](./DEPLOYMENT.md)。

## 声明

本项目是社区维护的 WorkBuddy 实战知识库。涉及产品功能、界面、价格、可用范围和安全策略等时效性信息时，请以 WorkBuddy 官方渠道为准。


## 开源协议

本项目采用 [MIT License](./LICENSE) 开源。你可以自由使用、复制、修改和分发本项目，但需要保留原始版权声明和许可证文本。
