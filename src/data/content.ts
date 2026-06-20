export interface Project {
  name: string
  desc: string
  descEn: string
  status: "live" | "soon"
  href: string
  cta: string
  ctaEn: string
}

// 占位项目 —— 之后替换为你的真实 App 项目
export const projects: Project[] = [
  {
    name: "项目 A",
    desc: "一个帮助你管理日常任务、保持专注的轻量工具。",
    descEn: "A lightweight tool to manage daily tasks and stay focused.",
    status: "live",
    href: "#",
    cta: "访问网站",
    ctaEn: "Visit site",
  },
  {
    name: "项目 B",
    desc: "面向创作者的内容灵感发现工具，正在内测中。",
    descEn: "A content inspiration tool for creators, currently in beta.",
    status: "soon",
    href: "#",
    cta: "查看 Demo",
    ctaEn: "View demo",
  },
]

export function formatDate(date: string | Date, lang: "zh" | "en" = "zh"): string {
  const d = date instanceof Date ? date : new Date(date)
  if (lang === "en") {
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
  }
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}
