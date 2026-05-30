"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, FileText, Film, Trash2 } from "lucide-react"
import type { Script } from "@/types/script"

export default function ScriptsPage() {
  const [scripts, setScripts] = useState<Script[]>([])
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchScripts()
  }, [search, typeFilter])

  async function fetchScripts() {
    setLoading(true)
    const params = new URLSearchParams()
    if (search) params.set("search", search)
    if (typeFilter) params.set("type", typeFilter)
    const res = await fetch(`/api/scripts?${params}`)
    const data = await res.json()
    setScripts(data.scripts || [])
    setLoading(false)
  }

  async function deleteScript(id: string) {
    if (!confirm("确定要删除这个脚本吗？")) return
    await fetch(`/api/scripts/${id}`, { method: "DELETE" })
    setScripts((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">脚本管理</h1>
          <div className="flex gap-2">
            <Link href="/scripts/new?type=STORYBOARD">
              <Button size="sm">
                <Plus className="h-4 w-4 mr-1" />
                分镜脚本
              </Button>
            </Link>
            <Link href="/scripts/new?type=OUTLINE">
              <Button size="sm" variant="outline">
                <Plus className="h-4 w-4 mr-1" />
                故事大纲
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="搜索脚本..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex gap-1">
            <Button
              variant={typeFilter === "" ? "default" : "outline"}
              size="sm"
              onClick={() => setTypeFilter("")}
            >
              全部
            </Button>
            <Button
              variant={typeFilter === "STORYBOARD" ? "default" : "outline"}
              size="sm"
              onClick={() => setTypeFilter("STORYBOARD")}
            >
              分镜
            </Button>
            <Button
              variant={typeFilter === "OUTLINE" ? "default" : "outline"}
              size="sm"
              onClick={() => setTypeFilter("OUTLINE")}
            >
              大纲
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-muted-foreground">加载中...</div>
        ) : scripts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">还没有脚本</p>
            <Link href="/scripts/new?type=STORYBOARD">
              <Button className="mt-4">创建第一个脚本</Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-3">
            {scripts.map((script) => (
              <Link key={script.id} href={`/scripts/${script.id}/edit`}>
                <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                  <CardHeader className="py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {script.type === "STORYBOARD" ? (
                          <Film className="h-5 w-5 text-blue-500" />
                        ) : (
                          <FileText className="h-5 w-5 text-green-500" />
                        )}
                        <div>
                          <CardTitle className="text-base">{script.title}</CardTitle>
                          <CardDescription>
                            {script.type === "STORYBOARD" ? "分镜脚本" : "故事大纲"}
                            {" · "}
                            {new Date(script.updatedAt).toLocaleDateString("zh-CN")}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {script.tags?.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={(e) => {
                            e.preventDefault()
                            deleteScript(script.id)
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  )
}
