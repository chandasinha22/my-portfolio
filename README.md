🚀 Chanda Sinha | AI-Powered Portfolio

A portfolio you can talk to.
Ask my digital twin about my projects, skills, resume or availability and get answers as clean cards, powered by Google Gemini.

Portfolio Preview


✨ What makes it different

Normal portfolio	This portfolio
Visitors scroll through long pages	Visitors ask questions and get answers instantly
Static text everywhere	Answers appear as cards: projects, skills, resume, contact
Updating means editing many files	All my data lives in one file: portfolio-config.json
Breaks when the AI quota ends	Preset answers still work without any API call

💬 Features

Chat interface with quick-question buttons: Me, Projects, Skills, Resume, Contact
Gemini answers that read my real data through tool calls, so no made-up facts
Preset replies that save API quota
Project carousel with detail view, skills badges, resume preview and availability card
Responsive layout that works on mobile
Friendly message when the AI quota is reached

🧰 Tech Stack

Area	Tools
Framework	Next.js, React, TypeScript
Styling	Tailwind CSS, shadcn/ui, Framer Motion
AI	Vercel AI SDK, Google Gemini API
Validation	Zod
Deployment	Vercel

🧠 How the chat works
A visitor types a question or taps a quick button
Preset questions are answered instantly from my data
Other questions go to Gemini with a system prompt built from portfolio-config.json
Gemini calls a tool: getProjects, getSkills, getResume, getContact, getInternship or getPresentation
The matching card appears in the chat

🆘 Troubleshooting

Chat gives an error: check that your API key is in .env.local, then restart npm run dev
Images look broken: check the file names in public/ and the paths in portfolio-config.json
Build fails: run npx tsc --noEmit to see TypeScript errors

📬 Contact
GitHub: chandasinha22
Email: chandasinha2026@gmail.com
