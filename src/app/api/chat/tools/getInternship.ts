import { tool } from 'ai';
import { z } from 'zod';
import { getConfig } from '@/lib/config-loader';

export const getInternship = tool({
  description: 'Provides information about job and internship availability and career preferences.',
  parameters: z.object({}),
  execute: async () => {
    const config = getConfig();
    return {
      availability: config.internship.availability,
      preferences: {
        focusAreas: config.internship.focusAreas,
        workMode: config.internship.preferredLocation,
        location: config.personal.location,
        startDate: config.internship.startDate,
        duration: config.internship.duration,
      },
      goals: config.internship.goals,
      workStyle: config.internship.workStyle,
      contact: {
        email: config.personal.email,
        linkedin: config.social.linkedin,
        github: config.social.github,
      },
      message: 'I am open to opportunities.',
    };
  },
});
