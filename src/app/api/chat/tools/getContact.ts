import { tool } from 'ai';
import { z } from 'zod';
import { getConfig } from '@/lib/config-loader';

export const getContact = tool({
  description: 'Provides contact information and social media profiles.',
  parameters: z.object({}),
  execute: async () => {
    const config = getConfig();
    return {
      contact: {
        email: config.personal.email,
        location: config.personal.location,
        availability: config.internship.availability,
      },
      socialProfiles: {
        github: config.social.github,
        linkedin: config.social.linkedin,
      },
      message: 'Here is how you can reach me.',
    };
  },
});
