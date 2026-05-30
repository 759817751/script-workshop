"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { useState, Suspense } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Film, FileText } from "lucide-react"

function NewScriptForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const typeParam = searchParams.get("type")
  const [title, setTitle] = useState("")
  const [type, setType] = useState<"STORYBOARD" | "OUTLINE">(
    typeParam === "OUTLINE" ? "OUTLINE" : "STORYBOARD"
  )
  const [loading, setLoading] = useState(false)

  async function handleCreate() {
    if (!title.trim()) return
    setLoading(true)

    const content =
      type === "STORYBOARD"
        ? {
            shots: [
              {
                index: 1,
                duration: "",
                sceneDescription: "",
                cameraMovement: "",
                characterDescription: "",
                dialogue: "",
                mood: "",
                styleKeywords: [],
                notes: "",
              },
            ],
          }
        : {
            synopsis: "",
            characters: [],
            scenes: [{ title: "场景 1", description: "", mood: "", keyActions: [] }],
            globalStyle: [],
            globalMood: "",
          }

    const res = await fetch("/api/scripts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, type, content }),
    })

    if (res.ok) {
      const script = await res.json()
      router.push(`/scripts/${script.id}/edit`)
    }
    setLoading(false)
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold">新建脚本</h1>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">脚本标题</label>
          <Input
            placeholder="输入脚本标题..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          />
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">脚本类型</label>
          <div className="grid grid-cols-2 gap-3">
            <Card
              className={`cursor-pointer transition-colors ${
                type === "STORYBOARD" ? "border-primary bg-primary/5" : ""
              }`}
              onClick={() => setType("STORYBOARD")}
            >
              <CardHeader className="p-4">
                <div className="flex items-center gap-2">
                  <Film className="h-5 w-5 text-blue-500" />
                  <CardTitle className="text-sm">分镜脚本</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-0">
                <p className="text-xs text-muted-foreground">
                  逐镜头编写，包含画面、运镜、角色、时长
                </p>
              </CardContent>
            </Card>
            <Card
              className={`cursor-pointer transition-colors ${
                type === "OUTLINE" ? "border-primary bg-primary/5" : ""
              }`}
              onClick={() => setType("OUTLINE")}
            >
              <CardHeader className="p-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-green-500" />
                  <CardTitle className="text-sm">故事大纲</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-0">
                <p className="text-xs text-muted-foreground">
                  梳理故事线、角色设定、场景描述
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <Button
          className="w-full"
          onClick={handleCreate}
          disabled={!title.trim() || loading}
        >
          {loading ? "创建中..." : "创建脚本"}
        </Button>
      </div>
    </div>
  )
}

export default function NewScriptPage() {
  return (
    <AppShell>
      <Suspense fallback={<div className="text-center py-12">加载中...</div>}>
        <NewScriptForm />
      </Suspense>
    </AppShell>
  )
}
