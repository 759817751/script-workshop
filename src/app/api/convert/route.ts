import { NextRequest } from "next/server"
import { convertTextSchema } from "@/lib/validators"
import { convertToStoryboard, convertToOutline } from "@/lib/converter"

export async function POST(request: NextRequest) {
  const body = await request.json()
  const result = convertTextSchema.safeParse(body)

  if (!result.success) {
    return Response.json(
      { error: result.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  const { text, type } = result.data

  const content =
    type === "STORYBOARD"
      ? convertToStoryboard(text)
      : convertToOutline(text)

  return Response.json({ type, content })
}
