import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const writingSchema = z.object({
  title: z.string(),
  tags: z.string().default("").transform((tags) => tags.split(",").map((tag) => tag.trim()).filter(Boolean)),
})

export const collections = {
  posts: defineCollection({
    loader: glob({ base: "./content/posts", pattern: "**/*.md" }),
    schema: writingSchema.extend({
      date: z.coerce.date(),
      description: z.string().optional(),
    }),
  }),
  notes: defineCollection({
    loader: glob({ base: "./content/notes", pattern: "**/*.md" }),
    schema: writingSchema.extend({
      date: z.coerce.date().optional(),
      source: z.url({ protocol: /^https?$/ }).optional(),
    }),
  }),
}
