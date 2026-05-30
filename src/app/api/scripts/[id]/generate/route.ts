import { NextRequest } from "next/server"
import { prisma } from "@/lib/db"
import { generateAllPrompts } from "@/lib/prompt-generator"
import type { StoryboardContent, OutlineContent } from "@/types/script"

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const script = await prisma.script.findUnique({ where: { id } })

  if (!script) {
    return Response.json({ error: "脚本不存在" }, { status: 404 })
  }

  const content = script.content as unknown as StoryboardContent | OutlineContent
  const prompts = generateAllPrompts(script.type, content)

  await prisma.generatedPrompt.deleteMany({ where: { scriptId: id } })

  const created = await prisma.generatedPrompt.createMany({
    data: prompts.map((prompt, i) => ({
      scriptId: id,
      shotIndex: i,
      prompt,
    })),
  })

  return Response.json({ prompts, count: created.count })
}
