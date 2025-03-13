import { z } from "zod"

export const formSchema = z.object({
    title: z.string(),
    description: z.string(),
})

export type FormSchemaType = z.infer<typeof formSchema>;