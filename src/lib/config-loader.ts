import { PortfolioConfig } from '../types/portfolio';
import ConfigParser from './config-parser';
import rawConfig from '../../portfolio-config.json';

const portfolioConfig = rawConfig as unknown as PortfolioConfig;

const configParser = new ConfigParser(portfolioConfig);

export const getConfig = (): PortfolioConfig => portfolioConfig;
export const getConfigParser = (): ConfigParser => configParser;

export const systemPrompt = configParser.generateSystemPrompt();
export const contactInfo = configParser.generateContactInfo();
export const profileInfo = configParser.generateProfileInfo();
export const skillsData = configParser.generateSkillsData();
export const projectData = configParser.generateProjectData();
export const presetReplies = configParser.generatePresetReplies();
export const resumeDetails = configParser.generateResumeDetails();
export const internshipInfo = configParser.generateInternshipInfo();