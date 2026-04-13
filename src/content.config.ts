import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const relationshipSchema = z.object({
  target: z.string(),
  type: z.enum([
    "uses",
    "depends_on",
    "contradicts",
    "supersedes",
    "applies_to",
    "derived_from",
    "amplifies",
    "bridges",
    "related_to",
  ]),
  note: z.string().optional(),
});

const wiki = defineCollection({
  loader: glob({
    pattern: ["**/*.md", "!_schema.md", "!_templates/**", "!index.md"],
    base: "./wiki",
  }),
  schema: z.object({
    wiki_type: z.enum(["entity", "concept", "source"]).optional(),
    entity_type: z.string().optional(),
    title: z.string().optional(),
    aliases: z.array(z.string()).optional(),
    created: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    sources: z.array(z.string()).optional(),
    source_path: z.string().optional(),
    source_url: z.string().optional(),
    relationships: z.array(relationshipSchema).optional(),
    contradictions: z.array(z.string()).optional(),
    entities_extracted: z.array(z.string()).optional(),
  }),
});

export const collections = { wiki };
