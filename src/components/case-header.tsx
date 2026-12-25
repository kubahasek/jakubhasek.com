import { ArrowLeft, Moon, Sun } from "lucide-react";
import { LanguageSwitcher, useLocale } from "@/components/locale-provider";
import { useTheme } from "@/components/theme-provider";

/** The header of a project's own page. */
export function CaseHeader() {
  const { t } = useLocale();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label={t("Home", "Úvod")}>jh.</a>
      <nav aria-label={t("Main navigation", "Hlavní navigace")}>
        <a className="case-back" href="/#work"><ArrowLeft size={18} aria-hidden="true" />{t("All projects", "Všechny projekty")}</a>
      </nav>
      <div className="topbar-actions">
        <LanguageSwitcher />
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={t("Dark mode", "Tmavý režim")} aria-pressed={theme === "dark"}>
          <Moon className="theme-icon-moon" size={20} aria-hidden="true" />
          <Sun className="theme-icon-sun" size={20} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
