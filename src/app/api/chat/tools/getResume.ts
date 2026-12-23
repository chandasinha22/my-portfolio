import { tool } from 'ai';
import { z } from 'zod';
import { getConfig } from '@/lib/config-loader';

export const getResume = tool({
  description: 'Provides resume information including experience, education, and achievements.',
  parameters: z.object({}),
  execute: async () => {
    const config = getConfig();
    return {
      personalInfo: {
        name: config.personal.name,
        email: config.personal.email,
        location: config.personal.location,
        title: config.personal.title,
      },
      summary: config.personal.bio,
      education: config.education,
      experience: config.experience,
      skills: config.skills,
      resume: config.resume,
      message: 'Here is my background.',
    };
  },
});
