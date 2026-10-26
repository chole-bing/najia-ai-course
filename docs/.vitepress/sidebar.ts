import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

import type { DefaultTheme } from "vitepress";

const route = (...segments: string[]): string =>
  encodeURI(`/bluebook/${segments.map((segment) => segment.trim()).join("/")}/`);

const part1 = "第一篇 使用手册：先把 WorkBuddy 用起来";
const part2 = "第二篇 案例篇：从一项任务到一支 AI 团队";
const part3 = "第三篇 进阶篇：把案例变成自己的工作系统";
const part4 = "第四篇 岗位与行业落地";
const appendix = "附录";
/** T1 基础版课程配套章节（本站自建，非读本原有章节） */
const t1part = "T1 基础版：AI 认知与上手";

const item = (directory: string, text = directory): DefaultTheme.SidebarItem => ({
  text,
  link: route(directory),
});

/**
 * 读取章节 index.md 的一级标题作为侧边栏文本。
 * 章节目录名与章号存在历史错位（例如目录仍写"第 8 章"而正文 H1 已是"第 9 章"），
 * 以正文 H1 为准可彻底消除手工编号覆盖表带来的漂移。
 */
const chapterTitle = (parent: string, directory: string): string => {
  try {
    const markdown = readFileSync(
      new URL(`../bluebook/${parent}/${directory}/index.md`, import.meta.url),
      "utf8",
    );
    const heading = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim();
    if (heading) return heading;
  } catch {
    /* 读取失败时退回目录名 */
  }
  return directory;
};

const child = (
  parent: string,
  directory: string,
  text?: string,
): DefaultTheme.SidebarItem => ({
  text: text ?? chapterTitle(parent, directory),
  link: route(parent, directory),
});

/** T1 九节课次章节 */
const t1Lessons = [
  "L01 AI 认知地图",
  "L02 会选 AI",
  "L03 DeepSeek 深度上手",
  "L04 提示词原理与万能模板",
  "L05 WorkBuddy 初见",
  "L06 长开发节奏",
  "L07 循环开发理论",
  "L08 综合实战",
  "L09 结业与升级路径",
].map((directory) => child(t1part, directory));

/** 课程体系侧边栏（/course/） */
const courseSidebar: DefaultTheme.SidebarItem[] = [
  { text: "四档课程总览", link: "/course/" },
  { text: "T1 基础版", link: "/course/t1" },
  { text: "T2 进阶版", link: "/course/t2" },
  { text: "T3 私享家版", link: "/course/t3" },
  { text: "T4 擒龙尊享版", link: "/course/t4" },
];

/** T2 进阶版课程配套章节（本站自建，2026-10-16 新增） */
const t2part = "T2 进阶版：系统与可控输出";

/** T3 私享家版课程配套章节（本站自建，2026-10-16 新增） */
const t3part = "T3 私享家版：从会用到能自己造";
const t3heban = `${t3part}/合班段`;
const t3a = `${t3part}/A轨-应用精通`;
const t3b = `${t3part}/B轨-开发深度`;

const t2Lessons = [
  "L01 提示工程三大杠杆",
  "L02 Few-shot 少样本",
  "L03 CoT 思维链",
  "L04 角色扮演进阶",
  "L05 提示词调试",
  "L06 初识与安装",
  "L07 主界面、任务与工作区",
  "L08 第一个任务",
  "L09 加载一个有用 Skill",
  "L10 专家与专家团",
  "L11 连接器与 IM 助理",
  "L12 生态全景巡礼",
  "L13 接入外部 API 与自动化任务",
  "L14 办公三件套与生活助手",
  "L15 财务发票自动识别",
  "L16 海报自动设计",
  "L17 简历自动筛选·综合结业",
].map((directory) => child(t2part, directory));

const t3HeBanLessons = [
  "L01 长开发节奏进阶",
  "L02 循环开发理论深化",
  "L03 Agent 架构解剖",
  "L04 上下文工程",
  "L05 任务工程",
  "L06 可靠性工程",
  "L07 成本与效率",
  "L08 评测驱动开发",
  "L09 项目立项",
].map((directory) => child(t3heban, directory));

const t3aLessons = [
  "L10A 资讯整合",
  "L11A 收藏管理与会议工作闭环",
  "L12A 投资分析日常化",
  "L13A 一句话召唤 AI 视频团队",
  "L14A GEO 专家与岗位路线图",
  "L15A 行业路线图与项目答辩结业",
].map((directory) => child(t3a, directory));

const t3bLessons = [
  "L10B 打造 Skill",
  "L11B 其他用法补充",
  "L12B 多 Agent 系统设计",
  "L13B 自动化工作流的可靠性",
  "L14B 多 Agent 编排与 MCP 定向化改造",
  "L15B 集成与部署项目答辩结业",
].map((directory) => child(t3b, directory));

