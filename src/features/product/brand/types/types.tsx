import { z } from "zod"

export const BrandSchema = z.object({
    title: z.string(),
    description: z.string(),
    updatedAt: z.string().optional(),
    createdAt: z.string().optional(),
    slug: z.string().optional(),
    id: z.number().optional(),
})

export type BrandType = z.infer<typeof BrandSchema>;

export const BrandUpdateSchema = z.object({
    title: z.string(),
    description: z.string(),
    parent_id: z.nullable(z.number()).optional(),
})

export type BrandUpdateType = z.infer<typeof BrandUpdateSchema>;
