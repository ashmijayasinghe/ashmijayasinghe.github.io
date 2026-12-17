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

export type PortfolioSkillGroup = {
  id: "analysis" | "modelling" | "programming" | "web" | "soft-skills" | "learning";
  title: string;
  description: string;
  tags: (string | { name: string; learning: true })[];
};

export type PortfolioCertification = {
  name: string;
  issuer?: string;
  date?: string;
  link?: string;
  image?: string;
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
    resumeUrl: string;
    contactImage: string;
    web3formsKey: string;
  };
  skills: PortfolioSkillGroup[];
  projects: PortfolioProject[];
  education: {
    program: string;
    institution: string;
    coursework: string[];
  };
  certifications: PortfolioCertification[];
  experience: {
    internships: string[];
    freelance: string[];
    hackathons: string[];
    openSource: string[];
  };
};

export const portfolioLabels = {
  navigation: "Portfolio navigation",
  about: "About",
  aboutHeading: "About Me",
  education: "Education",
  skills: "Skills",
  skillsHeading: "My Skills",
  skillLearning: "Learning",
  focus: "Focus",
  lookingFor: "Looking for",
  viewProfile: "View Profile",
  viewPortfolio: "View Portfolio",
  projects: "Projects",
  certifications: "Certifications",
  viewCertificate: "View certificate",
  enlargeCertificate: "Enlarge certificate",
  closeCertificate: "Close certificate preview",
  contact: "Contact",
  contactHeading: "Get in touch",
  contactIntro: "I'm looking for an internship. Send me a message and I'll get back to you.",
  contactEmail: "Email",
  contactLinkedIn: "LinkedIn",
  contactGitHub: "GitHub",
  copyEmail: "Copy email address",
  emailCopied: "Copied!",
  copyEmailFailed: "Couldn't copy the email. You can select the address.",
  viewResume: "View Resume",
  downloadResume: "Download Resume",
  contactFirstName: "First Name",
  contactLastName: "Last Name",
  contactMessage: "Message",
  contactSubmit: "Submit",
  contactSending: "Sending…",
  contactSent: "Thanks for your message. I'll get back to you soon.",
  contactSendFailed: "Your message couldn't be sent. Please try again.",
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
    resumeUrl: "",
    contactImage: "/me.webp",
    web3formsKey: "",
  },
  skills: [
    {
      id: "analysis",
      title: "Business Analysis",
      description: "Gathering and documenting requirements and writing user stories.",
      tags: ["Requirements Gathering", "Requirements Documentation", "User Stories"],
    },
    {
      id: "modelling",
      title: "System Analysis & Modelling",
      description: "Using diagrams to show how systems work and how their data fits together.",
      tags: ["UML Diagrams", "Use Case Diagrams", "ER Diagrams"],
    },
    {
      id: "programming",
      title: "Programming Languages",
      description: "Writing programs in Java and C++.",
      tags: ["Java", "C++"],
    },
    {
      id: "web",
      title: "Web Development & UI/UX",
      description: "Building web interfaces and learning tools for modern web development.",
      tags: [
        "HTML & CSS",
        { name: "Next.js", learning: true },
        { name: "React", learning: true },
        { name: "Tailwind CSS", learning: true },
      ],
    },
    {
      id: "soft-skills",
      title: "Soft Skills",
      description: "Sharing ideas, presenting work, and solving problems with a team.",
      tags: ["Communication", "Presentation", "Teamwork", "Problem-Solving"],
    },
    {
      id: "learning",
      title: "Currently Learning",
      description: "Learning databases, Agile workflows, reporting, and web development tools.",
      tags: ["SQL & Database Management", "Agile & Scrum", "Jira", "Power BI", "Next.js", "Tailwind CSS"],
    },
  ],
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
  certifications: [
    {
      name: "Web Design for Beginners",
      issuer: "Centre for Open & Distance Learning, University of Moratuwa",
      image: "/certificates/web-design-for-beginners.jpg",
    },
    {
      name: "Business Analysis Basics",
      issuer: "Simplilearn SkillUp",
      date: "31 January 2026",
      image: "/certificates/business-analysis-basics.jpg",
    },
  ],
  experience: {
    internships: ["TODO"],
    freelance: ["TODO"],
    hackathons: ["TODO"],
    openSource: ["TODO"],
  },
};

export const visibleCertifications = portfolio.certifications.filter(({ name }) => {
  const title = name.trim();
  return title !== "" && title !== "TODO";
});
