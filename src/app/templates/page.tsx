"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Copy, Check, Film, FileText } from "lucide-react"
import type { StoryboardContent, OutlineContent } from "@/types/script"

// 内置案例模板数据
const TEMPLATES = [
  {
    id: "1",
    title: "赛博朋克城市短片",
    description: "霓虹灯下的都市故事，适合科幻风格短视频",
    type: "STORYBOARD" as const,
    category: "短剧",
    tags: ["赛博朋克", "城市", "夜景"],
    content: {
      shots: [
        { index: 1, duration: "3s", sceneDescription: "城市夜景全景，高楼林立，霓虹灯闪烁", cameraMovement: "缓慢推进", characterDescription: "", dialogue: "", mood: "神秘", styleKeywords: ["赛博朋克", "霓虹", "暗色调"], notes: "" },
        { index: 2, duration: "4s", sceneDescription: "雨中的街道，积水反射霓虹灯光", cameraMovement: "平移", characterDescription: "一个穿着黑色风衣的人影走过", dialogue: "", mood: "孤独", styleKeywords: ["电影感", "赛博朋克"], notes: "" },
        { index: 3, duration: "3s", sceneDescription: "人物特写，面部被霓虹灯照亮", cameraMovement: "特写", characterDescription: "年轻女性，短发，戴着发光的耳机", dialogue: "", mood: "忧郁", styleKeywords: ["赛博朋克", "特写", "霓虹"], notes: "" },
      ],
    } as StoryboardContent,
    examplePrompts: [
      "城市夜景全景，高楼林立，霓虹灯闪烁，镜头缓慢推进，氛围：神秘，赛博朋克，霓虹，暗色调",
      "雨中的街道，积水反射霓虹灯光，一个穿着黑色风衣的人影走过，镜头平移，氛围：孤独，电影感，赛博朋克",
      "人物特写，面部被霓虹灯照亮，年轻女性，短发，戴着发光的耳机，镜头特写，氛围：忧郁，赛博朋克，特写，霓虹",
    ],
    tips: "赛博朋克风格关键：霓虹灯光、雨天反射、暗色调搭配高饱和色彩。建议每个镜头3-5秒，保持节奏感。",
  },
  {
    id: "2",
    title: "古风仙侠场景",
    description: "水墨山水间的仙侠故事，适合国风视频",
    type: "STORYBOARD" as const,
    category: "短剧",
    tags: ["古风", "仙侠", "水墨"],
    content: {
      shots: [
        { index: 1, duration: "4s", sceneDescription: "云雾缭绕的仙山，瀑布从悬崖倾泻而下", cameraMovement: "航拍", characterDescription: "", dialogue: "", mood: "空灵", styleKeywords: ["水墨", "古风", "仙侠"], notes: "" },
        { index: 2, duration: "3s", sceneDescription: "竹林小径，阳光透过竹叶洒下斑驳光影", cameraMovement: "跟", characterDescription: "白衣剑客背剑而行", dialogue: "", mood: "宁静", styleKeywords: ["古风", "自然光", "电影感"], notes: "" },
        { index: 3, duration: "5s", sceneDescription: "悬崖之巅，剑客御剑飞行", cameraMovement: "环绕", characterDescription: "白衣飘飘，长发飞舞", dialogue: "", mood: "激昂", styleKeywords: ["仙侠", "古风", "3D渲染"], notes: "" },
      ],
    } as StoryboardContent,
    examplePrompts: [
      "云雾缭绕的仙山，瀑布从悬崖倾泻而下，镜头航拍，氛围：空灵，水墨，古风，仙侠",
      "竹林小径，阳光透过竹叶洒下斑驳光影，白衣剑客背剑而行，镜头跟，氛围：宁静，古风，自然光，电影感",
      "悬崖之巅，剑客御剑飞行，白衣飘飘，长发飞舞，镜头环绕，氛围：激昂，仙侠，古风，3D渲染",
    ],
    tips: "古风仙侠关键：留白构图、云雾元素、自然光影。运镜宜缓，营造意境。",
  },
  {
    id: "3",
    title: "产品展示广告",
    description: "简约风格产品展示，适合电商短视频",
    type: "STORYBOARD" as const,
    category: "广告",
    tags: ["产品", "极简", "广告"],
    content: {
      shots: [
        { index: 1, duration: "2s", sceneDescription: "纯白背景，产品从画面外缓缓滑入", cameraMovement: "固定镜头", characterDescription: "", dialogue: "", mood: "简洁", styleKeywords: ["极简", "高级感", "柔光"], notes: "" },
        { index: 2, duration: "3s", sceneDescription: "产品360度旋转展示细节", cameraMovement: "环绕", characterDescription: "", dialogue: "", mood: "精致", styleKeywords: ["极简", "3D渲染", "高饱和"], notes: "" },
        { index: 3, duration: "2s", sceneDescription: "产品放置在生活场景中，自然光照射", cameraMovement: "缓慢推进", characterDescription: "", dialogue: "", mood: "温暖", styleKeywords: ["自然光", "生活感", "温馨"], notes: "" },
      ],
    } as StoryboardContent,
    examplePrompts: [
      "纯白背景，产品从画面外缓缓滑入，固定镜头，氛围：简洁，极简，高级感，柔光",
      "产品360度旋转展示细节，镜头环绕，氛围：精致，极简，3D渲染，高饱和",
      "产品放置在生活场景中，自然光照射，镜头缓慢推进，氛围：温暖，自然光，生活感，温馨",
    ],
    tips: "产品广告关键：背景简洁、光线柔和、突出产品质感。节奏快，每镜2-3秒。",
  },
  {
    id: "4",
    title: "治愈系日常Vlog",
    description: "温暖日常记录，适合生活类视频",
    type: "OUTLINE" as const,
    category: "Vlog",
    tags: ["治愈", "日常", "温暖"],
    content: {
      synopsis: "记录一个人安静的周末早晨，从醒来到享用早餐的温暖日常",
      characters: [{ name: "主角", description: "年轻女性，穿着舒适的家居服，慵懒自然" }],
      scenes: [
        { title: "清晨醒来", description: "阳光透过窗帘洒在床上，主角慵懒地伸展身体", mood: "温暖", keyActions: ["伸懒腰", "拉开窗帘"] },
        { title: "准备早餐", description: "厨房里，手冲咖啡的过程，煎蛋的特写", mood: "宁静", keyActions: ["磨咖啡豆", "煎蛋", "摆盘"] },
        { title: "享用时光", description: "坐在窗边的小桌旁，阳光洒在餐桌上，安静地享用早餐", mood: "治愈", keyActions: ["翻书", "喝咖啡", "望向窗外"] },
      ],
      globalStyle: ["日系", "胶片感", "柔光", "暖色调"],
      globalMood: "温暖治愈",
    } as OutlineContent,
    examplePrompts: [
      "阳光透过窗帘洒在床上，主角慵懒地伸展身体，氛围：温暖，日系，胶片感，柔光，暖色调",
      "厨房里，手冲咖啡的过程，煎蛋的特写，氛围：宁静，日系，胶片感，柔光，暖色调",
      "坐在窗边的小桌旁，阳光洒在餐桌上，安静地享用早餐，氛围：治愈，日系，胶片感，柔光，暖色调",
    ],
    tips: "治愈系关键：自然光、暖色调、慢节奏。多用特写展示细节，营造生活仪式感。",
  },
  {
    id: "5",
    title: "悬疑短剧开场",
    description: "紧张氛围的悬疑故事开头，适合剧情类短视频",
    type: "OUTLINE" as const,
    category: "短剧",
    tags: ["悬疑", "紧张", "剧情"],
    content: {
      synopsis: "深夜，一个人收到一条来自已故朋友的短信，开始追查真相",
      characters: [
        { name: "林远", description: "30岁程序员，戴眼镜，面容疲惫" },
        { name: "陈默", description: "林远已故的大学室友，只出现在回忆和照片中" },
      ],
      scenes: [
        { title: "深夜来电", description: "黑暗的房间，手机屏幕突然亮起，显示一条来自陈默的消息", mood: "紧张", keyActions: ["手机震动", "看到消息", "表情惊恐"] },
        { title: "回忆闪回", description: "大学时期的画面，两人在图书馆讨论，阳光明媚", mood: "温暖", keyActions: ["翻书", "交谈", "笑"] },
        { title: "开始调查", description: "林远打开电脑，搜索陈默的信息，发现异常", mood: "压抑", keyActions: ["打字", "翻看旧照片", "发现线索"] },
      ],
      globalStyle: ["电影感", "冷色调", "暗色调"],
      globalMood: "紧张悬疑",
    } as OutlineContent,
    examplePrompts: [
      "黑暗的房间，手机屏幕突然亮起，显示一条来自陈默的消息，氛围：紧张，电影感，冷色调，暗色调",
      "大学时期的画面，两人在图书馆讨论，阳光明媚，氛围：温暖，电影感，冷色调，暗色调",
      "林远打开电脑，搜索陈默的信息，发现异常，氛围：压抑，电影感，冷色调，暗色调",
    ],
    tips: "悬疑片关键：冷色调、暗光、不稳定构图。善用明暗对比制造不安感，回忆场景用暖色调形成反差。",
  },
  {
    id: "6",
    title: "美食制作过程",
    description: "精致美食制作特写，适合美食类短视频",
    type: "STORYBOARD" as const,
    category: "美食",
    tags: ["美食", "特写", "制作"],
    content: {
      shots: [
        { index: 1, duration: "2s", sceneDescription: "新鲜食材摆放在木质砧板上，俯拍全景", cameraMovement: "俯拍", characterDescription: "", dialogue: "", mood: "精致", styleKeywords: ["高饱和", "自然光", "美食摄影"], notes: "" },
        { index: 2, duration: "3s", sceneDescription: "刀切食材的特写，切面细节清晰可见", cameraMovement: "特写", characterDescription: "厨师的手", dialogue: "", mood: "专注", styleKeywords: ["特写", "慢动作", "高清"], notes: "" },
        { index: 3, duration: "4s", sceneDescription: "锅中翻炒，火焰升腾，食材在锅中跳跃", cameraMovement: "固定镜头", characterDescription: "", dialogue: "", mood: "热烈", styleKeywords: ["慢动作", "高饱和", "暖色调"], notes: "" },
        { index: 4, duration: "3s", sceneDescription: "成品摆盘，蒸汽缓缓升起", cameraMovement: "缓慢推进", characterDescription: "", dialogue: "", mood: "温暖", styleKeywords: ["美食摄影", "柔光", "暖色调"], notes: "" },
      ],
    } as StoryboardContent,
    examplePrompts: [
      "新鲜食材摆放在木质砧板上，俯拍全景，镜头俯拍，氛围：精致，高饱和，自然光，美食摄影",
      "刀切食材的特写，切面细节清晰可见，厨师的手，镜头特写，氛围：专注，特写，慢动作，高清",
      "锅中翻炒，火焰升腾，食材在锅中跳跃，固定镜头，氛围：热烈，慢动作，高饱和，暖色调",
      "成品摆盘，蒸汽缓缓升起，镜头缓慢推进，氛围：温暖，美食摄影，柔光，暖色调",
    ],
    tips: "美食视频关键：高饱和色彩、特写细节、自然光。善用慢动作展示食材质感和烹饪过程。",
  },
]

