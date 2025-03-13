import { z } from "zod"

export const AttributeVariationSchema = z.object({
    title: z.string(),
    description: z.string(),
    attribute_id: z.number(),
})

export type AttributeVariationType = z.infer<typeof AttributeVariationSchema>;