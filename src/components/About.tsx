import { useTranslation } from "react-i18next";
import { GraduationCap, BookOpen } from "lucide-react";
import FadeIn from "./FadeIn";

export default function About() {
  const { t } = useTranslation();

  const educationItems = [
    {
      icon: BookOpen,
      name: t("about.edu_highschool_name"),
      program: t("about.edu_highschool_program"),
      years: t("about.edu_highschool_years"),
      gpa: t("about.edu_highschool_gpa"),
    },
    {
      icon: GraduationCap,
      name: t("about.edu_university_name"),
      program: t("about.edu_university_program"),
      years: t("about.edu_university_years"),
      gpa: t("about.edu_university_gpa"),
    },
  ];

  return (
    <div className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="section-title">{t("about.section_title")}</h2>
            <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-3" />
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Bio */}
          <FadeIn delay={0.1} direction="left">
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base transition-colors duration-300">
              {t("about.bio")}
            </p>
          </FadeIn>

          {/* Education */}
          <FadeIn delay={0.2} direction="right">
            <h3 className="text-slate-900 dark:text-white font-semibold text-lg mb-4 transition-colors duration-300">
              {t("about.education_title")}
            </h3>
            <div className="flex flex-col gap-4">
              {educationItems.map((edu, i) => {
                const Icon = edu.icon;
                return (
                  <div
                    key={i}
                    className="bg-white dark:bg-surface rounded-2xl p-5 border border-slate-200 dark:border-white/10 hover:border-primary/30 dark:hover:border-primary/30 transition-colors shadow-sm dark:shadow-none"
                  >
                    <div className="flex gap-3 items-start">
                      <div className="mt-0.5 w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0">
                        <Icon size={18} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-slate-900 dark:text-white font-semibold text-sm leading-snug transition-colors duration-300">
                          {edu.name}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 text-sm mt-1 transition-colors duration-300">
                          {edu.program}
                        </p>
                        <div className="flex gap-3 mt-2 text-xs text-slate-500">
                          <span>{edu.years}</span>
                          <span className="text-primary font-medium">
                            {edu.gpa}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
