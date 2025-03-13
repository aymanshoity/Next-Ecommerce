import { z } from "zod"

export const CategorySchema = z.object({
    title: z.string(),
    description: z.string(),
    parent_id: z.nullable(z.number()).optional(),
    updatedAt: z.string().optional(),
    createdAt: z.string().optional(),
    slug: z.string().optional(),
    id: z.number().optional(),
})

export type CategoryType = z.infer<typeof CategorySchema>;


export const CategoryUpdateSchema = z.object({
    title: z.string(),
    description: z.string(),
    parent_id: z.nullable(z.number()).optional(),
})

export type CategoryUpdateType = z.infer<typeof CategorySchema>;