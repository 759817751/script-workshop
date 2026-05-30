import type { Shot, StoryboardContent, OutlineContent } from "@/types/script"

const CAMERA_KEYWORDS: Record<string, string> = {
  "推进": "推进",
  "推": "推",
  "拉远": "拉远",
  "拉": "拉",
  "摇": "摇",
  "移": "移",
  "跟": "跟",
  "升": "升",
  "降": "降",
  "特写": "特写",
  "全景": "全景",
  "中景": "中景",
  "近景": "近景",
  "远景": "远景",
  "俯拍": "俯拍",
  "仰拍": "仰拍",
  "航拍": "航拍",
  "手持": "手持",
  "固定镜头": "固定镜头",
  "环绕": "环绕",
  "旋转": "旋转",
  "缓慢推进": "缓慢推进",
  "快速拉远": "快速拉远",
  "平移": "平移",
  "横移": "横移",
}

const MOOD_KEYWORDS = [
  "温暖", "冷峻", "紧张", "欢快", "忧郁", "神秘", "浪漫",
  "恐怖", "悲伤", "激昂", "宁静", "压抑", "孤独", "热烈",
  "梦幻", "荒凉", "温馨", "肃穆", "诡异", "空灵",
]

const STYLE_KEYWORDS = [
  "电影感", "赛博朋克", "水墨", "动漫", "写实", "复古",
  "极简", "超现实", "蒸汽朋克", "哥特", "日系", "韩系",
  "胶片感", "黑白", "高饱和", "低饱和", "暖色调", "冷色调",
  "柔光", "硬光", "逆光", "霓虹", "自然光", "工业风",
  "未来感", "古风", "油画风", "素描风", "像素风", "3D渲染",
]

function extractCameraMovement(text: string): string {
  const found: string[] = []
  const sortedKeys = Object.keys(CAMERA_KEYWORDS).sort(
    (a, b) => b.length - a.length
  )
  for (const keyword of sortedKeys) {
    if (text.includes(keyword)) {
      found.push(CAMERA_KEYWORDS[keyword])
      break
    }
  }
  const cameraPattern = /镜头[：:]?\s*([^，。,.\n]+)/
  const match = text.match(cameraPattern)
  if (match && found.length === 0) {
    found.push(match[1].trim())
  }
  return found.join("，")
}

function extractMood(text: string): string {
  const found = MOOD_KEYWORDS.filter((k) => text.includes(k))
  return found.slice(0, 3).join("、")
}

function extractStyle(text: string): string[] {
  return STYLE_KEYWORDS.filter((k) => text.includes(k))
}

function extractCharacter(text: string): string {
  const patterns = [
    /(?:一[个位名]|两[个位名]|三[个位名]|几[个位名])([^，。,.\n]{2,30})/,
    /(?:男[人孩主]|女[人孩主]|老[人者人]|少[年女]|孩子)([^，。,.\n]{0,20})/,
    /(?:他|她|它)([^，。,.\n]{2,20})/,
  ]
  for (const pattern of patterns) {
    const match = text.match(pattern)
    if (match) {
      const fullMatch = text.substring(
        text.indexOf(match[0]),
        Math.min(text.indexOf(match[0]) + 40, text.length)
      )
      const end = fullMatch.search(/[，。,.\n]/)
      return end > 0 ? fullMatch.substring(0, end) : fullMatch
    }
  }
  return ""
}

function splitIntoSegments(text: string): string[] {
  const patterns = [
    /(?:^|\n)\s*(?:第[一二三四五六七八九十\d]+[镜幕场景]|镜头\s*\d+|shot\s*\d+)/gi,
    /(?:^|\n)\s*\d+[.、)\]]\s*/g,
    /\n\s*\n/g,
  ]

  for (const pattern of patterns) {
    const parts = text.split(pattern).filter((s) => s.trim().length > 5)
    if (parts.length > 1) return parts
  }

  return text
    .split(/[。\n]/)
    .filter((s) => s.trim().length > 10)
}

export function convertToStoryboard(rawText: string): StoryboardContent {
  const segments = splitIntoSegments(rawText)
  const shots: Shot[] = segments.map((segment, i) => {
    const camera = extractCameraMovement(segment)
    const mood = extractMood(segment)
    const style = extractStyle(segment)
    const character = extractCharacter(segment)

    let sceneDescription = segment.trim()
    if (camera) {
      sceneDescription = sceneDescription.replace(
        new RegExp(`镜头[：:]?\\s*${camera.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[，,]?`),
        ""
      )
    }
    sceneDescription = sceneDescription.replace(/^\d+[.、)\]]\s*/, "").trim()

    return {
      index: i + 1,
      duration: "",
      sceneDescription,
      cameraMovement: camera,
      characterDescription: character,
      dialogue: "",
      mood,
      styleKeywords: style,
      notes: "",
    }
  })

  return { shots }
}

export function convertToOutline(rawText: string): OutlineContent {
  const lines = rawText.split("\n").filter((l) => l.trim())

  let synopsis = ""
  const characters: { name: string; description: string }[] = []
  const scenes: { title: string; description: string; mood: string; keyActions: string[] }[] = []

  let currentSection = "synopsis"

  for (const line of lines) {
    const trimmed = line.trim()

    if (/^(?:角色|人物|主角|配角)[：:]/.test(trimmed)) {
      currentSection = "characters"
      const charText = trimmed.replace(/^(?:角色|人物|主角|配角)[：:]/, "").trim()
      if (charText) {
        const [name, ...desc] = charText.split(/[：:—\-]/)
        characters.push({ name: name.trim(), description: desc.join("").trim() })
      }
      continue
    }

    if (/^(?:场景|第[一二三四五六七八九十\d]+[场幕])[：:]?/.test(trimmed)) {
      currentSection = "scenes"
      const sceneTitle = trimmed.replace(/^(?:场景|第[一二三四五六七八九十\d]+[场幕])[：:]?\s*/, "")
      scenes.push({
        title: sceneTitle || `场景 ${scenes.length + 1}`,
        description: "",
        mood: extractMood(trimmed),
        keyActions: [],
      })
      continue
    }

    if (currentSection === "synopsis" && scenes.length === 0 && characters.length === 0) {
      synopsis += (synopsis ? "\n" : "") + trimmed
    } else if (currentSection === "characters") {
      const [name, ...desc] = trimmed.split(/[：:—\-]/)
      if (name.trim().length <= 10) {
        characters.push({ name: name.trim(), description: desc.join("").trim() })
      }
    } else if (currentSection === "scenes" && scenes.length > 0) {
      const lastScene = scenes[scenes.length - 1]
      if (trimmed.startsWith("-") || trimmed.startsWith("·")) {
        lastScene.keyActions.push(trimmed.replace(/^[-·]\s*/, ""))
      } else {
        lastScene.description += (lastScene.description ? "\n" : "") + trimmed
        if (!lastScene.mood) lastScene.mood = extractMood(trimmed)
      }
    }
  }

  if (scenes.length === 0 && synopsis) {
    const segments = splitIntoSegments(synopsis)
    for (let i = 0; i < segments.length; i++) {
      scenes.push({
        title: `场景 ${i + 1}`,
        description: segments[i].trim(),
        mood: extractMood(segments[i]),
        keyActions: [],
      })
    }
    synopsis = segments[0]?.trim() || synopsis
  }

  return {
    synopsis,
    characters,
    scenes,
    globalStyle: extractStyle(rawText),
    globalMood: extractMood(rawText),
  }
}
