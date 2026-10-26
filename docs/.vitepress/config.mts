import { defineConfig } from "vitepress";

import { siteSidebar } from "./sidebar";
import { configureMermaidMarkdown } from "./mermaid-markdown";
import { createPageDescription, createSeoHead } from "./seo";

// 站点唯一域名来源：canonical / og:url / sitemap / robots.txt 全部由它派生。
// 换域名只改这里（或部署时设置 VITEPRESS_SITE_URL 环境变量）。
const siteUrl = process.env.VITEPRESS_SITE_URL || "https://najia-ai-course.pages.dev";

/** 构建时按 siteUrl 生成 robots.txt，避免域名在多处硬编码走偏。 */
function robotsFromSiteUrl(origin: string) {
  return {
    name: "gen-robots-txt",
    apply: "build" as const,
    generateBundle(this: any) {
      this.emitFile({
        type: "asset" as const,
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig({
    lang: "zh-CN",
    title: "WorkBuddy 全链路教学",
    titleTemplate: ":title · WorkBuddy 全链路教学",
    description: "纳嘉科技 · 智研工坊：WorkBuddy 全链路教学，从安装上手到 AI 工作系统。",
    cleanUrls: true,
    // lastUpdated 需要调用 git log；本机未安装 git 时会导致构建中断（spawn git ENOENT）。
    // 安装 git 后可改回 true，页面底部即恢复"最后更新"时间戳。
    lastUpdated: false,
    srcExclude: ["**/source.md", "plans/**", "community/**", "cases/**", "help/**"],
    sitemap: {
      hostname: siteUrl,
    },
    transformPageData: (pageData, { siteConfig }) => {
      if (pageData.relativePath.startsWith("cases/")) {
        pageData.frontmatter.aside = false;
        pageData.frontmatter.outline = false;
      }

      return {
        description: createPageDescription(siteConfig.srcDir, pageData),
      };
    },
    transformHead: (context) => createSeoHead(siteUrl, context),
    head: [
      ["link", { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
      ["meta", { name: "theme-color", content: "#d8f238" }],
      ["meta", { name: "author", content: "纳嘉科技 · 智研工坊" }],
      [
        "meta",
        {
          name: "baidu-site-verification",
          content: "codeva-RF1ZqL4g90",
        },
      ],
      [
        "meta",
        {
          name: "keywords",
          content:
            "WorkBuddy,WorkBuddy 教程,AI Agent,AI 工作系统,Skills,MCP,自动化,多智能体,职场 AI",
        },
      ],
    ],
    markdown: {
      config: configureMermaidMarkdown,
      image: {
        lazyLoading: true,
      },
      theme: {
        light: "github-light",
        dark: "github-dark",
      },
    },
    themeConfig: {
      siteTitle: "智研工坊",
      nav: [
        { text: "首页", link: "/" },
        { text: "课程体系", link: "/course/" },
        { text: "开始阅读", link: "/bluebook/" },
        { text: "阅读指南", link: "/reading-guide" },
      ],
      sidebar: siteSidebar,
      search: {
        provider: "local",
      },
      outline: {
        level: [2, 3],
        label: "本页目录",
      },
      docFooter: {
        prev: "上一篇",
        next: "下一篇",
      },
      lastUpdated: {
        text: "最后更新",
        formatOptions: {
          dateStyle: "medium",
          timeStyle: "short",
        },
      },
      footer: {
        message:
          '以真实任务为主线的 WorkBuddy 社区实战读本 · Pixel icons by <a href="https://pixeliconlibrary.com/" target="_blank" rel="noreferrer">HackerNoon</a>',
        copyright: "Copyright © 2026 纳嘉科技 · 智研工坊",
      },
    },
    vite: {
      plugins: [robotsFromSiteUrl(siteUrl)],
    },
  });
