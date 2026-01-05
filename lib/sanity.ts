import { createClient } from 'next-sanity';

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  useCdn: true,
  stega: {
    enabled: process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview',
    studioUrl: '/studio',
  },
});

// Helper functions for fetching data
export async function getProfile() {
  return await client.fetch(`*[_type == "profile"][0]`);
}

export async function getExperiences() {
  return await client.fetch(`
    *[_type == "experience"] | order(startDate desc) {
      _id,
      company,
      position,
      startDate,
      endDate,
      current,
      description,
      technologies
    }
  `);
}

export async function getEducation() {
  return await client.fetch(`
    *[_type == "education"] | order(order asc) {
      _id,
      degree,
      institution,
      faculty,
      gpax,
      startDate,
      endDate
    }
  `);
}

export async function getSkills() {
  return await client.fetch(`
    *[_type == "skills"] | order(order asc) {
      _id,
      category,
      items
    }
  `);
}

export async function getProjects() {
  return await client.fetch(`
    *[_type == "project"] | order(order asc) {
      _id,
      title,
      slug,
      description,
      longDescription,
      company,
      technologies,
      startDate,
      endDate,
      projectUrl,
      githubUrl,
      images,
      featured
    }
  `);
}

export async function getProjectBySlug(slug: string) {
  return await client.fetch(
    `*[_type == "project" && slug.current == $slug][0]`,
    { slug }
  );
}

export async function getBlogPosts() {
  return await client.fetch(`
    *[_type == "blog" && published == true] | order(publishedAt desc) {
      _id,
      title,
      slug,
      description,
      publishedAt,
      author,
      coverImage,
      tags
    }
  `);
}

export async function getBlogPostBySlug(slug: string) {
  return await client.fetch(
    `*[_type == "blog" && slug.current == $slug && published == true][0]`,
    { slug }
  );
}
