import { z } from "zod"

export const TagSchema = z.object({
    title: z.string(),
    description: z.string(),
    updatedAt: z.string().optional(),
    createdAt: z.string().optional(),
    slug: z.string().optional(),
    id: z.number().optional(),
})

export type TagType = z.infer<typeof TagSchema>;

export const TagUpdateSchema = z.object({
    title: z.string(),
    description: z.string(),
    parent_id: z.nullable(z.number()).optional(),
})

export type TagUpdateType = z.infer<typeof TagUpdateSchema>;
