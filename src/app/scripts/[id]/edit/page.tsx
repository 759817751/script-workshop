"use client"

import { useEffect, useState, useCallback } from "react"
import { useParams } from "next/navigation"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Plus, Trash2, Sparkles, Check, Save } from "lucide-react"
import type { Script, Shot, StoryboardContent, OutlineContent } from "@/types/script"

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleCopy}>
      {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
    </Button>
  )
}

function ShotEditor({
  shot,
  onChange,
  onDelete,
}: {
  shot: Shot
  onChange: (shot: Shot) => void
  onDelete: () => void
}) {
  return (
    <Card className="relative">
      <CardHeader className="pb-2 pt-3 px-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">镜头 {shot.index}</CardTitle>
          <div className="flex items-center gap-2">
            <Input
              placeholder="时长"
              value={shot.duration}
              onChange={(e) => onChange({ ...shot, duration: e.target.value })}
              className="w-20 h-7 text-xs"
            />
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onDelete}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-3 space-y-2">
        <Textarea
          placeholder="画面描述：描述这个镜头的视觉内容..."
          value={shot.sceneDescription}
          onChange={(e) => onChange({ ...shot, sceneDescription: e.target.value })}
          className="min-h-[60px] text-sm"
        />
        <div className="grid grid-cols-2 gap-2">
          <Input
            placeholder="镜头运动（推/拉/摇/移...）"
            value={shot.cameraMovement}
            onChange={(e) => onChange({ ...shot, cameraMovement: e.target.value })}
            className="text-sm"
          />
          <Input
            placeholder="氛围（温暖/紧张/忧郁...）"
            value={shot.mood}
            onChange={(e) => onChange({ ...shot, mood: e.target.value })}
            className="text-sm"
          />
        </div>
        <Input
          placeholder="角色描述"
          value={shot.characterDescription}
          onChange={(e) => onChange({ ...shot, characterDescription: e.target.value })}
          className="text-sm"
        />
        <Input
          placeholder="风格关键词（逗号分隔）"
          value={shot.styleKeywords.join("，")}
          onChange={(e) =>
            onChange({
              ...shot,
              styleKeywords: e.target.value.split(/[，,]/).filter(Boolean),
            })
          }
          className="text-sm"
        />
      </CardContent>
    </Card>
  )
}

function OutlineEditor({
  content,
  onChange,
}: {
  content: OutlineContent
  onChange: (content: OutlineContent) => void
}) {
  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium mb-1 block">故事概述</label>
        <Textarea
          placeholder="整体故事概述..."
          value={content.synopsis}
          onChange={(e) => onChange({ ...content, synopsis: e.target.value })}
          className="min-h-[80px]"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium">角色设定</label>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              onChange({
                ...content,
                characters: [...content.characters, { name: "", description: "" }],
              })
            }
          >
            <Plus className="h-3 w-3 mr-1" />
            添加角色
          </Button>
        </div>
        {content.characters.map((char, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <Input
              placeholder="角色名"
              value={char.name}
              onChange={(e) => {
                const chars = [...content.characters]
                chars[i] = { ...chars[i], name: e.target.value }
                onChange({ ...content, characters: chars })
              }}
              className="w-28"
            />
            <Input
              placeholder="角色描述"
              value={char.description}
              onChange={(e) => {
                const chars = [...content.characters]
                chars[i] = { ...chars[i], description: e.target.value }
                onChange({ ...content, characters: chars })
              }}
              className="flex-1"
            />
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={() => {
                const chars = content.characters.filter((_, idx) => idx !== i)
                onChange({ ...content, characters: chars })
              }}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium">场景列表</label>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              onChange({
                ...content,
                scenes: [
                  ...content.scenes,
                  {
                    title: `场景 ${content.scenes.length + 1}`,
                    description: "",
                    mood: "",
                    keyActions: [],
                  },
                ],
              })
            }
          >
            <Plus className="h-3 w-3 mr-1" />
            添加场景
          </Button>
        </div>
        {content.scenes.map((scene, i) => (
          <Card key={i} className="mb-3">
            <CardContent className="p-3 space-y-2">
              <div className="flex gap-2">
                <Input
                  placeholder="场景标题"
                  value={scene.title}
                  onChange={(e) => {
                    const scenes = [...content.scenes]
                    scenes[i] = { ...scenes[i], title: e.target.value }
                    onChange({ ...content, scenes })
                  }}
                  className="flex-1"
                />
                <Input
                  placeholder="氛围"
                  value={scene.mood}
                  onChange={(e) => {
                    const scenes = [...content.scenes]
                    scenes[i] = { ...scenes[i], mood: e.target.value }
                    onChange({ ...content, scenes })
                  }}
                  className="w-32"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    const scenes = content.scenes.filter((_, idx) => idx !== i)
                    onChange({ ...content, scenes })
                  }}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
              <Textarea
                placeholder="场景描述..."
                value={scene.description}
                onChange={(e) => {
                  const scenes = [...content.scenes]
                  scenes[i] = { ...scenes[i], description: e.target.value }
                  onChange({ ...content, scenes })
                }}
                className="min-h-[60px] text-sm"
              />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium mb-1 block">全局风格</label>
          <Input
            placeholder="风格关键词（逗号分隔）"
            value={content.globalStyle.join("，")}
            onChange={(e) =>
              onChange({
                ...content,
                globalStyle: e.target.value.split(/[，,]/).filter(Boolean),
              })
            }
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">整体氛围</label>
          <Input
            placeholder="整体氛围基调"
            value={content.globalMood}
            onChange={(e) => onChange({ ...content, globalMood: e.target.value })}
          />
        </div>
      </div>
    </div>
  )
}

