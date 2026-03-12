export const personalInfo = {
  name: "Jake",
  role: "Full Stack Developer",
  tagline: "Building digital experiences with modern technologies",
  location: "Germany",
  email: "jake@example.com",
  phone: "+49 123 456789",
  linkedin: "#",
  github: "#",
  about: `Experienced Full Stack Developer with 7+ years of expertise in building scalable web applications. Passionate about clean code, modern architectures, and creating exceptional user experiences. Currently based in Germany, working with cutting-edge technologies to solve complex problems.`,
};

export const experience = [
  {
    id: 1,
    company: "TechCorp",
    role: "Senior Full Stack Developer",
    period: "2021 - Present",
    location: "Berlin, Germany",
    description:
      "Leading development of enterprise-scale applications using React, Node.js, and cloud technologies.",
    achievements: [
      "Architected and deployed a microservices platform handling 1M+ daily requests",
      "Led a team of 5 developers, improving code quality and delivery speed by 40%",
      "Implemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "AWS",
      "Docker",
    ],
  },
  {
    id: 2,
    company: "StartupXYZ",
    role: "Full Stack Developer",
    period: "2019 - 2021",
    location: "Munich, Germany",
    description:
      "Developed and maintained multiple SaaS products for the fintech industry.",
    achievements: [
      "Built a real-time payment processing system handling €500K+ monthly transactions",
      "Reduced API response time by 60% through optimization and caching strategies",
      "Migrated legacy monolith to microservices architecture",
    ],
    technologies: [
      "React",
      "Node.js",
      "Python",
      "MongoDB",
      "Redis",
      "Kubernetes",
    ],
  },
  {
    id: 3,
    company: "WebAgency",
    role: "Junior Developer",
    period: "2017 - 2019",
    location: "Munich, Germany",
    description: "Developed custom web solutions for diverse client projects.",
    achievements: [
      "Delivered 20+ client projects on time and within budget",
      "Implemented responsive designs improving mobile traffic by 35%",
      "Created reusable component library adopted across the team",
    ],
    technologies: ["JavaScript", "React", "PHP", "MySQL", "jQuery"],
  },
];

export const skills = {
  frontend: [
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "Vue.js",
    "HTML5",
    "CSS3",
    "JavaScript",
  ],
  backend: [
    "Node.js",
    "Python",
    "Express",
    "Django",
    "REST APIs",
    "GraphQL",
    "PostgreSQL",
    "MongoDB",
  ],
  devops: ["Docker", "AWS", "CI/CD", "Git", "Linux", "Terraform", "Kubernetes"],
  tools: ["Figma", "Jira", "Postman", "Webpack", "Vite", "ESLint", "Prettier"],
};

export const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description:
      "A full-featured e-commerce platform with real-time inventory management, payment processing, and analytics dashboard.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    link: "#",
    github: "#",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Stripe"],
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Collaborative task management application with real-time updates, team workspaces, and productivity analytics.",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800",
    link: "#",
    github: "#",
    technologies: ["Next.js", "Socket.io", "MongoDB", "Redis"],
    featured: true,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "Beautiful weather dashboard with interactive maps, hourly forecasts, and severe weather alerts.",
    image: "https://images.unsplash.com/photo-1762553025389-a0ee281d6744?w=800",
    link: "#",
    github: "#",
    technologies: ["React", "OpenWeather API", "Mapbox", "TypeScript"],
    featured: true,
  },
  {
    id: 4,
    title: "Portfolio Generator",
    description:
      "CLI tool that generates personalized portfolio websites from a configuration file.",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800",
    link: "#",
    github: "#",
    technologies: ["TypeScript", "React", "CLI", "Template Engine"],
    featured: false,
  },
];

export const education = [
  {
    id: 1,
    institution: "University of Munich",
    degree: "BSc Computer Science",
    period: "2013 - 2017",
    location: "Munich, Germany",
    description:
      "Specialized in Software Engineering and Human-Computer Interaction. Graduated with honors.",
    achievements: [
      "Graduated with honors (3.2/4.0 GPA)",
      "Capstone project on ML-based code review",
    ],
  },
];

export const certifications = [
  {
    id: 1,
    name: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    year: "2022",
  },
  {
    id: 2,
    name: "Certified Kubernetes Administrator",
    issuer: "Cloud Native Computing Foundation",
    year: "2021",
  },
];
