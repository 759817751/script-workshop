import { NextRequest } from "next/server"
import { prisma } from "@/lib/db"
import { updateScriptSchema } from "@/lib/validators"
import type { Prisma } from "@/generated/prisma/client"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const script = await prisma.script.findUnique({
    where: { id },
    include: { generatedPrompts: { orderBy: { shotIndex: "asc" } } },
  })

  if (!script) {
    return Response.json({ error: "脚本不存在" }, { status: 404 })
  }

  return Response.json(script)
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()
  const result = updateScriptSchema.safeParse(body)

  if (!result.success) {
    return Response.json(
      { error: result.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  const data: Prisma.ScriptUpdateInput = {}
  if (result.data.title !== undefined) data.title = result.data.title
  if (result.data.description !== undefined) data.description = result.data.description
  if (result.data.content !== undefined) data.content = result.data.content as Prisma.InputJsonValue
  if (result.data.tags !== undefined) data.tags = result.data.tags

  const script = await prisma.script.update({
    where: { id },
    data,
  })

  return Response.json(script)
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  await prisma.script.delete({ where: { id } })
  return Response.json({ success: true })
}
