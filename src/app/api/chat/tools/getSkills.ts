import { tool } from 'ai';
import { z } from 'zod';
import { getConfig } from '@/lib/config-loader';

export const getSkills = tool({
  description: 'Gives an overview of technical skills, expertise, and qualifications.',
  parameters: z.object({}),
  execute: async () => {
    const config = getConfig();
    return {
      technicalSkills: {
        programming: config.skills.programming,
        dataAndAI: config.skills.ml_ai,
        webDevelopment: config.skills.web_development,
        databases: config.skills.databases,
        toolsAndCloud: config.skills.devops_cloud,
      },
      softSkills: config.skills.soft_skills,
      education: {
        degree: config.education.current.degree,
        institution: config.education.current.institution,
        duration: config.education.current.duration,
      },
      achievements: config.education.achievements || [],
      message: 'These are the skills I use day to day.',
    };
  },
});
