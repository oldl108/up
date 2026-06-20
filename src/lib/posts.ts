import { getCollection, type CollectionEntry } from "astro:content"

export type Post = CollectionEntry<"blog">

// 读取所有已发布文章（自动排除草稿），按日期从新到旧排序
export async function getSortedPosts(): Promise<Post[]> {
  const posts = await getCollection("blog", ({ data }) => data.draft !== true)
  return posts.sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  )
}
