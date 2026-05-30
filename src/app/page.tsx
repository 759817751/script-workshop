import { AppShell } from "@/components/layout/app-shell"
import Link from "next/link"
import { FileText, RefreshCw, LayoutTemplate, Plus } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const quickActions = [
  {
    href: "/scripts/new?type=STORYBOARD",
    title: "新建分镜脚本",
    description: "逐镜头编写画面、运镜、角色",
    icon: Plus,
  },
  {
    href: "/scripts/new?type=OUTLINE",
    title: "新建故事大纲",
    description: "梳理角色、场景、情节线",
    icon: FileText,
  },
  {
    href: "/convert",
    title: "智能转换",
    description: "粘贴原始文本，自动解析为结构化格式",
    icon: RefreshCw,
  },
  {
    href: "/templates",
    title: "案例模板",
    description: "参考成功案例，快速开始创作",
    icon: LayoutTemplate,
  },
]

export default function HomePage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold">欢迎使用剧本工坊</h1>
          <p className="text-muted-foreground mt-1">
            从灵感到即梦提示词，一站式脚本梳理工具
          </p>
        </div>

        <section>
          <h2 className="text-lg font-semibold mb-4">快速开始</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickActions.map((action) => (
              <Link key={action.href} href={action.href}>
                <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-md bg-primary/10">
                        <action.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-base">
                          {action.title}
                        </CardTitle>
                        <CardDescription>{action.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-4">工作流程</h2>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-0 sm:items-center">
            {["灵感收集", "撰写脚本", "格式化梳理", "生成提示词", "复制到即梦"].map(
              (step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-muted text-sm">
                    <span className="font-mono text-xs text-muted-foreground">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                  {i < 4 && (
                    <span className="hidden sm:inline text-muted-foreground mx-1">
                      →
                    </span>
                  )}
                </div>
              )
            )}
          </div>
        </section>
      </div>
    </AppShell>
  )
}
