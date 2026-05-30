import { AppShell } from "@/components/layout/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Lightbulb,
  PenTool,
  RefreshCw,
  Sparkles,
  ClipboardCopy,
  ArrowRight,
} from "lucide-react"

const steps = [
  {
    icon: Lightbulb,
    title: "灵感收集",
    description: "从各个平台收集创作灵感，记录下打动你的画面和故事",
    tips: [
      "浏览即梦热门作品，分析其提示词结构",
      "从电影、动画、摄影作品中寻找视觉参考",
      "记录关键词：场景、氛围、风格、色调",
      "收藏优秀案例的分镜结构",
    ],
    action: { label: "查看案例模板", href: "/templates" },
  },
  {
    icon: PenTool,
    title: "撰写脚本",
    description: "将灵感转化为结构化的脚本，可以选择分镜脚本或故事大纲",
    tips: [
      "分镜脚本：适合已有明确画面构想的创作",
      "故事大纲：适合先梳理故事线再细化的创作",
      "每个镜头聚焦一个核心画面",
      "明确标注镜头运动和氛围",
    ],
    action: { label: "新建脚本", href: "/scripts/new?type=STORYBOARD" },
  },
  {
    icon: RefreshCw,
    title: "格式化梳理",
    description: "将零散的文字整理为统一的结构化格式，或使用智能转换功能",
    tips: [
      "使用智能转换：粘贴原始文本自动解析",
      "检查每个镜头的关键字段是否完整",
      "补充风格关键词和氛围描述",
      "调整镜头顺序和时长节奏",
    ],
    action: { label: "智能转换", href: "/convert" },
  },
  {
    icon: Sparkles,
    title: "生成提示词",
    description: "一键将结构化脚本转换为即梦可用的提示词格式",
    tips: [
      "系统会自动组合画面描述、运镜、风格等字段",
      "生成的提示词遵循即梦的最佳实践格式",
      "可以逐镜头生成，也可以批量生成",
      "生成后可以微调优化",
    ],
    action: { label: "管理脚本", href: "/scripts" },
  },
  {
    icon: ClipboardCopy,
    title: "复制到即梦",
    description: "一键复制生成的提示词，直接粘贴到即梦使用",
    tips: [
      "支持单镜头复制和全部复制",
      "粘贴到即梦的提示词输入框",
      "根据即梦生成效果微调提示词",
      "保存成功的提示词作为未来参考",
    ],
    action: null,
  },
]

export default function WorkflowPage() {
  return (
    <AppShell>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold">工作流程</h1>
          <p className="text-muted-foreground mt-1">
            从灵感到即梦提示词的完整工作流程指引
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((step, i) => (
            <Card key={step.title}>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold">
                    {i + 1}
                  </div>
                  <step.icon className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">{step.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pl-14 space-y-3">
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
                <ul className="space-y-1">
                  {step.tips.map((tip) => (
                    <li key={tip} className="text-sm flex items-start gap-2">
                      <span className="text-muted-foreground mt-1">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
                {step.action && (
                  <Link href={step.action.href}>
                    <Button variant="outline" size="sm" className="mt-2">
                      {step.action.label}
                      <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">💡 即梦提示词最佳实践</h3>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• 画面描述要具体，避免抽象概念</li>
              <li>• 明确指定镜头运动方式（推/拉/摇/移/跟）</li>
              <li>• 风格关键词放在最后，用逗号分隔</li>
              <li>• 每个提示词控制在50-100字为佳</li>
              <li>• 氛围词帮助AI理解整体色调和情绪</li>
              <li>• 角色描述包含外貌特征和当前动作</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
