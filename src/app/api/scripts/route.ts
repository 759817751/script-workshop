import { NextRequest } from "next/server"
import { prisma } from "@/lib/db"
import { createScriptSchema } from "@/lib/validators"
import type { Prisma } from "@/generated/prisma/client"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const type = searchParams.get("type")
  const search = searchParams.get("search")
  const page = parseInt(searchParams.get("page") || "1")
  const limit = parseInt(searchParams.get("limit") || "20")

  const where: Record<string, unknown> = {}
  if (type && (type === "STORYBOARD" || type === "OUTLINE")) {
    where.type = type
  }
  if (search) {
    where.title = { contains: search, mode: "insensitive" }
  }

  const [scripts, total] = await Promise.all([
    prisma.script.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.script.count({ where }),
  ])

  return Response.json({ scripts, total, page, limit })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const result = createScriptSchema.safeParse(body)

  if (!result.success) {
    return Response.json(
      { error: result.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  const script = await prisma.script.create({
    data: {
      title: result.data.title,
      description: result.data.description,
      type: result.data.type,
      content: result.data.content as Prisma.InputJsonValue,
      tags: result.data.tags || [],
    },
  })

  return Response.json(script, { status: 201 })
}
