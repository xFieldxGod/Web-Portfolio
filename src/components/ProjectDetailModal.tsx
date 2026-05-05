import { useTranslation } from "react-i18next";
import { ExternalLink, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "../types";

interface Props {
  project: Project;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: Props) {
  const { t } = useTranslation();

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm p-4 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-surface border border-slate-200 dark:border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-white/95 dark:bg-surface/95 backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
              {t(project.titleKey)}
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              aria-label={t("projects.close_detail")}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="p-6">
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
            {t(project.detailsKey)}
          </p>

          <div className="mb-6">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
              {t("projects.highlights")}
            </h4>
            <ul className="space-y-2">
              {project.highlightsKeys.map((key) => (
                <li key={key} className="text-slate-700 dark:text-slate-300 flex gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{t(key)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
              {t("projects.tech_stack")}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium border border-slate-200 dark:border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary-600 transition-colors"
              >
                <ExternalLink size={16} />
                {t("projects.live_link")}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
