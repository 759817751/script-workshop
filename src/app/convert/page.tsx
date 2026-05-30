"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RefreshCw, Save, Copy, Check } from "lucide-react"
import type { StoryboardContent, OutlineContent } from "@/types/script"
import { generateAllPrompts } from "@/lib/prompt-generator"

export default function ConvertPage() {
  const router = useRouter()
  const [rawText, setRawText] = useState("")
  const [type, setType] = useState<"STORYBOARD" | "OUTLINE">("STORYBOARD")
  const [result, setResult] = useState<StoryboardContent | OutlineContent | null>(null)
  const [prompts, setPrompts] = useState<string[]>([])
  const [converting, setConverting] = useState(false)
  const [copied, setCopied] = useState(false)

  async function handleConvert() {
    if (!rawText.trim()) return
    setConverting(true)
    const res = await fetch("/api/convert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: rawText, type }),
    })
    const data = await res.json()
    setResult(data.content)
    const generated = generateAllPrompts(type, data.content)
    setPrompts(generated)
    setConverting(false)
  }

  async function handleSave() {
    if (!result) return
    const res = await fetch("/api/scripts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: `转换脚本 ${new Date().toLocaleDateString("zh-CN")}`,
        type,
        content: result,
        tags: ["转换"],
      }),
    })
    if (res.ok) {
      const script = await res.json()
      router.push(`/scripts/${script.id}/edit`)
    }
  }

  function copyAll() {
    navigator.clipboard.writeText(prompts.join("\n\n"))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold">智能转换</h1>
          <p className="text-muted-foreground mt-1">
            粘贴从其他网站收集的脚本文本，自动解析为结构化格式并生成即梦提示词
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Button
                variant={type === "STORYBOARD" ? "default" : "outline"}
                size="sm"
                onClick={() => setType("STORYBOARD")}
              >
                转为分镜脚本
              </Button>
              <Button
                variant={type === "OUTLINE" ? "default" : "outline"}
                size="sm"
                onClick={() => setType("OUTLINE")}
              >
                转为故事大纲
              </Button>
            </div>
            <Textarea
              placeholder={`粘贴你的脚本文本...\n\n示例：\n第一镜：城市夜景，霓虹灯闪烁，镜头缓慢推进。一个女孩站在天台上，长发随风飘动，表情忧郁。赛博朋克风格。\n\n第二镜：女孩转身走向楼梯间，镜头跟随，暖色调灯光从门缝透出。`}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              className="min-h-[300px] font-mono text-sm"
            />
            <Button
              className="w-full"
              onClick={handleConvert}
              disabled={!rawText.trim() || converting}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${converting ? "animate-spin" : ""}`} />
              {converting ? "转换中..." : "开始转换"}
            </Button>
          </div>

          <div className="space-y-3">
            {result && (
              <>
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm">转换结果</CardTitle>
                      <Badge variant="secondary">
                        {type === "STORYBOARD" ? "分镜脚本" : "故事大纲"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <pre className="text-xs bg-muted p-3 rounded overflow-auto max-h-[150px]">
                      {JSON.stringify(result, null, 2)}
                    </pre>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">即梦提示词</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {prompts.map((prompt, i) => (
                      <div key={i} className="p-2 rounded bg-muted text-sm">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">
                            {type === "STORYBOARD" ? `镜头 ${i + 1}` : `场景 ${i + 1}`}
                          </span>
                        </div>
                        <p className="break-all">{prompt}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={copyAll}>
                    {copied ? (
                      <Check className="h-4 w-4 mr-1 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4 mr-1" />
                    )}
                    {copied ? "已复制" : "复制全部提示词"}
                  </Button>
                  <Button className="flex-1" onClick={handleSave}>
                    <Save className="h-4 w-4 mr-1" />
                    保存为脚本
                  </Button>
                </div>
              </>
            )}

            {!result && (
              <div className="flex items-center justify-center h-[300px] border rounded-md border-dashed">
                <p className="text-muted-foreground text-sm">
                  转换结果将显示在这里
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
