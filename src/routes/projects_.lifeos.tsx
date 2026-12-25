import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Moon, Sun } from "lucide-react";
import { LanguageSwitcher, useLocale } from "@/components/locale-provider";
import { useTheme } from "@/components/theme-provider";
import "@/case-study.css";

export const Route = createFileRoute("/projects_/lifeos")({
  head: ({ match }) => ({
    meta: [
      { title: "LifeOS — Jakub Hašek" },
      {
        name: "description",
        content:
          match.context.locale === "cs"
            ? "LifeOS je moje vlastní aplikace pro osobní finance: synchronizace bank, třídění plateb a přehled čistého jmění. Navrhl a vyvinul Jakub Hašek."
            : "LifeOS is my own personal finance app: bank sync, payment sorting and a net worth overview. Designed and built by Jakub Hašek.",
      },
    ],
  }),
  component: LifeOSPage,
});

/** A LifeOS screenshot in the visitor's theme; CSS shows one, and the hidden one never loads. */
function Shot({ name, width, height, alt }: { name: string; width: number; height: number; alt: string }) {
  return (
    <div className={`case-shot case-shot-${name}`}>
      {(["light", "dark"] as const).map((theme) => (
        <img key={theme} className={`case-shot-${theme}`} src={`/lifeos/${name}-${theme}.webp`} width={width} height={height} alt={alt} loading="lazy" />
      ))}
    </div>
  );
}

function LifeOSPage() {
  const { t } = useLocale();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">{t("Skip to content", "Přejít na obsah")}</a>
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

      <main id="main-content">
        <section className="case-hero" aria-labelledby="case-title">
          <div className="case-heading">
            <h1 id="case-title">LifeOS</h1>
            <p>{t("My money in one place. An app I designed and built for myself.", "Moje peníze na jednom místě. Aplikace, kterou jsem si navrhl a postavil pro sebe.")}</p>
          </div>
          <figure>
            <Shot name="overview" width={2880} height={1800} alt={t("LifeOS overview: net worth chart, month-by-month table and spending by category.", "Přehled v LifeOS: graf čistého jmění, tabulka po měsících a útraty podle kategorií.")} />
            <figcaption>{t("All screenshots use made-up data.", "Na všech snímcích jsou vymyšlená data.")}</figcaption>
          </figure>
        </section>

        <section className="case-intro">
          <dl>
            <div><dt>{t("My role", "Moje role")}</dt><dd>{t("Design & development", "Návrh i vývoj")}</dd></div>
            <div><dt>{t("Since", "Od roku")}</dt><dd>2026</dd></div>
            <div><dt>{t("Built with", "Postaveno na")}</dt><dd>TypeScript, React, TanStack Start, PostgreSQL</dd></div>
          </dl>
          <div>
            <p className="case-statement">{t("Every bank shows me its own part. I wanted to see the whole: what I have, where it goes and how long it would last.", "Každá banka mi ukáže jen svou část. Chtěl jsem vidět celek: co mám, kam to odchází a na jak dlouho by mi to vystačilo.")}</p>
            <p>{t("LifeOS pulls payments from my bank accounts, sorts them and adds up each month. It has one user, me, so I only add a feature when I will use it.", "LifeOS stahuje platby z mých bankovních účtů, třídí je a každý měsíc sečte. Má jediného uživatele, mě. Novou funkci proto přidám, jen když ji opravdu využiju.")}</p>
          </div>
        </section>

        <section className="case-feature" aria-labelledby="sorting-title">
          <div className="case-feature-copy">
            <h2 id="sorting-title">{t("Payments mostly sort themselves", "Platby se většinou roztřídí samy")}</h2>
            <p>{t("My rules go first. AI suggests a category for the rest and says how sure it is. From 90% it files the payment itself; below that, it asks me.", "Nejdřív se použijí moje pravidla. Zbytku navrhne kategorii AI a řekne, jak si je jistá. Od 90 % platbu zařadí sama, jinak se zeptá.")}</p>
          </div>
          <Shot name="ledger" width={2240} height={1330} alt={t("Transaction list with a pharmacy payment selected. AI suggests the Health category with 71% confidence.", "Seznam plateb s vybranou platbou v lékárně. AI navrhuje kategorii Health s jistotou 71 %.")} />
        </section>

        <section className="case-feature case-feature-flip" aria-labelledby="keyboard-title">
          <div className="case-feature-copy">
            <h2 id="keyboard-title">{t("Made for the keyboard", "Ovládání z klávesnice")}</h2>
            <p>{t("New payments can be handled without touching the mouse. ⌘K lists what I can do with the selected one, and shows the key that does it directly.", "Nové platby jde projít bez myši. ⌘K nabídne, co s vybranou platbou můžu udělat, a rovnou ukáže klávesu, která to zvládne přímo.")}</p>
          </div>
          <Shot name="palette" width={1440} height={1004} alt={t("Command palette with actions for the selected payment and their keyboard shortcuts.", "Paleta příkazů s akcemi pro vybranou platbu a jejich klávesovými zkratkami.")} />
        </section>

        <section className="case-details" aria-labelledby="details-title">
          <h2 id="details-title">{t("What it does in the background", "Co hlídá na pozadí")}</h2>
          <dl>
            <div><dt>{t("Banks", "Banky")}</dt><dd>{t("New payments arrive every eight hours. When a bank’s consent runs out, LifeOS tells me and keeps the history.", "Nové platby stáhne každých osm hodin. Když bance vyprší souhlas, upozorní mě a historii zachová.")}</dd></div>
            <div><dt>{t("Transfers", "Převody")}</dt><dd>{t("It finds money moved between my own accounts and I confirm the match. A transfer to savings then doesn’t count as spending.", "Najde přesuny mezi mými účty a já je jen potvrdím. Převod na spoření se pak nepočítá jako útrata.")}</dd></div>
            <div><dt>{t("Net worth", "Čisté jmění")}</dt><dd>{t("Cash, savings and investments in one number, with foreign currencies converted at the Czech National Bank rate.", "Peníze na účtech, úspory i investice v jednom čísle. Cizí měny přepočítá kurzem ČNB.")}</dd></div>
            <div><dt>{t("Runway", "Rezerva")}</dt><dd>{t("How many months my money would last, based on the median of the last six months. One expensive month won’t skew it.", "Na kolik měsíců by mi peníze vystačily. Počítá s mediánem posledních šesti měsíců, takže ji jeden drahý měsíc nerozhodí.")}</dd></div>
          </dl>
        </section>
      </main>

      <footer className="case-end">
        <p>{t("LifeOS isn’t public. I’m happy to show you how it works.", "LifeOS není veřejný. Rád vám ale ukážu, jak funguje.")}</p>
        <a className="case-end-link" href="mailto:me@jakubhasek.com?subject=LifeOS">{t("Ask me about it", "Zeptejte se mě")}<ArrowUpRight aria-hidden="true" /></a>
        <a className="text-link" href="/#work"><ArrowLeft size={20} aria-hidden="true" />{t("All projects", "Všechny projekty")}</a>
      </footer>
    </div>
  );
}
