import { tool } from 'ai';
import { z } from 'zod';
import { getConfig } from '@/lib/config-loader';

export const getProjects = tool({
  description: 'Shows the project portfolio, highlighting technical work and impact.',
  parameters: z.object({}),
  execute: async () => {
    const config = getConfig();
    return {
      projects: config.projects.map((project) => ({
        title: project.title,
        type: project.category,
        date: project.date,
        description: project.description,
        techStack: project.techStack,
        status: project.status,
        links: project.links,
        highlights: project.achievements || project.metrics || [],
      })),
      summary: 'Here are my projects. Ask me about any one in detail.',
    };
  },
});
