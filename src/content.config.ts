import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { CATEGORY_KEYS, getSubs } from './consts';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: z.enum(CATEGORY_KEYS),
      sub: z.string().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      // 참고한 강의나 문서 (드림핵 강의, 논문 등)
      source: z.object({ name: z.string(), url: z.string().url() }).optional(),
      // PortSwigger Lab 정보
      lab: z
        .object({
          name: z.string(),
          level: z.enum(['apprentice', 'practitioner', 'expert']),
          url: z.string().url(),
        })
        .optional(),
    })
    .superRefine((d, ctx) => {
      const subs = Object.keys(getSubs(d.category));
      if (subs.length && !d.sub) {
        ctx.addIssue({ code: 'custom', path: ['sub'], message: `'${d.category}' 는 sub 필요: ${subs.join(' | ')}` });
      }
      if (d.sub && !subs.includes(d.sub)) {
        ctx.addIssue({ code: 'custom', path: ['sub'], message: `잘못된 sub '${d.sub}'. 가능: ${subs.join(' | ') || '없음'}` });
      }
    }),
});

export const collections = { blog };
