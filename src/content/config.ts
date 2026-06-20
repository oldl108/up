import { defineCollection, z } from "astro:content"

// 博客文章集合 —— 每篇文章是 src/content/blog/ 下的一个 .md 文件
const blog = defineCollection({
  type: "content",
  schema: z.object({
    // 标题（中文 + 英文）
    title: z.string(),
    titleEn: z.string().optional(),
    // 发布日期，写成 "2026-05-14" 即可
    date: z.coerce.date(),
    // 摘要（中文 + 英文），显示在列表与文章头部
    summary: z.string(),
    summaryEn: z.string().optional(),
    // 设为 true 时，这篇文章不会被发布（草稿）
    draft: z.boolean().default(false),
  }),
})

export const collections = { blog }
