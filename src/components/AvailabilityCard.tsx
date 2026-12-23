'use client';

import { motion } from 'framer-motion';
import { CalendarDays, Code2, Globe, Briefcase } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getConfig } from '@/lib/config-loader';

interface AvailabilityCardProps {
  data?: unknown;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const AvailabilityCard = ({ data }: AvailabilityCardProps) => {
  const router = useRouter();
  const config = getConfig();
  const { personal, internship, skills } = config;

  const techSkills = [...skills.programming, ...skills.web_development, ...skills.databases];

  const handleContactClick = () => {
    router.push('/?query=How can I reach you?');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-accent mx-auto mt-8 w-full max-w-4xl rounded-3xl px-6 py-8 font-sans sm:px-10 md:px-16 md:py-12"
    >
      <div className="mb-6 flex flex-col items-center sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-muted h-16 w-16 overflow-hidden rounded-full shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={personal.avatar}
              alt={`${personal.name}'s avatar`}
              className="h-full w-full scale-95 object-cover object-[center_top_-5%]"
            />
          </div>
          <div>
            <h2 className="text-foreground text-2xl font-semibold">{personal.name}</h2>
            <p className="text-muted-foreground text-sm">Available for Opportunities</p>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-2 sm:mt-0 sm:items-end">
          <span className="flex items-center gap-1 rounded-full border border-green-500 px-3 py-0.5 text-sm font-medium text-green-500">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
            </span>
            Available Now
          </span>
          <p className="text-muted-foreground text-center text-xs sm:text-right">
            Open to full-time & internship roles
          </p>
        </div>
      </div>

      <div className="mb-8 rounded-2xl border border-green-200 bg-gradient-to-r from-green-50 to-blue-50 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500">
            <Briefcase className="h-4 w-4 text-white" />
          </div>
          <h3 className="text-foreground text-lg font-semibold">Current Availability Status</h3>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <p className="text-foreground mb-1 text-sm font-medium">Status</p>
            <p className="text-sm font-semibold text-green-600">{internship.availability}</p>
          </div>
          <div>
            <p className="text-foreground mb-1 text-sm font-medium">Looking for</p>
            <p className="text-sm font-semibold text-blue-600">{internship.focusAreas.join(', ')}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <CalendarDays className="mt-1 h-5 w-5 text-blue-500" />
          <div>
            <p className="text-foreground text-sm font-medium">Duration</p>
            <p className="text-muted-foreground text-sm">
              {internship.duration}, starting {internship.startDate}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Globe className="mt-1 h-5 w-5 text-green-500" />
          <div>
            <p className="text-foreground text-sm font-medium">Location</p>
            <p className="text-muted-foreground text-sm">
              {personal.location} · {internship.preferredLocation}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 sm:col-span-2">
          <Code2 className="mt-1 h-5 w-5 text-purple-500" />
          <div className="w-full">
            <p className="text-foreground text-sm font-medium">Tech stack</p>
            <div className="text-muted-foreground grid grid-cols-1 gap-y-1 text-sm sm:grid-cols-2">
              <ul className="list-disc pl-4">
                {techSkills.slice(0, 5).map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
              <ul className="list-disc pl-4">
                {techSkills.slice(5, 10).map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
                <li>
                  <a href="/?query=What%20are%20your%20skills%3F" className="cursor-pointer text-blue-500 underline">
                    See more
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <p className="text-foreground mb-2 text-lg font-semibold">What I bring</p>
        <p className="text-foreground text-sm">
          Built and deployed a platform serving 8,000+ active users at Asan Innovators. <br />
          Designed a Python framework to evaluate AI responses on relevance, accuracy, completeness, and instruction-following. <br />
          Layered backend design (repository and service pattern) in my own SaaS project, Playlix.
        </p>
      </div>

      <div className="mt-8">
        <p className="text-foreground mb-2 text-lg font-semibold">Goal</p>
        <p className="text-foreground text-sm">{internship.goals}</p>
      </div>

      <div className="mt-10 flex justify-center">
        <button
          onClick={handleContactClick}
          className="cursor-pointer rounded-full bg-black px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-zinc-800"
        >
          Contact me
        </button>
      </div>
    </motion.div>
  );
};

export default AvailabilityCard;
