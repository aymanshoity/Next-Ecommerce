import { z } from "zod"

export const ItemSchema = z.object({
    title: z.string(),
    description: z.string(),
    category_id: z.number().optional(),
    brand_id: z.number().optional(),
    updatedAt: z.string().optional(),
    createdAt: z.string().optional(),
    slug: z.string().optional(),
    id: z.number().optional(),
})

export type ItemType = z.infer<typeof ItemSchema>;

export const ItemUpdateSchema = z.object({
    title: z.string(),
    description: z.string(),
    category_id: z.number().optional(),
    brand_id: z.number().optional(),
})

export type ItemUpdateType = z.infer<typeof ItemUpdateSchema>;
