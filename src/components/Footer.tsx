import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="py-8 px-6 border-t border-slate-200 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-5xl mx-auto flex items-center justify-center text-xs text-slate-500">
        <p>{t("footer.copyright", { year })}</p>
      </div>
    </footer>
  );
}
