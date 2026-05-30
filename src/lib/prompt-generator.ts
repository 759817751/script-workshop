import type { Shot, StoryboardContent, OutlineContent } from "@/types/script"

export function generateShotPrompt(shot: Shot): string {
  const parts: string[] = []

  if (shot.sceneDescription) {
    parts.push(shot.sceneDescription)
  }
  if (shot.characterDescription) {
    parts.push(shot.characterDescription)
  }
  if (shot.cameraMovement) {
    parts.push(`镜头${shot.cameraMovement}`)
  }
  if (shot.mood) {
    parts.push(`氛围：${shot.mood}`)
  }
  if (shot.styleKeywords.length > 0) {
    parts.push(shot.styleKeywords.join("，"))
  }

  return parts.join("，")
}

export function generateStoryboardPrompts(content: StoryboardContent): string[] {
  return content.shots.map((shot) => generateShotPrompt(shot))
}

export function generateOutlinePrompts(content: OutlineContent): string[] {
  return content.scenes.map((scene) => {
    const parts: string[] = []

    if (scene.description) {
      parts.push(scene.description)
    }
    if (scene.mood) {
      parts.push(`氛围：${scene.mood}`)
    }
    if (content.globalStyle.length > 0) {
      parts.push(content.globalStyle.join("，"))
    }
    if (content.globalMood && !scene.mood) {
      parts.push(`整体基调：${content.globalMood}`)
    }

    return parts.join("，")
  })
}

export function generateAllPrompts(
  type: "STORYBOARD" | "OUTLINE",
  content: StoryboardContent | OutlineContent
): string[] {
  if (type === "STORYBOARD") {
    return generateStoryboardPrompts(content as StoryboardContent)
  }
  return generateOutlinePrompts(content as OutlineContent)
}
