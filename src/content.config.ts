import { defineCollection } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectCategoryIds, projectIds, projectStatuses, projectVisualKinds, type ProjectId } from './config/projects';
import { locales } from './config/site';

const locale = z.enum(locales);
const projectId = z.enum(projectIds);
const text = z.string().trim().min(1);
const textList = z.array(text).min(1);
const order = z.number().int().positive();

const projectNarrative = z.strictObject({
  title: text,
  summary: text,
  type: text,
  role: text.optional(),
  contributions: textList.optional(),
  objective: text.optional(),
  implemented: textList.optional(),
  documentedResults: textList.optional(),
  limitations: textList.optional(),
  planned: textList.optional(),
});

const projectMetadata = z.strictObject({
  slugs: z.record(locale, z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)),
  status: z.enum(projectStatuses),
  categories: z.array(z.enum(projectCategoryIds)).min(1)
    .refine((categories) => new Set(categories).size === categories.length, 'Category IDs must be unique'),
  technologies: textList,
  displayOrder: order,
});

const approvedFeatured = [
  'customer-churn-prediction',
  'network-intrusion-detection',
  'sportify',
  'distributed-multi-agent-system',
] as const satisfies readonly ProjectId[];

const ongoingProjects = new Set<ProjectId>([
  'distributed-multi-agent-system',
  'llm-requirement-verification',
  'credit-card-fraud-detection',
]);

const checkProjectOrder = projectMetadata.pick({ displayOrder: true, slugs: true, status: true })
  .strip()
  .extend({ featured: z.boolean(), featuredOrder: order.optional() });

const projectFiles = glob({
  base: './src/content/projects',
  pattern: '*.md',
  generateId: ({ entry }) => projectId.parse(entry.slice(0, -3)),
});

const projectLoader: Loader = {
  name: 'portfolio-projects',
  async load(context) {
    await projectFiles.load(context);
    const { store } = context;
    if (store.keys().length !== projectIds.length || projectIds.some((id) => !store.has(id))) {
      throw new Error('The projects collection must contain all nine expected project IDs.');
    }

    const displayOrders = new Set<number>();
    const slugs = { en: new Set<string>(), tr: new Set<string>() } satisfies Record<(typeof locales)[number], Set<string>>;
    for (const id of projectIds) {
      const project = checkProjectOrder.parse(store.get(id)?.data);
      const expectedFeaturedOrder = approvedFeatured.findIndex((featuredId) => featuredId === id) + 1;
      const expectedStatus = ongoingProjects.has(id) ? 'ongoing' : 'completed';
      if (project.featured !== (expectedFeaturedOrder > 0) || project.featuredOrder !== (expectedFeaturedOrder || undefined)) {
        throw new Error(`${id}: featured placement does not match the approved homepage selection.`);
      }
      if (project.status !== expectedStatus) {
        throw new Error(`${id}: project status does not match the source inventory.`);
      }
      if (project.displayOrder > projectIds.length || displayOrders.has(project.displayOrder)) {
        throw new Error(`${id}: display order must be unique and between 1 and ${projectIds.length}.`);
      }
      displayOrders.add(project.displayOrder);

      for (const language of locales) {
        const slug = project.slugs[language];
        if (slugs[language].has(slug)) {
          throw new Error(`${id}: duplicate ${language} project slug "${slug}".`);
        }
        slugs[language].add(slug);
      }
    }
  },
};

const projects = defineCollection({
  loader: projectLoader,
  schema: ({ image }) => {
    const projectImage = z.strictObject({
      src: image(),
      kind: z.enum(projectVisualKinds),
      alt: z.record(locale, text).optional(),
    });

    return projectMetadata.extend({
      featured: z.boolean(),
      featuredOrder: order.max(4).optional(),
      caseStudyEnabled: z.literal(true).optional(),
      content: z.record(locale, projectNarrative),
      repositoryLinks: z.array(z.url({ protocol: /^https$/ })).min(1).optional(),
      cover: projectImage.optional(),
      cardCover: projectImage.optional(),
      gallery: z.array(projectImage).min(1).optional(),
      dates: z.strictObject({
        started: z.iso.date().optional(),
        ended: z.iso.date().optional(),
      }).refine(({ started, ended }) => Boolean(started || ended) && (!started || !ended || started <= ended),
        'Provide at least one verified date, with the start date no later than the end date.').optional(),
    }).refine(({ featured, featuredOrder }) => featured === (featuredOrder !== undefined), {
      path: ['featuredOrder'],
      message: 'Featured order is required for featured projects and absent otherwise.',
    });
  },
});

export const collections = { projects };
