import { tool } from 'ai';
import { z } from 'zod';
import { getConfig } from '@/lib/config-loader';

export const getPresentation = tool({
  description: 'Provides a professional introduction and personal background.',
  parameters: z.object({}),
  execute: async () => {
    const config = getConfig();
    return {
      presentation: config.personal.bio,
      name: config.personal.name,
      title: config.personal.title,
      location: config.personal.location,
      education: config.education.current,
      traits: config.personality.traits,
      interests: config.personality.interests,
      motivation: config.personality.motivation,
    };
  },
});
