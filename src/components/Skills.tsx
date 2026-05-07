import { useTranslation } from "react-i18next";
import { SKILL_GROUPS } from "../data/projects";
import FadeIn from "./FadeIn";
import type { IconType } from "react-icons";
import {
  SiPython, SiJavascript, SiTypescript,
  SiCplusplus, SiHtml5,
  SiReact, SiNextdotjs, SiVite, SiTailwindcss, SiFramer, SiI18Next,
  SiNodedotjs, SiExpress, SiFlutter, SiFirebase,
  SiPostgresql, SiMysql, SiMongodb, SiDocker, SiVercel, SiJupyter,
  SiGit, SiGithub, SiArduino, SiPostman, SiFigma, SiEslint,
} from "react-icons/si";
import { FaJava, FaDatabase } from "react-icons/fa";
import { TbLetterC } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

const SKILL_ICONS: Record<string, { Icon: IconType; color: string }> = {
  Python:           { Icon: SiPython,          color: "#3776AB" },
  JavaScript:       { Icon: SiJavascript,       color: "#F7DF1E" },
  TypeScript:       { Icon: SiTypescript,       color: "#3178C6" },
  Java:             { Icon: FaJava,             color: "#ED8B00" },
  C:                { Icon: TbLetterC,          color: "#A8B9CC" },
  "C++":            { Icon: SiCplusplus,        color: "#00599C" },
  SQL:              { Icon: FaDatabase,         color: "#336791" },
  "HTML/CSS":       { Icon: SiHtml5,            color: "#E34F26" },
  React:            { Icon: SiReact,            color: "#61DAFB" },
  "Next.js":        { Icon: SiNextdotjs,        color: "#FFFFFF" },
  Vite:             { Icon: SiVite,             color: "#646CFF" },
  "Tailwind CSS":   { Icon: SiTailwindcss,      color: "#06B6D4" },
  "Framer Motion":  { Icon: SiFramer,           color: "#FFFFFF" },
  i18next:          { Icon: SiI18Next,          color: "#26A69A" },
  "Node.js":        { Icon: SiNodedotjs,        color: "#339933" },
  Express:          { Icon: SiExpress,          color: "#FFFFFF" },
  Flutter:          { Icon: SiFlutter,          color: "#02569B" },
  Firebase:         { Icon: SiFirebase,         color: "#FFCA28" },
  PostgreSQL:       { Icon: SiPostgresql,       color: "#336791" },
  MySQL:            { Icon: SiMysql,            color: "#4479A1" },
  MongoDB:          { Icon: SiMongodb,          color: "#47A248" },
  Docker:           { Icon: SiDocker,           color: "#2496ED" },
  Vercel:           { Icon: SiVercel,           color: "#FFFFFF" },
  "Jupyter Notebook": { Icon: SiJupyter,        color: "#F37626" },
  Git:              { Icon: SiGit,              color: "#F05032" },
  GitHub:           { Icon: SiGithub,           color: "#FFFFFF" },
  "VS Code":        { Icon: VscVscode,          color: "#007ACC" },
  Arduino:          { Icon: SiArduino,          color: "#00979D" },
  Postman:          { Icon: SiPostman,          color: "#FF6C37" },
  Figma:            { Icon: SiFigma,            color: "#F24E1E" },
  ESLint:           { Icon: SiEslint,           color: "#4B32C3" },
};

export default function Skills() {
  const { t } = useTranslation();

  return (
    <div className="py-20 px-6 bg-slate-100/50 dark:bg-surface/30 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="section-title">{t("skills.section_title")}</h2>
            <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-3" />
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, i) => (
            <FadeIn key={group.categoryKey} delay={i * 0.1} direction="up">
              <div className="bg-white dark:bg-surface rounded-2xl p-6 border border-slate-200 dark:border-white/10 hover:border-primary/30 dark:hover:border-primary/30 transition-colors h-full shadow-sm dark:shadow-none">
                <h3 className="text-slate-900 dark:text-white font-semibold text-sm uppercase tracking-wider mb-4 transition-colors duration-300">
                  {t(group.categoryKey)}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const entry = SKILL_ICONS[skill];
                    return (
                      <span
                        key={skill}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 dark:bg-primary/15 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium border border-primary/20 hover:bg-primary/20 dark:hover:bg-primary/25 transition-colors"
                      >
                        {entry && (
                          <entry.Icon
                            size={14}
                            style={{ color: entry.color, flexShrink: 0 }}
                          />
                        )}
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
