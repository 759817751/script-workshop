import { z } from "zod"

export const createScriptSchema = z.object({
  title: z.string().min(1, "标题不能为空").max(200),
  description: z.string().optional(),
  type: z.enum(["STORYBOARD", "OUTLINE"]),
  content: z.record(z.string(), z.unknown()),
  tags: z.array(z.string()).optional().default([]),
})

export const updateScriptSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().optional(),
  content: z.record(z.string(), z.unknown()).optional(),
  tags: z.array(z.string()).optional(),
})

export const convertTextSchema = z.object({
  text: z.string().min(1, "请输入要转换的文本"),
  type: z.enum(["STORYBOARD", "OUTLINE"]),
})
