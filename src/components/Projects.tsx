import { useTranslation } from "react-i18next";
import { useState } from "react";
import { PROJECTS } from "../data/projects";
import ProjectCard from "./ProjectCard";
import FadeIn from "./FadeIn";
import type { Project } from "../types";
import ProjectDetailModal from "./ProjectDetailModal";

export default function Projects() {
  const { t } = useTranslation();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <div className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="section-title">{t("projects.section_title")}</h2>
              <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-3" />
            </div>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-6">
            {PROJECTS.map((project, i) => (
              <FadeIn key={project.id} delay={i * 0.1} direction="up">
                <ProjectCard
                  project={project}
                  onViewDetail={(picked) => setSelectedProject(picked)}
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
