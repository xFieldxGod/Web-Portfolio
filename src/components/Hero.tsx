import { useTranslation } from "react-i18next";
import { Link } from "react-scroll";
import { Download, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const { t, i18n } = useTranslation();
  const cvUrl = i18n.language === "th" ? "/cv-th.pdf" : "/cv-en.pdf";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-16 relative overflow-hidden">

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto px-6 py-8 md:px-10 md:py-10 rounded-3xl bg-white/55 dark:bg-slate-900/45 backdrop-blur-md border border-white/40 dark:border-slate-300/10 shadow-xl shadow-slate-900/10 dark:shadow-black/20">
        {/* Profile photo */}
        <motion.div
          className="mb-8 relative"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden ring-4 ring-primary/30 shadow-xl shadow-primary/20">
            <img
              src="/profile.jpg"
              alt={t("hero.name")}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white dark:border-dark transition-colors duration-300" />
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-3 leading-tight transition-colors duration-300 drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {t("hero.name")}
        </motion.h1>

        {/* Title */}
        <motion.p
          className="text-xl md:text-2xl text-primary font-semibold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          {t("hero.title")}
        </motion.p>

        {/* Subtitle */}
        <motion.p
          className="text-slate-700 dark:text-slate-300 text-base md:text-lg max-w-xl leading-relaxed mb-10 transition-colors duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          {t("hero.subtitle")}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          <Link
            to="projects"
            smooth
            duration={500}
            offset={-80}
            className="cursor-pointer px-6 py-3 bg-primary hover:bg-primary-600 text-white font-semibold rounded-full transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5"
          >
            {t("hero.cta_projects")}
          </Link>
          <a
            href={cvUrl}
            download
            className="flex items-center gap-2 px-6 py-3 border border-primary/50 text-primary hover:bg-primary/10 font-semibold rounded-full transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download size={16} />
            {t("hero.cta_cv")}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-400 dark:text-slate-500 transition-colors duration-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <ChevronDown size={24} />
      </motion.div>
    </div>
  );
}