export default function TemplatesPage() {
  const router = useRouter()
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("")

  const categories = [...new Set(TEMPLATES.map((t) => t.category))]
  const filtered = selectedCategory
    ? TEMPLATES.filter((t) => t.category === selectedCategory)
    : TEMPLATES

  async function useTemplate(template: (typeof TEMPLATES)[0]) {
    const res = await fetch("/api/scripts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: `${template.title} - 副本`,
        type: template.type,
        content: template.content,
        tags: template.tags,
      }),
    })
    if (res.ok) {
      const script = await res.json()
      router.push(`/scripts/${script.id}/edit`)
    }
  }

  function copyPrompts(template: (typeof TEMPLATES)[0]) {
    navigator.clipboard.writeText(template.examplePrompts.join("\n\n"))
    setCopiedId(template.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold">案例模板</h1>
          <p className="text-muted-foreground mt-1">
            参考成功案例的脚本结构和提示词，快速开始你的创作
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant={selectedCategory === "" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("")}
          >
            全部
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((template) => (
            <Card key={template.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-2 mb-1">
                  {template.type === "STORYBOARD" ? (
                    <Film className="h-4 w-4 text-blue-500" />
                  ) : (
                    <FileText className="h-4 w-4 text-green-500" />
                  )}
                  <Badge variant="secondary" className="text-xs">
                    {template.category}
                  </Badge>
                </div>
                <CardTitle className="text-base">{template.title}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-3">
                <div className="flex flex-wrap gap-1">
                  {template.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="bg-muted p-2 rounded text-xs space-y-1 max-h-[100px] overflow-auto">
                  <p className="font-medium text-muted-foreground">示例提示词：</p>
                  <p>{template.examplePrompts[0]}</p>
                </div>

                {template.tips && (
                  <p className="text-xs text-muted-foreground">
                    💡 {template.tips}
                  </p>
                )}

                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => useTemplate(template)}
                  >
                    使用此模板
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyPrompts(template)}
                  >
                    {copiedId === template.id ? (
                      <Check className="h-3 w-3 text-green-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
