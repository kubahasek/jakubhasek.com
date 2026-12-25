import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { CaseHeader } from "@/components/case-header";
import { PatchBay } from "@/components/patch-bay";
import "@/case-study.css";
import "@/audio-router.css";

export const Route = createFileRoute("/projects_/audio-router")({
  head: ({ match }) => ({
    meta: [
      { title: "Audio Router — Jakub Hašek" },
      {
        name: "description",
        content:
          match.context.locale === "cs"
            ? "Audio Router je moje vlastní aplikace pro Mac: spojí mikrofony, zvukové karty a zvuk aplikací do virtuálního mikrofonu. Navrhl a vyvinul Jakub Hašek."
            : "Audio Router is my own Mac app: it mixes microphones, audio interfaces and app sound into a virtual microphone. Designed and built by Jakub Hašek.",
      },
    ],
  }),
  component: AudioRouterPage,
});

function AudioRouterPage() {
  const { t } = useLocale();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">{t("Skip to content", "Přejít na obsah")}</a>
      <CaseHeader />

      <main id="main-content">
        <section className="case-hero" aria-labelledby="case-title">
          <div className="case-heading">
            <h1 id="case-title" className="router-title">Audio Router</h1>
            <p>{t("All my sound into one microphone. A Mac app I designed and built.", "Všechen zvuk do jednoho mikrofonu. Aplikace pro Mac, kterou jsem navrhl a postavil.")}</p>
          </div>
          <figure>
            <div className="case-shot router-shot">
              <img src="/audio-router/console.webp" width={1600} height={1015} alt={t("Audio Router’s console: faders and level meters for a microphone, a guitar, music and three outputs.", "Mixážní pult Audio Routeru: tahy a ukazatele úrovně pro mikrofon, kytaru, hudbu a tři výstupy.")} />
            </div>
            <figcaption>{t("The app on a test Mac, with made-up devices and a test tone.", "Aplikace na zkušebním Macu s vymyšlenými zařízeními a testovacím tónem.")}</figcaption>
          </figure>
        </section>

        <section className="case-intro">
          <dl>
            <div><dt>{t("My role", "Moje role")}</dt><dd>{t("Design & development", "Návrh i vývoj")}</dd></div>
            <div><dt>{t("Since", "Od roku")}</dt><dd>2026</dd></div>
            <div><dt>{t("Built with", "Postaveno na")}</dt><dd>Swift, SwiftUI, Core Audio, C++</dd></div>
          </dl>
          <div>
            <p className="case-statement">{t("A call app takes one microphone. I wanted to give it everything: my voice, an instrument and the music playing on my Mac.", "Aplikace na hovory si vezme jeden mikrofon. Chtěl jsem jí dát všechno: hlas, nástroj i hudbu, která hraje na Macu.")}</p>
            <p>{t("Audio Router started as a modern replacement for LadioCast. Each source gets its own fader, goes where I send it, and ends up in a virtual microphone that Discord, Zoom or OBS can pick.", "Audio Router vznikl jako modernější náhrada za LadioCast. Každý zdroj má svůj tah, jde tam, kam ho pošlu, a skončí ve virtuálním mikrofonu, který si vybere Discord, Zoom nebo OBS.")}</p>
          </div>
        </section>

        <section className="case-feature router-try" id="patch" aria-labelledby="patch-title">
          <div className="case-feature-copy">
            <h2 id="patch-title">{t("Plug it in yourself", "Zkuste si to zapojit")}</h2>
            <p>{t("A small copy of the patch bay. Drag from one socket to another, or click one and then the other. Click a cable to pull it.", "Malá kopie propojovacího panelu. Přetáhněte kabel ze zdířky do zdířky, nebo klikněte na jednu a potom na druhou. Kliknutím na kabel ho vytáhnete.")}</p>
          </div>
          <PatchBay />
        </section>

        <section className="case-feature case-feature-flip" aria-labelledby="bay-title">
          <div className="case-feature-copy">
            <h2 id="bay-title">{t("The real one follows the channels", "V aplikaci jdou kabely po kanálech")}</h2>
            <p>{t("Any channel of any device can feed the left or right side of a strip. An app, such as a music player, is a source like any other.", "Kterýkoli kanál kteréhokoli zařízení může vést do levé nebo pravé strany. Aplikace, třeba přehrávač hudby, je zdroj jako každý jiný.")}</p>
          </div>
          <div className="case-shot router-shot">
            <img src="/audio-router/patch-bay.webp" width={1600} height={1192} loading="lazy" alt={t("The patch bay in Audio Router: cables run from devices through three channels to three outputs.", "Propojovací panel v Audio Routeru: kabely vedou ze zařízení přes tři kanály do tří výstupů.")} />
          </div>
        </section>

        <section className="case-details" aria-labelledby="details-title">
          <h2 id="details-title">{t("What it takes care of", "O co se postará")}</h2>
          <dl>
            <div><dt>{t("Virtual microphones", "Virtuální mikrofony")}</dt><dd>{t("Up to 16 of them, with your own names, made by a small C++ plug-in for Core Audio. No extra driver is needed.", "Až 16, s vlastními názvy. Vytváří je malý plug-in pro Core Audio v C++, takže není potřeba žádný další ovladač.")}</dd></div>
            <div><dt>{t("App sound", "Zvuk aplikací")}</dt><dd>{t("Music can go into a call while notifications stay out. Needs macOS 14.2 or later, and Safari can’t be captured.", "Hudba může jít do hovoru a upozornění mimo něj. Vyžaduje macOS 14.2 nebo novější a zvuk ze Safari zachytit nejde.")}</dd></div>
            <div><dt>{t("Setups", "Sestavy")}</dt><dd>{t("A saved setup applies when its devices connect. Unplug the dock and the laptop setup takes over.", "Uložené nastavení se použije, jakmile se připojí jeho zařízení. Po odpojení doku převezme práci sestava pro notebook.")}</dd></div>
            <div><dt>{t("Device clocks", "Hodiny zařízení")}</dt><dd>{t("No two devices keep the same time. Each route resamples the sound to follow the input’s clock, so sample rates don’t need to match.", "Žádná dvě zařízení neběží stejně rychle. Každá trasa zvuk převzorkovává podle hodin vstupu, takže vzorkovací frekvence nemusí souhlasit.")}</dd></div>
          </dl>
        </section>
      </main>

      <footer className="case-end">
        <p>{t("Audio Router isn’t public. I’m happy to show you how it works.", "Audio Router není veřejný. Rád vám ale ukážu, jak funguje.")}</p>
        <a className="case-end-link" href="mailto:me@jakubhasek.com?subject=Audio%20Router">{t("Ask me about it", "Zeptejte se mě")}<ArrowUpRight aria-hidden="true" /></a>
        <a className="text-link" href="/#work"><ArrowLeft size={20} aria-hidden="true" />{t("All projects", "Všechny projekty")}</a>
      </footer>
    </div>
  );
}