export const bluebookSidebar: DefaultTheme.Sidebar = {
  "/bluebook/": [
    {
      text: "课程体系",
      collapsed: false,
      items: courseSidebar,
    },
    {
      text: "课程章节 · T1 基础版",
      collapsed: false,
      items: [
        item(t1part, "T1 篇导读 · 九节课程配套"),
        ...t1Lessons,
      ],
    },
    {
      text: "课程章节 · T2 进阶版",
      collapsed: false,
      items: [
        item(t2part, "T2 篇导读 · 十七节课程配套"),
        ...t2Lessons,
      ],
    },
    {
      text: "课程章节 · T3 私享家版",
      collapsed: true,
      items: [
        item(t3part, "T3 篇导读 · 二十一节课程配套"),
        {
          text: "合班段 · 工程底座",
          collapsed: false,
          items: t3HeBanLessons,
        },
        {
          text: "A 轨 · 应用精通",
          collapsed: false,
          items: t3aLessons,
        },
        {
          text: "B 轨 · 开发深度",
          collapsed: false,
          items: t3bLessons,
        },
      ],
    },
    {
      text: "读本正文 · 第一篇 使用手册",
      collapsed: false,
      items: [
        item(part1, "本篇导读"),
        child(part1, "第 1 章 初识 WorkBuddy"),
        child(part1, "第 2 章 WorkBuddy的下载、安装、登录与更新"),
        child(part1, "第 3 章 WorkBuddy 的主界面、任务与工作区"),
        child(part1, "第 4 章 快速完成第一个 WorkBuddy 任务"),
        child(part1, "第 5 章 WorkBuddy加载一个真正用得上的 Skill"),
        child(part1, "第 6 章 WorkBuddy的专家和专家团"),
        child(part1, "第 7 章 WorkBuddy 使用连接器"),
        child(part1, "第 8 章 飞书办公实战：从接入到交付"),
        child(part1, "第 8 章 WorkBuddy 接入小程序与 IM 助理"),
        child(part1, "第 9 章 如何接入外部 API"),
        child(part1, "第 10 章 WorkBuddy 自动化任务"),
        child(part1, "课外阅读：一章看懂 AI 工作系统"),
      ],
    },
    {
      text: "读本正文 · 第二篇 案例篇",
      collapsed: false,
      items: [
        item(part2, "本篇导读"),
        child(part2, "第 11 章 办公三件套：Word、Excel、PPT"),
        child(part2, "第 12 章 从整理桌面文件这些小事做起"),
        child(part2, "第 13 章 远程控制你的电脑，不用发愁不在电脑前"),
        child(part2, "第 14 章 生活助手的价值，是减少琐碎"),
        child(part2, "第 15 章 资讯整合：把信息流变成每日通知"),
        child(part2, "第 16 章 收藏不是知识管理，能再次用起来才是"),
        child(part2, "第 17 章 会议结束不是终点，工作才刚刚开始"),
        child(part2, "第 18 章 把投资分析变成你的日常"),
        child(part2, "第 19 章 一句话召唤 AI 视频团队"),
        child(part2, "第 20 章 自媒体不只是靠努力，而是一条增长闭环"),
        child(part2, "第 21 章 WorkBuddy也能做GEO专家"),
      ],
    },
    {
      text: "读本正文 · 第三篇 进阶篇",
      collapsed: false,
      items: [
        item(part3, "本篇导读"),
        child(part3, "第 22 章 打造skill：将书和视频蒸馏为可执行 Skill"),
        child(part3, "第 23 章 其他用法补充：WorkBuddy 实操案例集"),
        child(part3, "第 24 章 如何进行多 Agent 系统设计"),
        child(part3, "第 25 章 自动化工作流的可靠性"),
      ],
    },
    {
      text: "读本正文 · 第四篇 岗位与行业",
      collapsed: false,
      items: [
        item(part4, "本篇导读"),
        child(part4, "第 26 章 岗位路线图：不同岗位如何把 WorkBuddy 用深"),
        child(part4, "第 27 章 行业路线图：从通用能力到行业工作流"),
      ],
    },
    {
      text: "附录",
      collapsed: false,
      items: [
        item(appendix, "附录导读"),
        child(appendix, "附录 A 常用指令模板"),
        child(appendix, "附录 B 场景速查表"),
      ],
    },
  ],
};

const casesDirectory = fileURLToPath(
  new URL("../cases/submissions/", import.meta.url),
);

const caseItems = readdirSync(casesDirectory, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => {
    const markdown = readFileSync(
      new URL(`../cases/submissions/${entry.name}/index.md`, import.meta.url),
      "utf8",
    );
    const frontmatter = markdown.match(/^---\s*\n([\s\S]*?)\n---/)?.[1] || "";
    const readField = (field: string): string =>
      frontmatter
        .match(new RegExp(`^${field}:\\s*(.+)$`, "m"))?.[1]
        ?.trim()
        .replace(/^['"]|['"]$/g, "") || "";

    return {
      date: readField("date"),
      item: {
        text: readField("title") || entry.name,
        link: encodeURI(`/cases/submissions/${entry.name}/`),
      } satisfies DefaultTheme.SidebarItem,
    };
  })
  .sort((left, right) => left.date.localeCompare(right.date))
  .map(({ item: caseItem }) => caseItem);

const casesSidebar: DefaultTheme.SidebarItem[] = [
  { text: "案例集首页", link: "/cases/" },
  { text: "如何提交 Case", link: "/community/case-contributing" },
  {
    text: "社区 Case",
    collapsed: false,
    items: caseItems,
  },
];

export const siteSidebar: DefaultTheme.Sidebar = {
  ...bluebookSidebar,
  "/course/": courseSidebar,
  "/cases/": casesSidebar,
  "/community/case-contributing": casesSidebar,
};
