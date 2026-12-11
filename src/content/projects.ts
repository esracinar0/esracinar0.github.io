import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { projectCategoryLabels, projectStatusLabels, type ProjectCategoryId, type ProjectId } from '../config/projects';
import type { Locale } from '../config/site';

export type ProjectEntry = CollectionEntry<'projects'>;

export async function getProjects(): Promise<ProjectEntry[]> {
  const projects = await getCollection('projects');
  return projects.toSorted((a, b) => a.data.displayOrder - b.data.displayOrder);
}

export async function getFeaturedProjects(): Promise<ProjectEntry[]> {
  const projects = await getCollection('projects', ({ data }) => data.featured);
  return projects.toSorted((a, b) => (a.data.featuredOrder ?? 0) - (b.data.featuredOrder ?? 0));
}

export async function getProjectCaseStudyPaths(locale: Locale) {
  const projects = await getCollection('projects', ({ data }) => data.caseStudyEnabled === true);
  return projects.map((project) => ({
    params: { slug: project.data.slugs[locale] },
    props: { project },
  }));
}

export async function getProjectById(id: ProjectId): Promise<ProjectEntry | undefined> {
  return getEntry('projects', id);
}

export async function getProjectBySlug(locale: Locale, slug: string): Promise<ProjectEntry | undefined> {
  const projects = await getCollection('projects', ({ data }) => data.slugs[locale] === slug);
  return projects[0];
}

export function getLocalizedProject(project: ProjectEntry, locale: Locale) {
  const { content, slugs, ...metadata } = project.data;
  return {
    id: project.id,
    ...metadata,
    ...content[locale],
    slug: slugs[locale],
    slugs,
    statusLabel: projectStatusLabels[locale][metadata.status],
    categoryLabels: metadata.categories.map((category) => projectCategoryLabels[locale][category]),
  };
}

export async function getProjectsByCategory(category: ProjectCategoryId): Promise<ProjectEntry[]> {
  return (await getProjects()).filter(({ data }) => data.categories.includes(category));
}

export async function getEquivalentProjectSlug(slug: string, from: Locale, to: Locale): Promise<string | undefined> {
  const project = await getProjectBySlug(from, slug);
  return project?.data.slugs[to];
}
