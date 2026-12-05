export const locales = ["en", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type Link = { label: string; url: string };

export type Experience = {
  role: string;
  company: string;
  timeframe: string;
  location?: string;
  highlights: string[];
  /** the job I'm in right now: its timeline dot pulses */
  current?: boolean;
};

export type Education = {
  degree: string;
  institution: string;
  timeframe: string;
  location: string;
  link?: string;
  details?: string;
  certificates?: Link[];
};

export type Project = {
  name: string;
  timeframe: string;
  description: string;
  tech: string[];
  link?: string;
};

export type AppIcon =
  | { type: "glyph"; glyph: string; from: string; to: string }
  | { type: "placeholder"; initials: string };

export type App = {
  name: string;
  status: string;
  url: string;
  icon: AppIcon;
};

export type SkillGroup = { title: string; items: string[] };
export type Language = { name: string; level: string };

export type Content = {
  meta: { title: string; description: string };
  nav: {
    about: string;
    education: string;
    experience: string;
    projects: string;
    skills: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
  };
  profile: {
    name: string;
    tagline: string;
    location: string;
    nationality: string;
    email: string;
    phone: string;
    address: string;
    availability: string;
    about: string;
    languages: Language[];
    socials: Link[];
  };
  hero: {
    base: string;
    nationality: string;
    availability: string;
    languages: string;
    sceneAlt: string;
    sceneHint: string;
    sceneCredit: string;
  };
  about: { eyebrow: string; title: string; paragraphs: string[] };
  education: { eyebrow: string; title: string; visitProgram: string; entries: Education[] };
  experience: { eyebrow: string; title: string; entries: Experience[] };
  projects: {
    eyebrow: string;
    title: string;
    openInNewTab: string;
    entries: Project[];
    appsTitle: string;
    appsIntro: string;
    logoComingSoon: string;
    apps: App[];
  };
  skills: { eyebrow: string; title: string; groups: SkillGroup[] };
  contact: { eyebrow: string; title: string; intro: string; email: string; phone: string; address: string };
  footer: { copyright: string; crafted: string };
};

const shared = {
  name: "Tirthkumar Bodar",
  email: "bodar.tirth@gmail.com",
  phone: "+49 1573 4109519",
};

const cvEn = { url: "/Tirthkumar-Bodar-CV-EN.pdf" };
const cvDe = { url: "/Tirthkumar-Bodar-Lebenslauf-DE.pdf" };
const degreeCert = "/Certificates/master-degree-certificate.pdf";
const gradConfirmation = "/Certificates/master-completion-confirmation.pdf";

const projectLinks = {
  samp: "https://sampevents.com/",
  viro: "https://virokevirindianparty.org/",
  indi: "https://indi-techs.netlify.app/",
};

const appBase = "https://indi-techs.netlify.app";
const appIcons: Record<"wordfever" | "promptvault" | "mithai", AppIcon> = {
  wordfever: { type: "glyph", glyph: "🔥", from: "#6C47FF", to: "#FFB3AF" },
  promptvault: { type: "glyph", glyph: "◈", from: "#f5a623", to: "#ffc880" },
  // TODO: replace with the real Mithai Match logo once it exists.
  mithai: { type: "placeholder", initials: "MM" },
};

const techSkills = {
  frontend: ["HTML", "CSS", "Tailwind CSS", "JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Vue.js", "GSAP", "Three.js"],
  mobile: ["React Native", "Android"],
  backend: ["Java", "Python", "Machine Learning", "Natural Language Processing", "Docker", "Git"],
  tools: ["AutoCAD", "Revit", "Matlab/Simulink", "AnyLogic", "Microsoft Office"],
};

const en: Content = {
  meta: {
    title: "Tirthkumar Bodar | Portfolio",
    description:
      "Full-stack developer with an M.Sc. in Digital Engineering, building software, websites, and mobile apps.",
  },
  nav: {
    about: "About",
    education: "Education",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    switchLanguage: "Deutsche Version",
  },
  profile: {
    ...shared,
    tagline: "Full-stack developer · M.Sc. Digital Engineering",
    location: "Weimar, Germany",
    nationality: "Indian",
    address: "Ernst-Thälmann-Straße 19, 99423 Weimar, Germany",
    availability: "Open to full-time roles and freelance collaborations",
    about:
      "Full-stack developer with an M.Sc. in Digital Engineering from Bauhaus University Weimar and a civil engineering foundation. Highly adaptive and a fast learner who quickly gets up to speed with new technologies, tools, and fields. Blends analytical thinking with modern full-stack tooling to ship software, websites, and mobile apps that feel polished and intuitive.",
    languages: [
      { name: "Gujarati", level: "Native" },
      { name: "English", level: "C1" },
      { name: "German", level: "B2" },
    ],
    socials: [
      { label: "Email", url: `mailto:${shared.email}` },
      { label: "Phone", url: "tel:+4915734109519" },
      { label: "CV (English)", ...cvEn },
      { label: "Lebenslauf (Deutsch)", ...cvDe },
    ],
  },
  hero: {
    base: "Current base",
    nationality: "Nationality",
    availability: "Availability",
    languages: "Languages",
    sceneAlt:
      "Low-poly 3D model of Theaterplatz in Weimar on a floating island: the Deutsches Nationaltheater with the Goethe-Schiller Monument in front, with the WordFever, PromptVault and Mithai Match app icons hovering above",
    sceneHint: "Click an app icon to open it",
    sceneCredit: "Theaterplatz, Weimar · map data © OpenStreetMap contributors",
  },
  about: {
    eyebrow: "Profile",
    title: "Bridging physical and digital experiences",
    paragraphs: [
      "I hold an M.Sc. in Digital Engineering from Bauhaus University Weimar and build across the stack: software, websites, and mobile apps. My journey began in civil engineering, which sharpened my systems thinking and project planning. Today, I channel that mindset into full-stack development, pairing clean UI foundations with solid backend logic, motion, accessibility, and reliable delivery.",
      "I adapt quickly and pick up new tools and fields fast, whether that is machine learning for my thesis, energy-market data at E.MAGIS, or front-office work in hotels. Alongside that, I build my own products as the founder of Indi-Techs, prototype ideas in React and React Native, and experiment with visual storytelling using Three.js, GSAP, and modern CSS.",
    ],
  },
  education: {
    eyebrow: "Education",
    title: "Education",
    visitProgram: "Visit program",
    entries: [
      {
        degree: "M.Sc. Digital Engineering",
        institution: "Bauhaus University Weimar",
        timeframe: "2022 - 2026",
        location: "Weimar, Germany",
        link: "https://www.uni-weimar.de/",
        details:
          "Graduated in August 2026. Studied software engineering, data-driven systems, machine learning, and computer vision.",
        certificates: [
          { label: "View master's degree certificate", url: degreeCert },
          { label: "View graduation confirmation", url: gradConfirmation },
        ],
      },
      {
        degree: "B.E. Civil Engineering",
        institution: "Babaria Institute of Technology",
        timeframe: "2016 - 2020",
        location: "Vadodara, India",
        link: "https://bitseducampus.org/",
        details: "Laid the foundation for structural analysis, project planning, and problem solving.",
      },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: "Professional experience",
    entries: [
      {
        role: "Receptionist",
        company: "DORMERO Hotel Weimar",
        timeframe: "Aug 2026 - Present",
        location: "Weimar, Germany",
        current: true,
        highlights: [
          "Handle check-in and check-out at the 95-room hotel and act as the point of contact for national and international guests.",
          "Manage reservations, guest requests, and phone enquiries.",
          "Take care of billing and cash reconciliation.",
        ],
      },
      {
        role: "Intern",
        company: "E.MAGIS GmbH",
        timeframe: "Feb 2026 - Apr 2026",
        location: "Weimar, Germany",
        highlights: [
          "Created charts forecasting gas and electricity prices and sent them to the designated customers.",
          "Retrieved data from the company server and filled it into Excel sheets for analysis and reporting.",
          "Sent payment reminders and customer information through the company software and by post.",
        ],
      },
      {
        role: "Master's Thesis: Engineering Drawing Processing",
        company: "Liedtke & Partner Patentanwälte",
        timeframe: "Sep 2025 - Jan 2026",
        location: "Erfurt, Germany",
        highlights: [
          "Wrote a comparative study of classical and machine learning approaches, developing a pipeline that produces detailed line drawings of mechanical components from their color imagery.",
          "Experimented with Python, OpenCV, and pretrained vision models to detect edges, refine contours, and suppress noise.",
          "Iterated on model selection and post-processing to balance engineering precision with visual clarity.",
        ],
      },
      {
        role: "Founder",
        company: "Indi-Techs",
        timeframe: "2025 - Present",
        location: "Weimar, Germany",
        highlights: [
          "Founded an independent apps studio building focused, practical mobile and web apps rather than feature-bloated ones.",
          "Launched PromptVault, an AI prompt gallery for discovering and sharing AI-generated image prompts, live on Google Play. WordFever, a competitive word-chaining game in English, German, Gujarati, and Hindi, is in review, and the puzzle game Mithai Match is coming soon.",
          "Own product direction, design, and development end-to-end, prioritising speed, privacy, and accessibility.",
        ],
      },
      {
        role: "Research & Marketing Assistant",
        company: "Jens Wittig Christian",
        timeframe: "Dec 2023 - Aug 2025",
        highlights: [
          "Researched and collected data on art galleries around the world and organised it for outreach.",
          "Supported day-to-day marketing activities.",
          "Proposed new marketing ideas and approaches to widen reach.",
        ],
      },
      {
        role: "Front Desk Associate",
        company: "Boutique-Hotel Amalienhof",
        timeframe: "Aug 2023 - Aug 2025",
        location: "Weimar, Germany",
        highlights: [
          "Delivered warm, attentive guest relations while coordinating daily reception operations.",
          "Maintained hotel IT equipment, ensuring reliable connectivity and smooth check-in workflows.",
        ],
      },
    ],
  },
  projects: {
    eyebrow: "Projects",
    title: "Selected projects",
    openInNewTab: "opens in a new tab",
    appsTitle: "My apps",
    appsIntro: "Apps I build and publish under Indi-Techs. Tap an icon to open the app's page.",
    logoComingSoon: "Logo coming soon",
    apps: [
      { name: "WordFever", status: "In review", url: `${appBase}/wordfewer/`, icon: appIcons.wordfever },
      { name: "PromptVault", status: "Live on Google Play", url: `${appBase}/promptvault/`, icon: appIcons.promptvault },
      { name: "Mithai Match", status: "Coming soon", url: `${appBase}/mithaimatch/`, icon: appIcons.mithai },
    ],
    entries: [
      {
        name: "SAMP Events",
        timeframe: "2025",
        description:
          "Booking and planning platform for an event company in Germany specialising in multicultural festivals, concerts, and celebrations, from Diwali nights to Oktoberfest, with corporate and private event enquiries built in.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: projectLinks.samp,
      },
      {
        name: "Viro Ke Vir Indian Party",
        timeframe: "2025",
        description:
          "Official bilingual (English/Hindi) website for a registered political party in Gujarat, India, covering its ideology, campaigns, team, and news across About, Media, and Events sections.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: projectLinks.viro,
      },
      {
        name: "Indi-Techs",
        timeframe: "2025 - Present",
        description:
          "Studio site for Indi-Techs, my independent apps studio, showcasing WordFever, PromptVault, and Mithai Match, and the studio's philosophy of shipping fast, focused, privacy-first apps.",
        tech: ["React Native", "Next.js"],
        link: projectLinks.indi,
      },
    ],
  },
  skills: {
    eyebrow: "Skills",
    title: "Technical stack",
    groups: [
      { title: "Frontend", items: techSkills.frontend },
      { title: "Mobile", items: techSkills.mobile },
      { title: "Backend & Software", items: techSkills.backend },
      { title: "Design & Product", items: ["Figma", "Web design", "Locofy", "WordPress"] },
      { title: "Engineering Tools", items: techSkills.tools },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's collaborate",
    intro:
      "I am excited about opportunities that blend thoughtful design with technical depth. If you have a role, project, or collaboration in mind, feel free to reach out.",
    email: "Email",
    phone: "Phone",
    address: "Address",
  },
  footer: { copyright: "Copyright", crafted: "Crafted with Next.js, TypeScript and Tailwind CSS" },
};

const de: Content = {
  meta: {
    title: "Tirthkumar Bodar | Portfolio",
    description:
      "Full-Stack-Entwickler mit M.Sc. in Digital Engineering – Software, Websites und Mobile Apps.",
  },
  nav: {
    about: "Über mich",
    education: "Ausbildung",
    experience: "Erfahrung",
    projects: "Projekte",
    skills: "Kenntnisse",
    contact: "Kontakt",
    openMenu: "Navigation öffnen",
    closeMenu: "Navigation schließen",
    switchLanguage: "English version",
  },
  profile: {
    ...shared,
    tagline: "Full-Stack-Entwickler · M.Sc. Digital Engineering",
    location: "Weimar, Deutschland",
    nationality: "Indisch",
    address: "Ernst-Thälmann-Straße 19, 99423 Weimar, Deutschland",
    availability: "Offen für Festanstellungen und freiberufliche Projekte",
    about:
      "Full-Stack-Entwickler mit einem M.Sc. in Digital Engineering der Bauhaus-Universität Weimar und einem Hintergrund im Bauingenieurwesen. Sehr anpassungsfähig und lernt schnell: arbeitet sich zügig in neue Technologien, Werkzeuge und Fachgebiete ein. Verbindet analytisches Denken mit modernem Full-Stack-Tooling, um Software, Websites und Mobile Apps zu entwickeln, die durchdacht und intuitiv sind.",
    languages: [
      { name: "Gujarati", level: "Muttersprache" },
      { name: "Englisch", level: "C1" },
      { name: "Deutsch", level: "B2" },
    ],
    socials: [
      { label: "E-Mail", url: `mailto:${shared.email}` },
      { label: "Telefon", url: "tel:+4915734109519" },
      { label: "Lebenslauf (Deutsch)", ...cvDe },
      { label: "CV (English)", ...cvEn },
    ],
  },
  hero: {
    base: "Wohnort",
    nationality: "Staatsangehörigkeit",
    availability: "Verfügbarkeit",
    languages: "Sprachen",
    sceneAlt:
      "Low-Poly-3D-Modell des Weimarer Theaterplatzes auf einer schwebenden Insel: das Deutsche Nationaltheater mit dem Goethe-Schiller-Denkmal davor, darüber die App-Icons von WordFever, PromptVault und Mithai Match",
    sceneHint: "Klicken Sie auf ein App-Icon, um es zu öffnen",
    sceneCredit: "Theaterplatz, Weimar · Kartendaten © OpenStreetMap-Mitwirkende",
  },
  about: {
    eyebrow: "Profil",
    title: "Brücken zwischen physischer und digitaler Welt",
    paragraphs: [
      "Ich habe meinen M.Sc. in Digital Engineering an der Bauhaus-Universität Weimar abgeschlossen und entwickle über den gesamten Stack: Software, Websites und Mobile Apps. Angefangen habe ich im Bauingenieurwesen, das mein Systemdenken und meine Projektplanung geschärft hat. Heute übertrage ich diese Denkweise auf die Full-Stack-Entwicklung und verbinde saubere UI-Grundlagen mit solider Backend-Logik, Animation, Barrierefreiheit und zuverlässiger Umsetzung.",
      "Ich passe mich schnell an und arbeite mich zügig in neue Werkzeuge und Fachgebiete ein – ob Machine Learning in meiner Masterarbeit, Energiemarktdaten bei E.MAGIS oder Front-Office-Arbeit im Hotel. Daneben entwickle ich als Gründer von Indi-Techs eigene Produkte, baue Prototypen mit React und React Native und experimentiere mit visuellem Storytelling mit Three.js, GSAP und modernem CSS.",
    ],
  },
  education: {
    eyebrow: "Ausbildung",
    title: "Ausbildung",
    visitProgram: "Zur Hochschule",
    entries: [
      {
        degree: "M.Sc. Digital Engineering",
        institution: "Bauhaus-Universität Weimar",
        timeframe: "2022 - 2026",
        location: "Weimar, Deutschland",
        link: "https://www.uni-weimar.de/",
        details:
          "Abschluss im August 2026. Schwerpunkte: Software Engineering, datengetriebene Systeme, Machine Learning und Computer Vision.",
        certificates: [
          { label: "Masterurkunde ansehen", url: degreeCert },
          { label: "Bestätigung des Masterabschlusses ansehen", url: gradConfirmation },
        ],
      },
      {
        degree: "B.E. Civil Engineering (Bauingenieurwesen)",
        institution: "Babaria Institute of Technology",
        timeframe: "2016 - 2020",
        location: "Vadodara, Indien",
        link: "https://bitseducampus.org/",
        details: "Grundlagen in Tragwerksanalyse, Projektplanung und Problemlösung.",
      },
    ],
  },
  experience: {
    eyebrow: "Erfahrung",
    title: "Berufserfahrung",
    entries: [
      {
        role: "Rezeptionist",
        company: "DORMERO Hotel Weimar",
        timeframe: "Aug. 2026 - heute",
        location: "Weimar, Deutschland",
        current: true,
        highlights: [
          "Check-in und Check-out im Haus mit 95 Zimmern sowie Ansprechpartner für nationale und internationale Gäste.",
          "Bearbeitung von Reservierungen, Gästeanfragen und Telefonaten.",
          "Rechnungsstellung und Kassenabrechnung.",
        ],
      },
      {
        role: "Praktikant",
        company: "E.MAGIS GmbH",
        timeframe: "Feb. 2026 - Apr. 2026",
        location: "Weimar, Deutschland",
        highlights: [
          "Erstellung von Diagrammen zur Preisprognose für Gas und Strom und Versand an die zuständigen Kunden.",
          "Abruf von Daten vom Unternehmensserver und Übertragung in Excel-Tabellen für Auswertung und Reporting.",
          "Versand von Mahnungen und Kundeninformationen über die Unternehmenssoftware und per Post.",
        ],
      },
      {
        role: "Masterarbeit: Engineering Drawing Processing",
        company: "Liedtke & Partner Patentanwälte",
        timeframe: "Sep. 2025 - Jan. 2026",
        location: "Erfurt, Deutschland",
        highlights: [
          "Vergleichende Studie klassischer und Machine-Learning-Ansätze mit einer Pipeline, die aus Farbbildern detaillierte Strichzeichnungen mechanischer Bauteile erzeugt.",
          "Einsatz von Python, OpenCV und vortrainierten Vision-Modellen zur Kantenerkennung, Konturverfeinerung und Rauschunterdrückung.",
          "Iterative Modellauswahl und Nachbearbeitung, um technische Präzision und visuelle Klarheit in Einklang zu bringen.",
        ],
      },
      {
        role: "Gründer",
        company: "Indi-Techs",
        timeframe: "2025 - heute",
        location: "Weimar, Deutschland",
        highlights: [
          "Gründung eines unabhängigen App-Studios für fokussierte, praxisnahe Mobile- und Web-Apps statt überladener Produkte.",
          "Veröffentlicht: PromptVault, eine Galerie zum Entdecken und Teilen von KI-Bildprompts, live bei Google Play. WordFever, ein Wortketten-Spiel auf Englisch, Deutsch, Gujarati und Hindi, ist in Prüfung; das Puzzlespiel Mithai Match erscheint demnächst.",
          "Verantwortung für Produktausrichtung, Design und Entwicklung von Anfang bis Ende – mit Fokus auf Geschwindigkeit, Datenschutz und Barrierefreiheit.",
        ],
      },
      {
        role: "Assistent Recherche & Marketing",
        company: "Jens Wittig Christian",
        timeframe: "Dez. 2023 - Aug. 2025",
        highlights: [
          "Recherche und Erfassung von Daten zu Kunstgalerien weltweit, aufbereitet für die Kontaktaufnahme.",
          "Unterstützung bei laufenden Marketingaktivitäten.",
          "Entwicklung neuer Marketingideen und -ansätze für mehr Reichweite.",
        ],
      },
      {
        role: "Empfangsmitarbeiter",
        company: "Boutique-Hotel Amalienhof",
        timeframe: "Aug. 2023 - Aug. 2025",
        location: "Weimar, Deutschland",
        highlights: [
          "Herzliche, aufmerksame Gästebetreuung und Koordination des täglichen Empfangsbetriebs.",
          "Betreuung der Hotel-IT für zuverlässige Verbindungen und reibungslose Check-in-Abläufe.",
        ],
      },
    ],
  },
  projects: {
    eyebrow: "Projekte",
    title: "Ausgewählte Projekte",
    openInNewTab: "öffnet in einem neuen Tab",
    appsTitle: "Meine Apps",
    appsIntro: "Apps, die ich unter Indi-Techs entwickle und veröffentliche. Tippen Sie auf ein Icon, um die Seite der App zu öffnen.",
    logoComingSoon: "Logo folgt",
    apps: [
      { name: "WordFever", status: "In Prüfung", url: `${appBase}/wordfewer/`, icon: appIcons.wordfever },
      { name: "PromptVault", status: "Live bei Google Play", url: `${appBase}/promptvault/`, icon: appIcons.promptvault },
      { name: "Mithai Match", status: "Demnächst", url: `${appBase}/mithaimatch/`, icon: appIcons.mithai },
    ],
    entries: [
      {
        name: "SAMP Events",
        timeframe: "2025",
        description:
          "Buchungs- und Planungsplattform für einen Veranstalter in Deutschland, spezialisiert auf multikulturelle Festivals, Konzerte und Feiern – von Diwali-Nächten bis zum Oktoberfest – mit integrierten Anfragen für Firmen- und Privatevents.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: projectLinks.samp,
      },
      {
        name: "Viro Ke Vir Indian Party",
        timeframe: "2025",
        description:
          "Offizielle zweisprachige Website (Englisch/Hindi) einer registrierten politischen Partei in Gujarat, Indien, mit Ideologie, Kampagnen, Team und News in den Bereichen Über uns, Medien und Events.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: projectLinks.viro,
      },
      {
        name: "Indi-Techs",
        timeframe: "2025 - heute",
        description:
          "Website meines unabhängigen App-Studios Indi-Techs mit WordFever, PromptVault und Mithai Match sowie der Philosophie des Studios: schnelle, fokussierte Apps mit Datenschutz an erster Stelle.",
        tech: ["React Native", "Next.js"],
        link: projectLinks.indi,
      },
    ],
  },
  skills: {
    eyebrow: "Kenntnisse",
    title: "Technologien",
    groups: [
      { title: "Frontend", items: techSkills.frontend },
      { title: "Mobile", items: techSkills.mobile },
      { title: "Backend & Software", items: techSkills.backend },
      { title: "Design & Produkt", items: ["Figma", "Webdesign", "Locofy", "WordPress"] },
      { title: "Engineering-Tools", items: techSkills.tools },
    ],
  },
  contact: {
    eyebrow: "Kontakt",
    title: "Lassen Sie uns zusammenarbeiten",
    intro:
      "Ich freue mich über Möglichkeiten, die durchdachtes Design mit technischer Tiefe verbinden. Wenn Sie eine Stelle, ein Projekt oder eine Zusammenarbeit im Sinn haben, melden Sie sich gerne.",
    email: "E-Mail",
    phone: "Telefon",
    address: "Adresse",
  },
  footer: { copyright: "Copyright", crafted: "Entwickelt mit Next.js, TypeScript und Tailwind CSS" },
};

const content: Record<Locale, Content> = { en, de };

export function getContent(locale: Locale): Content {
  return content[locale];
}