export default function EditScriptPage() {
  const params = useParams()
  const id = params.id as string
  const [script, setScript] = useState<Script | null>(null)
  const [prompts, setPrompts] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  useEffect(() => {
    fetch(`/api/scripts/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.id) setScript(data)
      })
  }, [id])

  const saveScript = useCallback(
    async (updated: Script) => {
      setSaving(true)
      await fetch(`/api/scripts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: updated.title,
          content: updated.content,
          tags: updated.tags,
        }),
      })
      setLastSaved(new Date())
      setSaving(false)
    },
    [id]
  )

  async function generatePrompts() {
    setGenerating(true)
    const res = await fetch(`/api/scripts/${id}/generate`, { method: "POST" })
    const data = await res.json()
    setPrompts(data.prompts || [])
    setGenerating(false)
  }

  function updateContent(content: StoryboardContent | OutlineContent) {
    if (!script) return
    const updated = { ...script, content }
    setScript(updated)
  }

  if (!script) {
    return (
      <AppShell>
        <div className="text-center py-12 text-muted-foreground">加载中...</div>
      </AppShell>
    )
  }

  const isStoryboard = script.type === "STORYBOARD"
  const storyboardContent = script.content as StoryboardContent
  const outlineContent = script.content as OutlineContent

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Input
              value={script.title}
              onChange={(e) => setScript({ ...script, title: e.target.value })}
              className="text-lg font-bold border-none shadow-none px-0 focus-visible:ring-0"
            />
            <Badge variant="secondary">
              {isStoryboard ? "分镜脚本" : "故事大纲"}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            {lastSaved && (
              <span className="text-xs text-muted-foreground">
                已保存 {lastSaved.toLocaleTimeString("zh-CN")}
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => saveScript(script)}
              disabled={saving}
            >
              <Save className="h-4 w-4 mr-1" />
              {saving ? "保存中..." : "保存"}
            </Button>
            <Button size="sm" onClick={generatePrompts} disabled={generating}>
              <Sparkles className="h-4 w-4 mr-1" />
              {generating ? "生成中..." : "生成提示词"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-3">
            {isStoryboard ? (
              <>
                {storyboardContent.shots.map((shot, i) => (
                  <ShotEditor
                    key={i}
                    shot={shot}
                    onChange={(updated) => {
                      const shots = [...storyboardContent.shots]
                      shots[i] = updated
                      updateContent({ shots })
                    }}
                    onDelete={() => {
                      const shots = storyboardContent.shots
                        .filter((_, idx) => idx !== i)
                        .map((s, idx) => ({ ...s, index: idx + 1 }))
                      updateContent({ shots })
                    }}
                  />
                ))}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    const shots = [
                      ...storyboardContent.shots,
                      {
                        index: storyboardContent.shots.length + 1,
                        duration: "",
                        sceneDescription: "",
                        cameraMovement: "",
                        characterDescription: "",
                        dialogue: "",
                        mood: "",
                        styleKeywords: [],
                        notes: "",
                      },
                    ]
                    updateContent({ shots })
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  添加镜头
                </Button>
              </>
            ) : (
              <OutlineEditor
                content={outlineContent}
                onChange={(content) => updateContent(content)}
              />
            )}
          </div>

          <div className="space-y-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">即梦提示词</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {prompts.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    点击「生成提示词」按钮，将脚本转换为即梦可用的提示词
                  </p>
                ) : (
                  prompts.map((prompt, i) => (
                    <div
                      key={i}
                      className="p-2 rounded bg-muted text-sm flex items-start gap-2"
                    >
                      <span className="flex-1 break-all">{prompt}</span>
                      <CopyButton text={prompt} />
                    </div>
                  ))
                )}
                {prompts.length > 1 && (
                  <div className="pt-2 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() =>
                        navigator.clipboard.writeText(prompts.join("\n\n"))
                      }
                    >
                      <Copy className="h-3 w-3 mr-1" />
                      复制全部
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
