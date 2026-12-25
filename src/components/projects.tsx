import { useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { useLocation } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function Projects() {
  const { t } = useLocale();
  // ?project=… opens a project directly, so other sites can link to it.
  const requested = useLocation({ select: (location) => (location.search as { project?: string }).project });
  const [active, setActive] = useState(requested === "lifeos" || requested === "audiorouter" ? requested : "akip");

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <h2 id="work-title">{t("Selected work", "Na čem pracuji")}</h2>
      <div className="work-layout">
        <div className="project-index" aria-label={t("Select a project", "Vyberte projekt")}>
          <button type="button" className="project-select" aria-pressed={active === "akip"} aria-controls="project-detail" onClick={() => setActive("akip")}>
            <span>AKIP<br />Solutions</span>
            <span className="project-kind">{t("Full-stack development", "Full-stack vývoj")}</span>
          </button>
          <button type="button" className="project-select" aria-pressed={active === "lifeos"} aria-controls="project-detail" onClick={() => setActive("lifeos")}>
            <span>LifeOS</span>
            <span className="project-kind">{t("My own application", "Vlastní aplikace")}</span>
          </button>
          <button type="button" className="project-select" aria-pressed={active === "audiorouter"} aria-controls="project-detail" onClick={() => setActive("audiorouter")}>
            <span>Audio<br />Router</span>
            <span className="project-kind">{t("My own Mac app", "Vlastní aplikace pro Mac")}</span>
          </button>
          <p className="project-hint">{t("Choose a name to see what’s behind it.", "Vyberte název a zjistěte víc.")}</p>
        </div>
        <div className="project-detail" id="project-detail" aria-live="polite" aria-atomic="true">
          {active === "akip" ? (
            <article key="akip" aria-labelledby="akip-title" className="project-story">
              <h3 id="akip-title">AKIP Solutions</h3>
              <p className="project-description">{t("I work with AKIP Solutions as a full-stack developer, contributing across frontend and backend.", "V AKIP Solutions se věnuji vývoji webových aplikací. Pracuji na uživatelském rozhraní i na tom, co běží na serveru.")}</p>
              <dl className="project-facts">
                <div><dt>{t("Collaboration", "Spolupráce")}</dt><dd>{t("Ongoing", "Průběžně")}</dd></div>
                <div><dt>{t("My role", "Moje role")}</dt><dd>{t("Full-stack developer", "Full-stack vývojář")}</dd></div>
              </dl>
              <p className="project-note">{t("Project details are private. I’m happy to talk about my role and how I approach the work.", "Podrobnosti projektů nemohu zveřejnit. Rád vám ale přiblížím svou roli a přístup k vývoji.")}</p>
              <a className="text-link" href="https://www.akip.cz/" target="_blank" rel="noopener noreferrer">{t("Visit AKIP’s website", "Navštívit web AKIP")}<ArrowUpRight size={20} aria-hidden="true" /><span className="sr-only">{t(" (new tab)", " (nová karta)")}</span></a>
            </article>
          ) : active === "lifeos" ? (
            <article key="lifeos" aria-labelledby="lifeos-title" className="project-story">
              <h3 id="lifeos-title">LifeOS</h3>
              <p className="project-description">{t("A personal app I’m building to manage my finances and other parts of everyday life. Designed, built, and used by me.", "LifeOS si stavím pro sebe. Pomáhá mi mít přehled o osobních financích i dalších věcech v běžném životě.")}</p>
              <dl className="project-facts">
                <div><dt>{t("My role", "Moje role")}</dt><dd>{t("Design & development", "Návrh i vývoj")}</dd></div>
                <div><dt>{t("Built for", "Pro koho")}</dt><dd>{t("Personal use", "Vlastní potřebu")}</dd></div>
              </dl>
              <p className="project-note">{t("I develop it around what I need day to day. A place to connect personal finance with life management.", "Aplikaci rozvíjím podle toho, co sám potřebuji. Propojuji v ní osobní finance s každodenním přehledem.")}</p>
              <a className="text-link" href="/projects/lifeos">{t("See how LifeOS works", "Prohlédnout LifeOS")}<ArrowRight size={20} aria-hidden="true" /></a>
            </article>
          ) : (
            <article key="audiorouter" aria-labelledby="audiorouter-title" className="project-story">
              <h3 id="audiorouter-title">Audio Router</h3>
              <p className="project-description">{t("A Mac app for mixing and routing sound. It combines microphones, audio interfaces and the sound of individual apps, and sends the mix to another device or a virtual microphone for calls and streaming.", "Aplikace pro Mac na míchání a směrování zvuku. Spojí mikrofony, zvukové karty i zvuk jednotlivých aplikací a výsledný mix pošle do dalšího zařízení nebo do virtuálního mikrofonu pro hovory a streamování.")}</p>
              <dl className="project-facts">
                <div><dt>{t("My role", "Moje role")}</dt><dd>{t("Design & development", "Návrh i vývoj")}</dd></div>
                <div><dt>{t("Built with", "Postaveno na")}</dt><dd>{t("Swift & Core Audio", "Swift a Core Audio")}</dd></div>
              </dl>
              <p className="project-note">{t("I started it as a modern replacement for LadioCast. It has faders and meters, a patch bay, its own virtual microphones and saved setups for different devices.", "Začal jsem ji jako modernější náhradu za LadioCast. Má tahy hlasitosti a ukazatele úrovně, propojovací panel, vlastní virtuální mikrofony a uložená nastavení pro různé sestavy zařízení.")}</p>
              <a className="text-link" href="/projects/audio-router">{t("See how Audio Router works", "Prohlédnout Audio Router")}<ArrowRight size={20} aria-hidden="true" /></a>
            </article>
          )}
        </div>
      </div>
      <noscript><p>{t("LifeOS is my own personal finance and life management app, designed and built for my own daily use.", "LifeOS je moje vlastní aplikace pro osobní finance a každodenní přehled. Navrhuji a vyvíjím ji pro vlastní potřebu.")} <a href="/projects/lifeos">{t("See how LifeOS works", "Prohlédnout LifeOS")}</a></p><p>{t("Audio Router is my own Mac app for mixing and routing sound.", "Audio Router je moje vlastní aplikace pro Mac na míchání a směrování zvuku.")} <a href="/projects/audio-router">{t("See how Audio Router works", "Prohlédnout Audio Router")}</a></p></noscript>
    </section>
  );
}
