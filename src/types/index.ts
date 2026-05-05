export interface Project {
  id: string;
  titleKey: string;
  descriptionKey: string;
  detailsKey: string;
  highlightsKeys: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  thumbnail?: string;      // path in public/ e.g. "/thumbnails/smart-dorm.png"
  gradientFrom: string;    // tailwind gradient color
  gradientTo: string;
  icon: string;            // emoji or short label shown on placeholder
}

export interface SkillGroup {
  categoryKey: string;
  items: string[];
}
