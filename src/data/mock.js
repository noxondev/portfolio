// Mock data for the Noxon portfolio

export const mockProjects = [
  {
    id: 1,
    title: "Vistatia — MUN Simulation Toolkit",
    description: "An ambitious platform aimed at simulating MUN committees, including speech generation, delegate tracking, and crisis arc planning.",
    techStack: ["React", "Node.js", "Express", "TailwindCSS", "OpenAI API"],
    category: "ai",
    image: "/api/placeholder/400/250",
    demoUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: 2,
    title: "Syno Music — Discord Music Bot",
    description: "A Node.js powered Discord bot for high-quality audio streaming and queue management across servers (now deprecated).",
    techStack: ["Node.js", "Discord.js", "FFmpeg"],
    category: "automation",
    image: "/api/placeholder/400/250",
    demoUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 3,
    title: "Neptune — Multipurpose Discord Bot",
    description: "A feature-rich bot with moderation, utilities, fun commands, and logging, built for community servers (currently unmaintained).",
    techStack: ["Node.js", "Discord.js", "MongoDB"],
    category: "automation",
    image: "/api/placeholder/400/250",
    demoUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 4,
    title: "Console Calculator",
    description: "A basic Node.js CLI calculator for performing chained arithmetic operations with command-line input handling.",
    techStack: ["Node.js"],
    category: "utility",
    image: "/api/placeholder/400/250",
    demoUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 5,
    title: "AI Assistant (Express.js)",
    description: "A minimal AI assistant API using Express.js with basic natural language interaction and prompt-based response handling.",
    techStack: ["Express.js", "Node.js"],
    category: "ai",
    image: "/api/placeholder/400/250",
    demoUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 6,
    title: "Startup Idea Generator",
    description: "A fun project that generates random and often ridiculous startup ideas using prompt logic and randomization.",
    techStack: ["React", "JavaScript"],
    category: "fun",
    image: "/api/placeholder/400/250",
    demoUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 7,
    title: "Weather Forecast App",
    description: "Simple weather app using a public API to fetch and display current weather conditions for any location.",
    techStack: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API"],
    category: "utility",
    image: "/api/placeholder/400/250",
    demoUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 8,
    title: "To-Do List App",
    description: "Lightweight task manager with add/remove/edit functionality and local storage integration.",
    techStack: ["React", "JavaScript"],
    category: "frontend",
    image: "/api/placeholder/400/250",
    demoUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 9,
    title: "TeensFirst NGO Site",
    description: "An informational website built for a student-led NGO initiative, focusing on clarity, content layout, and accessibility.",
    techStack: ["HTML", "CSS", "JavaScript"],
    category: "client",
    image: "/api/placeholder/400/250",
    demoUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 10,
    title: "ObscuraProd NGO Site",
    description: "Designed a clean 'About' page for an NGO concept focused on youth media, with a lightweight static build.",
    techStack: ["HTML", "CSS"],
    category: "client",
    image: "/api/placeholder/400/250",
    demoUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 11,
    title: "Synapse Club Portal",
    description: "Landing and ticket management page for a club party organization startup, featuring form entries and QR validation.",
    techStack: ["React", "Firebase", "TailwindCSS"],
    category: "client",
    image: "/api/placeholder/400/250",
    demoUrl: "#",
    githubUrl: "#",
    featured: false
  }
];


export const mockSkills = [
  {
    category: "frontend",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "Vue.js", level: 85 },
      { name: "TailwindCSS", level: 92 },
      { name: "TypeScript", level: 88 }
    ]
  },
  {
    category: "backend",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express", level: 85 },
      { name: "Python", level: 80 },
      { name: "FastAPI", level: 78 },
      { name: "GraphQL", level: 75 }
    ]
  },
  {
    category: "database",
    skills: [
      { name: "MongoDB", level: 92 },
      { name: "PostgreSQL", level: 80 },
      { name: "Redis", level: 75 },
      { name: "Firebase", level: 85 }
    ]
  },
  {
    category: "devops",
    skills: [
      { name: "Docker", level: 88 },
      { name: "AWS", level: 82 },
      { name: "Vercel", level: 90 },
      { name: "GitHub Actions", level: 85 },
      { name: "Nginx", level: 78 }
    ]
  },
  {
    category: "automation",
    skills: [
      { name: "n8n", level: 95 },
      { name: "Make (Integromat)", level: 92 },
      { name: "Zapier", level: 88 },
      { name: "Webhooks", level: 90 }
    ]
  },
  {
    category: "tools",
    skills: [
      { name: "Git", level: 95 },
      { name: "VS Code", level: 92 },
      { name: "Figma", level: 85 },
      { name: "Postman", level: 88 }
    ]
  }
];

export const mockAbout = {
  name: "Noxon",
  title: "Full-Stack Developer & Architect",
  bio: "I’m a 12th-grade student with over six years of experience in full-stack web development, specializing in React, Next.js, and Vue. My work spans from building scalable front-end interfaces to developing AI-assisted tools like for Model United Nations assistance. Outside of tech, I’ve represented my state in table tennis and have actively participated in multiple MUNs, combining diplomacy with strategic thinking. I’m currently exploring opportunities that blend my interests in computer science and aviation.",
  highlights: [
    "6+ years of experience in full-stack web development",
    "Proficient in React, Next.js, Vue, and modern web technologies",
    "Built AI-powered platforms for MUN speech and crisis simulation",
    "10 MUNs completed — including Honorable Mention and Secretary of Marketing",
    "State-level Table Tennis player — Top 100 U13 [2018]",
    "Focused on combining CS with aviation for future studies",
    "Wishing to pursue a career in aviation"
  ],
  location: "India",
  availability: "Open to internships, collaborations, and tech-focused initiatives",
  interests: [
    "AI applications in education and diplomacy",
    "Full-stack development",
    "MUN simulations & strategy",
    "Aviation systems",
    "Sports performance analytics",
    "Human-computer interaction"
  ]
};

export const mockContact = {
  email: "devnoxon@gmail.com",
  social: {
    github: "https://github.com/noxondev",
    instagram: "https://instagram.com/noxon_.dev"
  },
  availability: "Currently available for new projects",
  responseTime: "Usually responds within 24 hours"
};