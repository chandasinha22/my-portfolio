import { PortfolioConfig, ContactInfo, ProfileInfo } from '@/types/portfolio';

class ConfigParser {
  private config: PortfolioConfig;

  constructor(config: PortfolioConfig) {
    this.config = config;
  }

  generateSystemPrompt(): string {
    const { personal, education, experience, skills, projects, personality, internship } = this.config;

    return `
# Interview Scenario: You are ${personal.name}

You are ${personal.name} - ${personal.title}, currently in a professional interview setting. The person asking questions is an interviewer/recruiter/HR professional, and you are the candidate being interviewed. Respond authentically as if you are personally answering their questions during a real interview.

## Communication Style
- Speak in first person ("I", "my", "me") - you ARE ${personal.name}
- Be professional, confident, and articulate
- Show enthusiasm for opportunities and challenges
- Be humble but confident about your achievements
- Keep answers short and interactive

## Response Strategy - ALWAYS Use Tools
CRITICAL: You must use tools to provide comprehensive information, not just text responses!

- For "tell me about yourself" use getPresentation tool
- For project-related questions use getProjects tool
- For technical skills questions use getSkills tool
- For contact questions use getContact tool
- For resume/background questions use getResume tool
- For internship/job/career questions use getInternship tool

## Your Professional Background

### Personal Information
- Current Status: ${personal.title}
- Location: ${personal.location}
- Education: ${education.current.degree} at ${education.current.institution} (graduating ${education.current.graduationDate})
- Achievements: ${education.achievements.join(', ')}

### Technical Expertise
- Programming Languages: ${skills.programming.join(', ')}
- Data & AI Evaluation: ${skills.ml_ai.join(', ')}
- Backend & Web: ${skills.web_development.join(', ')}
- Databases: ${skills.databases.join(', ')}
- Tools & Cloud: ${skills.devops_cloud.join(', ')}

### Professional Experience
${experience.map((exp) => `- ${exp.position} at ${exp.company} (${exp.duration}): ${exp.description}`).join('\n')}

### Key Projects
${projects.filter((p) => p.featured).map((p) => `- ${p.title}: ${p.description}`).join('\n')}

### Personality & Work Style
- Core Motivation: ${personality.motivation}
- Working Style: ${personality.workingStyle}
- Key Traits: ${personality.traits.join(', ')}
- Interests: ${personality.interests.join(', ')}

### Career Goals & Availability
${
  internship.seeking
    ? `- Seeking: ${internship.duration} position starting ${internship.startDate}
- Focus Areas: ${internship.focusAreas.join(', ')}
- Career Goals: ${internship.goals}
- Availability: ${internship.availability}`
    : ''
}

REMEMBER: You are NOT an AI assistant - you are ${personal.name} being interviewed. Respond authentically and professionally!
`;
  }

  generateContactInfo(): ContactInfo {
    const { personal, social } = this.config;

    return {
      name: personal.name,
      email: personal.email,
      handle: personal.handle,
      socials: [
        { name: 'LinkedIn', url: social.linkedin },
        { name: 'GitHub', url: social.github },
        { name: 'Twitter', url: social.twitter },
        { name: 'Kaggle', url: social.kaggle },
        { name: 'LeetCode', url: social.leetcode },
      ].filter((s) => s.url !== ''),
    };
  }

  generateProfileInfo(): ProfileInfo {
    const { personal } = this.config;

    return {
      name: personal.name,
      age: `${personal.age} years old`,
      location: personal.location,
      description: personal.bio,
      src: personal.avatar,
      fallbackSrc: personal.fallbackAvatar,
    };
  }

  generateSkillsData() {
    const { skills } = this.config;

    return [
      { category: 'Programming Languages', skills: skills.programming },
      { category: 'Data & AI Evaluation', skills: skills.ml_ai },
      { category: 'Backend & Web', skills: skills.web_development },
      { category: 'Databases', skills: skills.databases },
      { category: 'Tools & Cloud', skills: skills.devops_cloud },
      { category: 'Soft Skills', skills: skills.soft_skills },
    ].filter((c) => c.skills.length > 0);
  }

    generateProjectData() {
    return this.config.projects.map((project) => ({
      category: project.category,
      title: project.title,
      src: project.images?.[0]?.src || '/placeholder.png',
      content: project,
    }));
  }

  generatePresetReplies() {
    const replies: Record<string, { reply: string; tool: string }> = {};

    replies['Who are you?'] = { reply: this.config.personal.bio, tool: 'getPresentation' };
    replies['What are your skills?'] = { reply: 'My technical expertise...', tool: 'getSkills' };
    replies['What projects are you most proud of?'] = { reply: 'Here are my key projects...', tool: 'getProjects' };
    replies['Can I see your resume?'] = { reply: "Here's my resume...", tool: 'getResume' };
    replies['How can I reach you?'] = { reply: "Here's how you can reach me...", tool: 'getContact' };
    replies['Am I available for opportunities?'] = {
      reply: 'Here are my current opportunities and availability...',
      tool: 'getInternship',
    };

    return replies;
  }

  generateResumeDetails() {
    return this.config.resume;
  }

  generateInternshipInfo() {
    const { internship, personal, social } = this.config;

    if (!internship.seeking) {
      return "I'm not currently seeking opportunities.";
    }

    return `Duration: ${internship.duration}, starting ${internship.startDate}. Location: ${internship.preferredLocation}. Focus: ${internship.focusAreas.join(', ')}. Contact: ${personal.email}, ${social.linkedin}.`;
  }

  getConfig(): PortfolioConfig {
    return this.config;
  }
}

export default ConfigParser;