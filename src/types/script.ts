export type ScriptType = "STORYBOARD" | "OUTLINE"

export interface Shot {
  index: number
  duration: string
  sceneDescription: string
  cameraMovement: string
  characterDescription: string
  dialogue: string
  mood: string
  styleKeywords: string[]
  notes: string
}

export interface StoryboardContent {
  shots: Shot[]
}

export interface Character {
  name: string
  description: string
}

export interface Scene {
  title: string
  description: string
  mood: string
  keyActions: string[]
}

export interface OutlineContent {
  synopsis: string
  characters: Character[]
  scenes: Scene[]
  globalStyle: string[]
  globalMood: string
}

export interface Script {
  id: string
  title: string
  description: string | null
  type: ScriptType
  content: StoryboardContent | OutlineContent
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface GeneratedPrompt {
  id: string
  scriptId: string
  shotIndex: number | null
  prompt: string
  createdAt: string
}
