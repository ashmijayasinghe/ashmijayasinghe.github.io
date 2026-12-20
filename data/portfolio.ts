export type PortfolioProject = {
  name: string;
  status: string;
  problem: string;
  tools: string[];
  role: string;
  keyChallenge: string;
  lessonsLearned: string;
  repoUrl: string;
  linkCardToRepo?: boolean;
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

export type PortfolioEducation = {
  institution: string;
  qualification: string;
  period: string;
  status?: string;
  subjectsLabel: string;
  subjects: { name: string; grade?: string }[];
};

export type PortfolioLeadership = {
  role: string;
  organization?: string;
  period?: string;
  description?: string;
  skills?: string[];
  photo?: string;
  photoAlt?: string;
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
  education: PortfolioEducation[];
  leadership: PortfolioLeadership[];
  certifications: PortfolioCertification[];
  experience: {
    internships: string[];
    freelance: string[];
    hackathons: string[];
    openSource: string[];
  };
};

export const portfolioLabels = {
  openingGreetings: [
    { text: "Hello", lang: "en" },
    { text: "ආයුබෝවන්", lang: "si" },
    { text: "வணக்கம்", lang: "ta" },
    { text: "Bonjour", lang: "fr" },
    { text: "Ciao", lang: "it" },
    { text: "Hola", lang: "es" },
  ],
  coverScroll: "Scroll",
  editorialBrandPrefix: "©",
  editorialLocation: ["Located in", "Sri Lanka"],
  editorialRole: ["Aspiring Business Analyst", "& Software Engineer"],
  editorialRoleAccessible: "aspiring business analyst and software engineer",
  marquee: "Business Analysis · UI/UX · Software Engineering · Open to internships",
  footerLocation: "Based in Sri Lanka",
  navigation: "Portfolio navigation",
  pointerView: "View",
  navMenu: "Menu",
  navClose: "Close",
  about: "About",
  aboutHeading: "About Me",
  education: "Education",
  educationHeading: "Education Journey",
  leadership: "Leadership",
  leadershipHeading: "Leadership & Volunteering",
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
    web3formsKey: "a465a5ef-305b-49df-ad0e-c45a0b121276",  },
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
    {
      name: "Off the Pages",
      status: "Completed",
      problem: "A blog app where users register, publish stories, read community posts and manage their own posts.",
      tools: ["PHP", "MySQL", "HTML", "CSS"],
      role: "Designed and developed it",
      keyChallenge: "",
      lessonsLearned: "",
      repoUrl: "https://github.com/ashmijayasinghe/Blog_application",
      linkCardToRepo: true,
      demoUrl: "",
      screenshotFilename: "/projects/off-the-pages.png",
      screenshotLayout: "landscape",
    },
  ],
  education: [
    {
      institution: "University of Moratuwa",
      qualification: "BSc (Hons) in Information Technology and Management",
      period: "Present",
      status: "Second-year undergraduate",
      subjectsLabel: "Relevant modules",
      subjects: [
        { name: "Object Oriented Analysis and Design" },
        { name: "Software Engineering" },
        { name: "Fundamentals of Databases" },
        { name: "Principles of Management" },
        { name: "Business Foundation" },
        { name: "Elements of Probability and Statistics" },
      ],
    },
    {
      institution: "Mahinda Rajapaksha College, Homagama",
      qualification: "G.C.E. Advanced Level, Commerce Stream",
      period: "2023",
      subjectsLabel: "Subjects",
      subjects: [
        { name: "Economics", grade: "A" },
        { name: "ICT", grade: "A" },
        { name: "Accounting", grade: "A" },
      ],
    },
  ],
  leadership: [
    {
      role: "Devthon 3.0 Participant",
      organization: "Leo Club of University of Moratuwa",
      description: "Took part in Devthon 3.0, a web development competition.",
      photo: "/leadership/devthon.jpg",
      photoAlt: "Group photo at the Devthon 3.0 final day",
    },
    {
      role: "Industry Reconnaissance Session Participant",
      organization: "One Billion Tech",
      description: "Joined an industry reconnaissance session with One Billion Tech.",
      photo: "/leadership/one-billion-tech.jpg",
      photoAlt: "Attendees at the One Billion Tech session",
    },
    {
      role: "Finance Committee Member",
      organization: "FestX 6.0",
      description: "Served on the finance committee for FestX 6.0.",
    },
    {
      role: "Organizing Committee Member",
      organization: "Impact Ignite International Good Hackathon Series",
      description: "Helped organize Impact Ignite as part of the event committee.",
    },
  ],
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

export const visibleLeadership = portfolio.leadership.filter(({ role }) => {
  const title = role.trim();
  return title !== "" && title !== "TODO";
});
