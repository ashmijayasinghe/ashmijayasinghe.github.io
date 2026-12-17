export type PortfolioProject = {
  name: string;
  status: string;
  problem: string;
  tools: string[];
  role: string;
  keyChallenge: string;
  lessonsLearned: string;
  repoUrl: string;
  demoUrl: string;
  screenshotFilename: string;
  screenshotLayout?: "landscape";
};

export type Portfolio = {
  heroTitle: string;
  name: string;
  year: string;
  focus: string[];
  lookingFor: string;
  about: string;
  contact: {
    email: string;
    github: string;
    linkedin: string;
  };
  skills: {
    languages: string[];
    frameworksAndLibraries: string[];
    databases: string[];
    cloudDevOpsAndVersionControl: string[];
    networkingAndSecurity: string[];
  };
  projects: PortfolioProject[];
  education: {
    program: string;
    institution: string;
    coursework: string[];
  };
  certifications: string[];
  experience: {
    internships: string[];
    freelance: string[];
    hackathons: string[];
    openSource: string[];
  };
};

const skillCategories: Record<keyof Portfolio["skills"], string> = {
  languages: "Languages",
  frameworksAndLibraries: "Frameworks & Libraries",
  databases: "Databases",
  cloudDevOpsAndVersionControl: "Cloud/DevOps & Version Control",
  networkingAndSecurity: "Networking & Security",
};

export const portfolioLabels = {
  navigation: "Portfolio navigation",
  about: "About",
  aboutHeading: "About Me",
  education: "Education",
  skills: "Skills",
  focus: "Focus",
  lookingFor: "Looking for",
  viewProfile: "View Profile",
  viewPortfolio: "View Portfolio",
  projects: "Projects",
  worksHeading: "My Works",
  worksSubtitle: "Projects I’m working on.",
  previousProject: "Previous project",
  nextProject: "Next project",
  viewProjectDetails: "View project details",
  closeProjectDetails: "Close project details",
  projectRole: "My role",
  projectChallenge: "Key challenge",
  projectLessons: "What I learned",
  projectRepo: "View repository",
  projectDemo: "View demo",
  skillCategories,
};

export const portfolio: Portfolio = {
  heroTitle: "Portfolio",
  name: "Ashmi Jayasinghe",
  year: "’27",
  focus: ["Business Analytics", "Software Engineering"],
  lookingFor: "internship",
  about:
    "I am an undergraduate student with a strong interest in Business Analytics and Software Engineering. " +
    "I am passionate about developing user-friendly software solutions, analyzing data, and solving real-world problems through technology. " +
    "I am currently seeking an internship opportunity to apply my knowledge, enhance my technical and analytical skills, and gain valuable industry experience.",
  contact: {
    email: "ashmihimasha1120@gmail.com",
    github: "https://github.com/ashmijayasinghe",
    linkedin: "https://www.linkedin.com/in/ashmi-jayasinghe-81aa80359",
  },
  skills: {
    languages: ["TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
    frameworksAndLibraries: ["React.js", "Next.js"],
    databases: ["Microsoft SQL Server (MSSQL)"],
    cloudDevOpsAndVersionControl: ["Git", "GitHub"],
    networkingAndSecurity: ["TODO"],
  },
  projects: [
    {
      name: "EventHub",
      status: "In progress",
      problem: "",
      tools: [],
      role: "",
      keyChallenge: "",
      lessonsLearned: "",
      repoUrl: "https://github.com/Apex-Zen/EventHub",
      demoUrl: "",
      screenshotFilename: "/projects/eventhub.png",
      screenshotLayout: "landscape",
    },
  ],
  education: {
    program: "Information Technology and Management",
    institution: "University of Moratuwa",
    coursework: ["TODO"],
  },
  certifications: ["TODO"],
  experience: {
    internships: ["TODO"],
    freelance: ["TODO"],
    hackathons: ["TODO"],
    openSource: ["TODO"],
  },
};
