import type { ScriptType, StoryboardContent, OutlineContent } from "./script"

export interface Template {
  id: string
  title: string
  description: string
  type: ScriptType
  content: StoryboardContent | OutlineContent
  category: string
  tags: string[]
  examplePrompts: string[]
  tips: string | null
  createdAt: string
}
