import { useTranslation } from "react-i18next";
import { FaGithub, FaPhone } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import FadeIn from "./FadeIn";

export default function Contact() {
  const { t } = useTranslation();

  const items = [
    {
      icon: SiGmail,
      label: t("contact.email_label"),
      value: "xFieldxGod@gmail.com",
      href: "mailto:xFieldxGod@gmail.com",
    },
    {
      icon: FaGithub,
      label: t("contact.github_label"),
      value: "github.com/xFieldxGod",
      href: "https://github.com/xFieldxGod",
    },
    {
      icon: FaPhone,
      label: t("contact.phone_label"),
      value: "062-416-6583",
      href: "tel:0624166583",
    },
  ];

  return (
    <div className="py-20 px-6 bg-slate-100/50 dark:bg-surface/30 transition-colors duration-300">
      <div className="max-w-3xl mx-auto text-center">
        <FadeIn>
          <div className="mb-12">
            <h2 className="section-title">{t("contact.section_title")}</h2>
            <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-3 mb-6" />
            <p className="text-slate-600 dark:text-slate-400 transition-colors duration-300">{t("contact.subtitle")}</p>
          </div>
        </FadeIn>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {items.map(({ icon: Icon, label, value, href }, i) => (
            <FadeIn key={label} delay={i * 0.1} direction="up">
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex flex-col items-center gap-3 bg-white dark:bg-surface rounded-2xl p-6 border border-slate-200 dark:border-white/10 hover:border-primary/40 hover:bg-slate-50 dark:hover:bg-surface/80 transition-all duration-200 hover:-translate-y-1 w-full shadow-sm dark:shadow-none"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center">
                  <Icon size={22} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">
                    {label}
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors duration-300">{value}</p>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
