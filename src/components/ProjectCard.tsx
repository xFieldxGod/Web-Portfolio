import { useTranslation } from "react-i18next";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "../types";

interface Props {
  project: Project;
  onViewDetail: (project: Project) => void;
}

export default function ProjectCard({ project, onViewDetail }: Props) {
  const { t } = useTranslation();

  return (
    <div className="bg-white dark:bg-surface rounded-2xl border border-slate-200 dark:border-white/10 hover:border-primary/30 dark:hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-sm dark:shadow-none hover:shadow-primary/10 flex flex-col h-full overflow-hidden">
      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden flex-shrink-0">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={t(project.titleKey)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${project.gradientFrom} 0%, ${project.gradientTo} 100%)`,
            }}
          >
            {/* Grid pattern overlay */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg,transparent,transparent 24px,rgba(255,255,255,.3) 24px,rgba(255,255,255,.3) 25px),repeating-linear-gradient(90deg,transparent,transparent 24px,rgba(255,255,255,.3) 24px,rgba(255,255,255,.3) 25px)",
              }}
            />
            <span className="text-5xl relative z-10 drop-shadow-lg select-none">
              {project.icon}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-3 leading-snug transition-colors duration-300">
          {t(project.titleKey)}
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-5 flex-1 transition-colors duration-300">
          {t(project.descriptionKey)}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-medium border border-slate-200 dark:border-white/10 transition-colors duration-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 pt-4 border-t border-slate-200 dark:border-white/10 transition-colors duration-300">
          <button
            type="button"
            onClick={() => onViewDetail(project)}
            className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {t("projects.view_detail")}
          </button>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <FaGithub size={16} />
              {t("projects.github_link")}
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-primary hover:text-primary-300 transition-colors"
            >
              <ExternalLink size={16} />
              {t("projects.live_link")}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
