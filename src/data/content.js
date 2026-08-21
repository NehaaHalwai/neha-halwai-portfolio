export const profile = {
  name: "Neha Halwai",
  role: "Full-Stack Developer",
  location: "Pune, Maharashtra",
  email: "nehahalwai75@gmail.com",
  linkedin: "https://linkedin.com/in/neha-halwai",
  github: "https://github.com/NehaaHalwai",
  resumeFile: "/Neha_Halwai_Resume.pdf",
};

export const heroLines = [
  { cmd: "whoami", out: "neha_halwai — full-stack developer, pune" },
  { cmd: "cat focus.txt", out: "react · next.js · node.js · express · mysql / mongodb" },
  { cmd: "status --current", out: "shipping production LMS + CMS @ PHN Technology" },
];

export const stats = [
  { label: "Years shipping code", value: "1.5+" },
  { label: "Live production platforms", value: "2" },
  { label: "ML model accuracy", value: "90%+" },
  { label: "User roles secured", value: "6" },
];

export const traits = [
  { title: "Problem Solver", desc: "Breaks down messy requirements into shippable pieces." },
  { title: "Team Player", desc: "Thrives in sprint planning, standups, and code review." },
  { title: "Detail Oriented", desc: "Cares about the edge case as much as the happy path." },
  { title: "Fast Learner", desc: "Picked up FastAPI + ML tooling outside the day job." },
];

export const skillGroups = [
  {
    file: "languages.json",
    items: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL", "Java", "HTML5 / CSS3"],
  },
  {
    file: "frontend.json",
    items: ["React.js", "Next.js", "Redux", "Tailwind CSS", "Responsive UI"],
  },
  {
    file: "backend.json",
    items: ["Node.js", "Express.js", "FastAPI", "REST API Design", "JWT Auth", "Middleware"],
  },
  {
    file: "data.json",
    items: ["MySQL", "MongoDB", "Mongoose ODM"],
  },
  {
    file: "tooling.json",
    items: ["Docker", "Git / GitHub", "Postman", "Vercel", "Agile / SDLC"],
  },
  {
    file: "ml.json",
    items: ["TensorFlow", "Scikit-learn", "OpenCV", "MediaPipe"],
  },
];

// Core stack — the tools used daily, shown large in the Skills section.
export const coreSkills = [
  { name: "React", icon: "SiReact", color: "#61DAFB" },
  { name: "Next.js", icon: "SiNextdotjs", color: "#FFFFFF" },
  { name: "Node.js", icon: "SiNodedotjs", color: "#5FA04E" },
  { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
  { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
  { name: "MySQL", icon: "SiMysql", color: "#4479A1" },
  { name: "Express", icon: "SiExpress", color: "#FFFFFF" },
  { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#38BDF8" },
];

// Everything else — shown as a smaller supporting row.
export const secondarySkills = [
  { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
  { name: "Python", icon: "SiPython", color: "#3776AB" },
  { name: "Redux", icon: "SiRedux", color: "#764ABC" },
  { name: "FastAPI", icon: "SiFastapi", color: "#009688" },
  { name: "JWT", icon: "SiJsonwebtokens", color: "#FB015B" },
  { name: "Docker", icon: "SiDocker", color: "#2496ED" },
  { name: "Git", icon: "SiGit", color: "#F05032" },
  { name: "GitHub", icon: "SiGithub", color: "#FFFFFF" },
  { name: "Postman", icon: "SiPostman", color: "#FF6C37" },
  { name: "Vercel", icon: "SiVercel", color: "#FFFFFF" },
  { name: "Mongoose", icon: "SiMongoose", color: "#F04D35" },
  { name: "TensorFlow", icon: "SiTensorflow", color: "#FF6F00" },
  { name: "Scikit-learn", icon: "SiScikitlearn", color: "#F7931E" },
  { name: "OpenCV", icon: "SiOpencv", color: "#5C3EE8" },
  { name: "MediaPipe", icon: "SiMediapipe", color: "#0097A7" },
  { name: "HTML5", icon: "SiHtml5", color: "#E34F26" },
  { name: "CSS", icon: "SiCss", color: "#663399" },
  { name: "Java", icon: "SiOpenjdk", color: "#EA2D2E" },
];


export const experience = [
  {
    company: "PHN Technology Pvt. Ltd.",
    role: "Associate Software Developer",
    period: "Dec 2024 — Jun 2026",
    location: "Pune · Remote-friendly",
    commits: [
      "built LMS platform with course creation, enrollment, progress tracking & assessments",
      "shipped multi-role CMS with independently scoped Admin, Instructor, Student dashboards",
      "feat: JWT auth + role-based access control across both platforms",
      "wired REST APIs securing access for every user type",
      "chore: containerized services with Docker for consistent deploys",
      "refactor: state management with Redux, UI polish with Tailwind CSS",
    ],
  },
];

export const projects = [
  {
    name: "LMS Platform",
    tag: "Live",
    description:
      "Production learning management system used for real course delivery — enrollment, content, assessments, and progress tracking behind role-based access.",
    stack: ["Next.js", "Node.js", "Express.js", "MySQL", "JWT", "Docker"],
    live: "https://lms.phntechnology.com",
    github: "https://github.com/NehaaHalwai",
  },
  {
    name: "Programs CMS",
    tag: "Live",
    description:
      "Multi-dashboard content platform with three independently scoped roles — Admin, Instructor, Student — each with tailored permissions and workflows.",
    stack: ["React.js", "Node.js", "MongoDB", "Redux", "JWT"],
    live: "https://phntechnology.com/programs",
    github: "https://github.com/NehaaHalwai",
  },
  {
    name: "PCOS WellScan",
    tag: "ML",
    description:
      "ML pipeline predicting PCOS from sonographic images and health data — a CNN plus logistic regression model reaching 90%+ accuracy, served through FastAPI.",
    stack: ["Python", "FastAPI", "TensorFlow", "OpenCV", "MediaPipe"],
    live: null,
    github: "https://github.com/NehaaHalwai",
  },
];

export const education = {
  degree: "B.Tech, Computer Science & Engineering",
  school: "SITCOE, Ichalkaranji",
  period: "2021 — 2025",
  detail: "CGPA 8.78",
};

export const achievements = [
  "Smart India Hackathon — built a tourism management web app under a 36-hour deadline with a cross-functional team",
  "DIPEX Exhibition — presented an AI-powered news publishing platform to an industry panel of judges",
];
