import type { Project, SkillGroup } from "../types";

export const PROJECTS: Project[] = [
  {
    id: "smart-dorm",
    titleKey: "projects.smartDorm.title",
    descriptionKey: "projects.smartDorm.description",
    detailsKey: "projects.smartDorm.details",
    highlightsKeys: [
      "projects.smartDorm.highlights.0",
      "projects.smartDorm.highlights.1",
      "projects.smartDorm.highlights.2",
    ],
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/xFieldxGod/Smart-dorm",
    liveUrl: "https://smart-dorm-app.netlify.app",
    thumbnail: "/thumbnails/smart-dorm.png",
    gradientFrom: "#1D4ED8",
    gradientTo: "#0F172A",
    icon: "🏠",
  },
  {
    id: "detect-plate",
    titleKey: "projects.detectPlate.title",
    descriptionKey: "projects.detectPlate.description",
    detailsKey: "projects.detectPlate.details",
    highlightsKeys: [
      "projects.detectPlate.highlights.0",
      "projects.detectPlate.highlights.1",
      "projects.detectPlate.highlights.2",
    ],
    techStack: ["Python", "YOLOv8", "EasyOCR", "OpenCV"],
    githubUrl: "https://github.com/xFieldxGod/Detect_Plate",
    thumbnail: "/thumbnails/detect-plate.png",
    gradientFrom: "#065F46",
    gradientTo: "#0F172A",
    icon: "🚗",
  },
  {
    id: "auto-grader",
    titleKey: "projects.autoGrader.title",
    descriptionKey: "projects.autoGrader.description",
    detailsKey: "projects.autoGrader.details",
    highlightsKeys: [
      "projects.autoGrader.highlights.0",
      "projects.autoGrader.highlights.1",
      "projects.autoGrader.highlights.2",
    ],
    techStack: ["Python", "Gmail API", "Google Sheets API", "ReportLab"],
    githubUrl: "https://github.com/xFieldxGod/auto_grader",
    thumbnail: "/thumbnails/auto-grader.png",
    gradientFrom: "#7C3AED",
    gradientTo: "#0F172A",
    icon: "📊",
  },
  {
    id: "queue-bad",
    titleKey: "projects.queueBad.title",
    descriptionKey: "projects.queueBad.description",
    detailsKey: "projects.queueBad.details",
    highlightsKeys: [
      "projects.queueBad.highlights.0",
      "projects.queueBad.highlights.1",
      "projects.queueBad.highlights.2",
    ],
    techStack: ["Vanilla JS", "HTML/CSS", "Supabase", "QR Code API"],
    githubUrl: "https://github.com/xFieldxGod/QueueBad",
    liveUrl: "https://xfieldxgod.github.io/QueueBad/",
    thumbnail: "/thumbnails/queue-bad.png",
    gradientFrom: "#B45309",
    gradientTo: "#0F172A",
    icon: "🎫",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    categoryKey: "skills.languages",
    items: ["Python", "JavaScript", "TypeScript", "Java", "C", "C++", "SQL", "HTML/CSS"],
  },
  {
    categoryKey: "skills.frontend",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "Framer Motion", "i18next"],
  },
  {
    categoryKey: "skills.backend",
    items: ["Node.js", "Express", "Flutter", "Firebase"],
  },
  {
    categoryKey: "skills.devops",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "Vercel"],
  },
  {
    categoryKey: "skills.tools",
    items: ["Git", "GitHub", "VS Code", "Arduino", "Postman", "Figma", "Jupyter Notebook", "ESLint"],
  },
];
