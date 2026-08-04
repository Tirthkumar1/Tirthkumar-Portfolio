export type Experience = {
  role: string;
  company: string;
  timeframe: string;
  location: string;
  highlights: string[];
};

export type Education = {
  degree: string;
  institution: string;
  timeframe: string;
  location: string;
  link?: string;
  details?: string;
};

export type Project = {
  name: string;
  timeframe: string;
  description: string;
  tech: string[];
  link?: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type ContactLink = {
  label: string;
  url: string;
};

export type Language = {
  name: string;
  level: string;
};

export type Profile = {
  name: string;
  tagline: string;
  location: string;
  nationality: string;
  email: string;
  phone: string;
  availability: string;
  about: string;
  languages: Language[];
  socials: ContactLink[];
};

export const profile: Profile = {
  name: "Tirthkumar Bodar",
  tagline: "Digital engineering student & full-stack developer",
  location: "Weimar, Germany",
  nationality: "Indian",
  email: "bodar.tirth@gmail.com",
  phone: "+49 1573 4109519",
  availability: "Open to full-time roles and freelance collaborations",
  about:
    "Digital Engineering master's student with a civil engineering foundation and a passion for building across the stack. Blends analytical thinking with modern full-stack tooling to ship software, websites, and mobile apps that feel polished and intuitive.",
  languages: [
    { name: "Gujarati", level: "Native" },
    { name: "English", level: "C1" },
    { name: "German", level: "B2" },
  ],
  socials: [
    { label: "Email", url: "mailto:bodar.tirth@gmail.com" },
    { label: "Phone", url: "tel:+4915734109519" },
    { label: "Download CV", url: "/Tirthkumar-Bodar-CV.pdf" },
  ],
};

export const experiences: Experience[] = [
  {
    role: "Founder",
    company: "Indi-Techs",
    timeframe: "2025 - Present",
    location: "Weimar, Germany",
    highlights: [
      "Founded an independent apps studio building focused, practical mobile and web apps rather than feature-bloated ones.",
      "Shipped WordFever, a competitive word-chaining game with multi-language support (English, German, Gujarati, Hindi), and PromptVault, an AI prompt gallery for discovering and sharing AI-generated image prompts.",
      "Own product direction, design, and development end-to-end, prioritising speed, privacy, and accessibility.",
    ],
  },
  {
    role: "Front Desk Associate",
    company: "Boutique-Hotel Amalienhof",
    timeframe: "Aug 2023 - Aug 2025",
    location: "Weimar, Germany",
    highlights: [
      "Deliver warm, attentive guest relations while coordinating daily reception operations.",
      "Maintain hotel IT equipment, ensuring reliable connectivity and smooth check-in workflows.",
    ],
  },
  {
    role: "M.Sc. Thesis: Technical Line Drawing Generation",
    company: "Bauhaus University Weimar",
    timeframe: "Sep 2025 - Present",
    location: "Weimar, Germany",
    highlights: [
      "Developing a pipeline that produces detailed line drawings of mechanical components from their color imagery.",
      "Experimenting with Python, OpenCV, and pretrained vision models to detect edges, refine contours, and suppress noise.",
      "Iterating on model selection and post-processing to balance engineering precision with visual clarity.",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "M.Sc. Digital Engineering",
    institution: "Bauhaus University Weimar",
    timeframe: "2022 - Present",
    location: "Weimar, Germany",
    link: "https://www.uni-weimar.de/",
    details: "Exploring software engineering, data-driven systems, and human-centered design.",
  },
  {
    degree: "B.E. Civil Engineering",
    institution: "Babaria Institute of Technology",
    timeframe: "2016 - 2020",
    location: "Vadodara, India",
    link: "https://bitseducampus.org/",
    details: "Laid the foundation for structural analysis, project planning, and problem solving.",
  },
];

export const projects: Project[] = [
  {
    name: "SAMP Events",
    timeframe: "2025",
    description:
      "Booking and planning platform for an event company in Germany specialising in multicultural festivals, concerts, and celebrations, from Diwali nights to Oktoberfest, with corporate and private event enquiries built in.",
    tech: ["Next.js", "React", "Tailwind CSS"],
    link: "https://sampevents.com/",
  },
  {
    name: "Viro Ke Vir Indian Party",
    timeframe: "2025",
    description:
      "Official bilingual (English/Hindi) website for a registered political party in Gujarat, India, covering its ideology, campaigns, team, and news across About, Media, and Events sections.",
    tech: ["Next.js", "React", "Tailwind CSS"],
    link: "https://virokevirindianparty.org/",
  },
  {
    name: "Indi-Techs",
    timeframe: "2025 - Present",
    description:
      "Studio site for Indi-Techs, my independent apps studio, showcasing WordFever and PromptVault and the studio's philosophy of shipping fast, focused, privacy-first apps.",
    tech: ["React Native", "Next.js"],
    link: "https://indi-techs.netlify.app/",
  },
];

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "HTML",
      "CSS",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Vue.js",
      "GSAP",
      "Three.js",
    ],
  },
  {
    title: "Mobile",
    items: ["React Native", "Android"],
  },
  {
    title: "Backend & Software",
    items: ["Java", "Python", "Machine Learning", "Natural Language Processing", "Docker", "Git"],
  },
  {
    title: "Design & Product",
    items: ["Figma", "Web design", "Locofy", "WordPress"],
  },
  {
    title: "Engineering Tools",
    items: ["Matlab/Simulink", "AnyLogic", "Microsoft Office"],
  },
];
