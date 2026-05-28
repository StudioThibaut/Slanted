"use client";

import { useState, useEffect, useRef } from "react";

type Lang = "en" | "de";

interface Principle {
  num: string;
  title: { en: string; de: string };
  tag: { en: string; de: string };
  chapter: { en: string; de: string };
  lead: { en: string; de: string };
  sections: {
    head: { en: string; de: string };
    paras: { en: string[]; de: string[] };
    bullets: { en: string[]; de: string[] };
    after: { en: string[]; de: string[] };
  }[];
}

const principles: Principle[] = [
  {
    num: "01", title: { en: "Defining the Problem", de: "Definition des Problems" },
    tag: { en: "Analysis & Planning", de: "Analyse & Planung" },
    chapter: { en: "Functional Principles / Defining the Problem", de: "Funktionsprinzipien / Definition des Problems" },
    lead: { en: "During an introductory analysis and planning phase it is possible to organize the work, analyse the sender, analyse the intended receiver, analyse the intended message, and select a suitable medium.", de: "In einer einleitenden Analyse- und Planungsphase können die Arbeit organisiert, der Sender, der Empfänger und die beabsichtigte Botschaft analysiert sowie ein geeignetes Medium ausgewählt werden." },
    sections: [
      { head: { en: "The Sender", de: "Der Sender" }, paras: { en: ['A sender, or "information provider," may be an advertiser, an artist, an instructor, a subject matter expert, a teacher, a writer, a film or television producer, or anyone else who wants to convey an intended message to one or more receivers.', "Sometimes the sender will design messages and develop information sets. However, quite often these tasks are entrusted and left to other people who may be more qualified. The first parts may be left to an information designer, who needs to:"], de: ['Ein Sender, auch „Informationsanbieter" genannt, kann beispielsweise ein Werbetreibender, ein Künstler, ein Dozent, ein Fachexperte, ein Lehrer, ein Autor oder jede andere Person sein, die eine bestimmte Botschaft übermitteln möchte.', "Manchmal gestaltet der Sender die Botschaften selbst. Häufig werden diese Aufgaben jedoch an besser qualifizierte Personen delegiert. Die ersten Schritte können einem Informationsdesigner übertragen werden, der Folgendes tun muss:"] }, bullets: { en: ["Define what the sender wants to achieve.", "Decide when this is to happen.", "Find out about the project budget, as well as all other requirements."], de: ["Definieren, was der Sender erreichen möchte.", "Festlegen, wann dies geschehen soll.", "Das Projektbudget sowie alle weiteren Anforderungen ermitteln."] }, after: { en: ["Within an organization it is usually necessary for the sender to employ a total view of information and communication. Information should be related to the overall activity goals for the organization."], de: ["Innerhalb einer Organisation ist es in der Regel erforderlich, dass der Sender einen ganzheitlichen Blick auf Information und Kommunikation hat. Die Informationen sollten mit den übergeordneten Zielen der Organisation in Verbindung stehen."] } },
      { head: { en: "The Representation", de: "Die Darstellung" }, paras: { en: ["The effectiveness of a message depends on the medium, on the type of information content, and also on the amount of time that receivers are permitted to interact with the information set. The information designer must:"], de: ["Die Wirksamkeit einer Botschaft hängt vom Medium, der Art des Informationsinhalts und der dem Empfänger zur Verfügung stehenden Zeit ab. Der Informationsdesigner muss:"] }, bullets: { en: ["Define the purpose and the objective of the message, always keeping the intended receivers in mind.", "Collect and review necessary facts for later use in the design process.", "Consider the use of words, images, and graphic form."], de: ["Zweck und Ziel der Botschaft definieren und dabei stets die Zielgruppe berücksichtigen.", "Die relevanten Fakten für die spätere Verwendung im Designprozess sammeln.", "Den Einsatz von Texten, Bildern und Grafiken berücksichtigen."] }, after: { en: ["There are always several opportunities to convey a message. Each medium has its own particular advantages and disadvantages. Audio, text, and visuals compete for our attention."], de: ["Es gibt immer mehrere Möglichkeiten, eine Botschaft zu vermitteln. Jedes Medium hat seine spezifischen Vor- und Nachteile. Audio, Text und visuelle Elemente konkurrieren um unsere Aufmerksamkeit."] } },
      { head: { en: "The Receiver", de: "Der Empfänger" }, paras: { en: ["The smaller a group of receivers is, the greater our ability is to describe it in a reasonable fashion. There are literally many thousands of possible groups of receivers. It is important for the information designer to:"], de: ["Je kleiner eine Empfängergruppe ist, desto besser können wir sie angemessen beschreiben. Es gibt buchstäblich Tausende von möglichen Empfängergruppen. Für den Informationsdesigner ist es wichtig:"] }, bullets: { en: ["Carefully define the group of intended receivers.", "Collect data about age, culture, gender, and socio-economic factors.", "When possible, consider any feedback from any previous receivers."], de: ["Die Zielgruppe sorgfältig zu definieren.", "Daten zu Alter, Kultur, Geschlecht und sozioökonomischen Faktoren zu erheben.", "Wenn möglich, Feedback von früheren Empfängern zu berücksichtigen."] }, after: { en: ["The more information we have on a particular group, the greater our ability is to address this group in such a way that our messages are understood."], de: ["Je mehr Informationen wir über eine bestimmte Gruppe haben, desto besser können wir diese Gruppe ansprechen und unsere Botschaften verständlich machen."] } },
      { head: { en: "The Context", de: "Der Kontext" }, paras: { en: ["A context perspective on information design includes the internal context (inner context), external context (with close context and social context), and personal context. The information designer will have to:"], de: ["Eine Kontextperspektive im Informationsdesign umfasst den internen Kontext, den externen Kontext und den persönlichen Kontext. Der Informationsdesigner muss:"] }, bullets: { en: ["Define the internal context of the message.", "Define the external contexts of the message.", "Define how the context may influence the interpretation of the message."], de: ["Den internen Kontext der Botschaft definieren.", "Den externen Kontext der Botschaft definieren.", "Definieren, wie der Kontext die Interpretation der Botschaft beeinflussen kann."] }, after: { en: ["The internal context in a book is the relationships between illustrations, headings, tables, texts and other elements of graphic design. The entire communication situation provides the social context."], de: ["Der interne Kontext in einem Buch sind die Beziehungen zwischen Illustrationen, Überschriften, Tabellen und Texten. Die gesamte Kommunikationssituation bildet den sozialen Kontext."] } },
    ],
  },
  {
    num: "02", title: { en: "Providing Structure", de: "Bereitstellung der Struktur" },
    tag: { en: "Organisation & Hierarchy", de: "Organisation & Hierarchie" },
    chapter: { en: "Functional Principles / Providing Structure", de: "Funktionsprinzipien / Bereitstellung der Struktur" },
    lead: { en: "A clear and obvious structure of information set will facilitate perception, interpretation, understanding, learning and memory of the information content.", de: "Eine klare und offensichtliche Struktur eines Informationssets erleichtert die Wahrnehmung, Interpretation, das Verständnis, das Lernen und das Gedächtnis des Informationsinhalts." },
    sections: [{ head: { en: "", de: "" }, paras: { en: ["At the beginning of a book the list of contents provides the reader with an easy overview of the different parts of the book. The author develops the structure. Later the editor, or the graphic designer, makes the structure clearly visible using typography and layout with distinct types of headings for each level.", "Therefore the information designer will have to:"], de: ["Am Anfang eines Buches gibt das Inhaltsverzeichnis dem Leser einen einfachen Überblick. Der Autor entwickelt die Struktur. Später macht der Grafikdesigner die Struktur durch Typografie und Layout mit eindeutigen Überschriftentypen für jede Ebene sichtbar.", "Daher muss der Informationsdesigner:"] }, bullets: { en: ["Develop a clear structure for the content.", "Limit the number of levels in the structure.", "Show the hierarchy and structure of the content in the graphic design."], de: ["Eine klare Struktur für den Inhalt entwickeln.", "Die Anzahl der Ebenen in der Struktur begrenzen.", "Die Hierarchie und Struktur des Inhalts im Grafikdesign zeigen."] }, after: { en: ["A clear and obvious structure of information set will facilitate perception, interpretation, understanding, learning and memory of the information content."], de: ["Eine klare und offensichtliche Struktur eines Informationssets erleichtert die Wahrnehmung, Interpretation, das Verständnis, das Lernen und das Gedächtnis."] } }],
  },
  {
    num: "03", title: { en: "Providing Clarity", de: "Bereitstellung der Klarheit" },
    tag: { en: "Legibility & Technical Design", de: "Lesbarkeit & Technisches Design" },
    chapter: { en: "Functional Principles / Providing Clarity", de: "Funktionsprinzipien / Bereitstellung der Klarheit" },
    lead: { en: "The legibility of a graphical message is determined by the technical design of texts and pictures — their clarity.", de: "Die Lesbarkeit einer grafischen Botschaft wird durch das technische Design von Texten und Bildern bestimmt — ihre Klarheit." },
    sections: [{ head: { en: "", de: "" }, paras: { en: ["The legibility of a graphical message is determined by the technical design of texts and pictures. The information designer will have to make the content stand out clearly from the background. Information sets should be as clear, simple, unambiguous and transparent as possible.", 'We should avoid unusual typefaces, as well as fonts that are too small or too large. We read words in a text as "pictures," not letter by letter. Typeface and font size must be adapted to the limitations of the medium.', "A message has good legibility if it is easy to read, and if the reader can easily distinguish all different parts. Dissatisfaction with the execution of a message may also cause dissatisfaction with the content."], de: ["Die Lesbarkeit einer grafischen Botschaft wird durch das technische Design von Texten und Bildern bestimmt. Der Informationsdesigner muss dafür sorgen, dass sich der Inhalt deutlich vom Hintergrund abhebt. Informationssets sollten so klar, einfach und transparent wie möglich sein.", "Wir sollten ungewöhnliche Schriftarten sowie zu kleine oder zu große Schriften vermeiden. Wir lesen Wörter als Bilder, nicht Buchstabe für Buchstabe. Schriftart und Schriftgröße müssen an die Einschränkungen des Mediums angepasst werden.", "Eine Botschaft hat eine gute Lesbarkeit, wenn sie leicht zu lesen ist und der Leser alle verschiedenen Teile der Botschaft leicht unterscheiden kann."] }, bullets: { en: [], de: [] }, after: { en: [], de: [] } }],
  },
  {
    num: "04", title: { en: "Providing Simplicity", de: "Bereitstellung der Einfachheit" },
    tag: { en: "Style & Accessibility", de: "Stil & Zugänglichkeit" },
    chapter: { en: "Functional Principles / Providing Simplicity", de: "Funktionsprinzipien / Bereitstellung der Einfachheit" },
    lead: { en: "Providing simplicity in text, illustrations, and graphical form is probably one of the most important principles in information design.", de: "Einfachheit in Text, Illustrationen und grafischer Form bereitzustellen ist wahrscheinlich eines der wichtigsten Prinzipien im Informationsdesign." },
    sections: [{ head: { en: "", de: "" }, paras: { en: ["Readability is determined by how well the contents and the presentation of the contents are adapted to the readers. Today readability of a message involves the reader's ability to understand the style of text, the style of pictures and the style of graphical form.", "The choice of words, symbols, and picture elements creates the style. There is a close relationship between guidelines aimed at providing simplicity and guidelines aimed at facilitating perception, processing and memory.", "Simplicity in a message will result in easier and more efficient perception, processing and memory. It should be a priority for the information designer to make use of the guidelines related to these areas."], de: ["Die Lesbarkeit wird dadurch bestimmt, wie gut der Inhalt und die Präsentation des Inhalts an die Leser angepasst sind. Die Lesbarkeit einer Botschaft umfasst die Fähigkeit des Lesers, den Stil des Textes, der Bilder und der grafischen Form zu verstehen.", "Die Wahl von Wörtern, Symbolen und Bildelementen schafft den Stil. Es besteht ein enger Zusammenhang zwischen Richtlinien zur Förderung der Einfachheit und zur Erleichterung der Wahrnehmung, Verarbeitung und Erinnerung.", "Einfachheit in einer Botschaft führt zu einer leichteren und effizienteren Wahrnehmung. Es sollte für den Informationsdesigner Priorität haben, die Richtlinien in diesen Bereichen zu nutzen."] }, bullets: { en: [], de: [] }, after: { en: [], de: [] } }],
  },
  {
    num: "05", title: { en: "Providing Emphasis", de: "Bereitstellung der Betonung" },
    tag: { en: "Contrast & Attention", de: "Kontrast & Aufmerksamkeit" },
    chapter: { en: "Functional Principles / Providing Emphasis", de: "Funktionsprinzipien / Bereitstellung der Betonung" },
    lead: { en: "Emphasis may be used to direct attention, and to keep attention, or dramatize certain points within information sets.", de: "Betonung kann verwendet werden, um Aufmerksamkeit zu lenken, aufrechtzuerhalten oder bestimmte Punkte in Informationssets zu dramatisieren." },
    sections: [{ head: { en: "", de: "" }, paras: { en: ["A dark dot in a light field, and a jog in a straight line are two good examples of emphasis. These contrasts attract attention. Typography and layout will show the structure and hierarchy of the content when important parts are emphasised. The information designer should:"], de: ["Ein dunkler Punkt in einem hellen Feld und ein Knick in einer geraden Linie sind zwei gute Beispiele für Betonung. Diese Kontraste ziehen Aufmerksamkeit auf sich. Typografie und Layout zeigen die Hierarchie des Inhalts, wenn wichtige Teile hervorgehoben werden. Der Informationsdesigner sollte:"] }, bullets: { en: ["Use specific elements for emphasis.", "Use clear contrasts for emphasis.", "Use variables like complexity, directionality, exaggerated features, humour, isolation or motion for emphasis."], de: ["Spezifische Elemente zur Betonung verwenden.", "Klare Kontraste zur Betonung nutzen.", "Variablen wie Komplexität, Direktionalität, übertriebene Merkmale, Humor, Isolation oder Bewegung einsetzen."] }, after: { en: ["The most important elements in information set may be emphasized to enhance attention and perception. Many different elements and unexpected changes or variations out of context can cause emphasis."], de: ["Die wichtigsten Elemente eines Informationssets können hervorgehoben werden, um Aufmerksamkeit und Wahrnehmung zu verbessern. Unerwartete Veränderungen außerhalb des Kontexts können Betonung erzeugen."] } }],
  },
  {
    num: "06", title: { en: "Providing Unity", de: "Bereitstellung der Einheit" },
    tag: { en: "Consistency & Coherence", de: "Konsistenz & Kohärenz" },
    chapter: { en: "Functional Principles / Providing Unity", de: "Funktionsprinzipien / Bereitstellung der Einheit" },
    lead: { en: 'Information sets shall have unity, an "overall togetherness." All kinds of inconsistencies in a material may confuse the receivers.', de: 'Informationssets sollen Einheit haben, eine „übergreifende Zusammengehörigkeit." Alle Arten von Inkonsistenzen können die Empfänger verwirren.' },
    sections: [{ head: { en: "", de: "" }, paras: { en: ['Information sets shall have unity, an "overall togetherness." All kinds of inconsistencies in a material may confuse the receivers. It may become unnecessarily complicated for them to interpret and understand the intended content.', "To provide unity the information designer can:"], de: ['Informationssets sollen Einheit haben. Alle Arten von Inkonsistenzen können die Empfänger verwirren. Es kann für sie unnötig kompliziert werden, den beabsichtigten Inhalt der Botschaft zu verstehen.', "Um Einheit bereitzustellen, kann der Informationsdesigner:"] }, bullets: { en: ["Use style and terminology in a consistent way in each specific information set.", "Use layout and typography in a consistent way.", "Use highlighting techniques in a consistent way."], de: ["Stil und Terminologie in jedem spezifischen Informationsset konsistent verwenden.", "Layout und Typografie konsistent einsetzen.", "Hervorhebungstechniken konsistent anwenden."] }, after: { en: ["There is a close relationship between guidelines aimed at providing unity and guidelines aimed at providing harmony."], de: ["Es besteht ein enger Zusammenhang zwischen Richtlinien zur Förderung der Einheit und Richtlinien zur Förderung der Harmonie."] } }],
  },
];

const modelSteps = {
  en: [
    { letter: "S", label: "Sender", sub: "Advertiser, artist, instructor, teacher, writer, producer" },
    { letter: "M", label: "Message", sub: "Words, images, graphic form — the representation" },
    { letter: "C", label: "Context", sub: "Internal, external, personal context" },
    { letter: "R", label: "Receiver", sub: "Age, culture, gender, socio-economic factors" },
    { letter: "U", label: "Understanding", sub: "Perception, interpretation, learning & memory" },
  ],
  de: [
    { letter: "S", label: "Sender", sub: "Werbetreibender, Künstler, Dozent, Lehrer, Autor" },
    { letter: "B", label: "Botschaft", sub: "Wörter, Bilder, grafische Form — die Darstellung" },
    { letter: "K", label: "Kontext", sub: "Interner, externer, persönlicher Kontext" },
    { letter: "E", label: "Empfänger", sub: "Alter, Kultur, Geschlecht, sozioökonomische Faktoren" },
    { letter: "V", label: "Verständnis", sub: "Wahrnehmung, Interpretation, Lernen & Gedächtnis" },
  ],
};

const ui = {
  en: {
    scrollCue: "Scroll to explore",
    sectionLabel: "Functional Principles of Information Design",
    modelLabel: "Communication Process — Pettersson",
    featuredTag: "/ Principle 04",
    featuredTitle: "Providing\nSimplicity",
    featuredBody: "Readability is determined by how well the contents and the presentation of the contents are adapted to the readers. The choice of words, symbols, and picture elements creates the style. Simplicity in a message will result in easier and more efficient perception, processing and memory.",
    featuredQuote: '"Providing simplicity in text, illustrations, and graphical form is probably one of the most important principles in information design."',
    relatedLabel: "/ Related Principles",
    prev: "← Prev", next: "Next →", close: "✕ Close",
    chapter: "Chapter 6 — Functional Principles",
    yinYang: "In information design, theory and practice is an example where the whole is greater than the parts.",
    meta1: "Slanted · Rune Pettersson · Institute for Infology",
    meta2: "Tullinge 2015 · ISBN 978-91-85334-26-1",
    footerLabels: ["Publication", "Author", "ISBN", "Institute / Year"],
    footerVals: ["16 Principles", "Rune Pettersson", "978-91-85334-26-1", "Infology — 2015"],
    progress: "principles",
  },
  de: {
    scrollCue: "Scrollen zum Erkunden",
    sectionLabel: "Funktionsprinzipien des Informationsdesigns",
    modelLabel: "Kommunikationsprozess — Pettersson",
    featuredTag: "/ Prinzip 04",
    featuredTitle: "Bereitstellung\nder Einfachheit",
    featuredBody: "Die Lesbarkeit wird dadurch bestimmt, wie gut der Inhalt und die Präsentation des Inhalts an die Leser angepasst sind. Die Wahl von Wörtern, Symbolen und Bildelementen schafft den Stil. Einfachheit in einer Botschaft führt zu einer leichteren und effizienteren Wahrnehmung.",
    featuredQuote: '„Einfachheit in Text, Illustrationen und grafischer Form bereitzustellen ist wahrscheinlich eines der wichtigsten Prinzipien im Informationsdesign."',
    relatedLabel: "/ Verwandte Prinzipien",
    prev: "← Zurück", next: "Weiter →", close: "✕ Schließen",
    chapter: "Kapitel 6 — Funktionsprinzipien",
    yinYang: "Im Informationsdesign ist Theorie und Praxis ein Beispiel dafür, dass das Ganze mehr ist als die Summe seiner Teile.",
    meta1: "Slanted · Rune Pettersson · Institut für Informationswissenschaft",
    meta2: "Tullinge 2015 · ISBN 978-91-85334-26-1",
    footerLabels: ["Publikation", "Autor", "ISBN", "Institut / Jahr"],
    footerVals: ["16 Prinzipien", "Rune Pettersson", "978-91-85334-26-1", "Infologie — 2015"],
    progress: "Prinzipien",
  },
};

const related = [
  { i: 1, num: "02", title: { en: "Providing Structure", de: "Bereitstellung der Struktur" }, desc: { en: "A clear structure facilitates perception, interpretation, understanding, learning and memory.", de: "Eine klare Struktur erleichtert Wahrnehmung, Interpretation, Verständnis, Lernen und Gedächtnis." } },
  { i: 2, num: "03", title: { en: "Providing Clarity", de: "Bereitstellung der Klarheit" }, desc: { en: "Legibility is determined by the technical design of texts and pictures — their clarity.", de: "Lesbarkeit wird durch das technische Design von Texten und Bildern bestimmt." } },
  { i: 4, num: "05", title: { en: "Providing Emphasis", de: "Bereitstellung der Betonung" }, desc: { en: "A dark dot in a light field — contrasts attract and direct attention.", de: "Ein dunkler Punkt in einem hellen Feld — Kontraste ziehen Aufmerksamkeit auf sich." } },
  { i: 5, num: "06", title: { en: "Providing Unity", de: "Bereitstellung der Einheit" }, desc: { en: 'Inconsistencies confuse receivers. Consistent style creates "overall togetherness."', de: 'Inkonsistenzen verwirren Empfänger. Konsistenter Stil schafft „übergreifende Zusammengehörigkeit."' } },
];

export default function PetterssonPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleRows, setVisibleRows] = useState<Set<number>>(new Set());
  const detailRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const t = ui[lang];

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;700;900&family=Barlow:ital,wght@0,400;0,500;1,400&display=swap";
    document.head.appendChild(link);

    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const total = document.body.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener("scroll", onScroll);

    // Intersection observer for row reveal
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const idx = Number(e.target.getAttribute("data-idx"));
        if (e.isIntersecting) setVisibleRows(prev => new Set([...prev, idx]));
      });
    }, { threshold: 0.15 });
    rowRefs.current.forEach(r => r && obs.observe(r));

    return () => { window.removeEventListener("scroll", onScroll); obs.disconnect(); };
  }, []);

  const openDetail = (i: number) => {
    if (activeIndex === i) { setActiveIndex(null); return; }
    setActiveIndex(i);
    setTimeout(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
  };

  const navDetail = (dir: number) => {
    if (activeIndex === null) return;
    const next = activeIndex + dir;
    if (next >= 0 && next < principles.length) {
      setActiveIndex(next);
      setTimeout(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
    }
  };

  // Colors
  const B = "#3A5FA5"; const BD = "#2a4680"; const BL = "#dce8f7";
  const K = "#0a0a0a"; const W = "#ffffff"; const OW = "#F8F7F3";
  const G1 = "#F0EEE8"; const G2 = "#E0DFD8"; const G3 = "#A8A79F"; const G4 = "#636259";
  const T = "#111111"; const DF = "'Barlow Condensed', sans-serif"; const BF = "'Barlow', sans-serif";

  const shortTitle = (p: Principle) =>
    p.title[lang].replace("Providing ", "").replace("Bereitstellung der ", "").replace("Bereitstellung ", "").replace("Definition des ", "").replace("Definition ", "");

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; font-size: 16px; }
        body { background: #F8F7F3; overflow-x: hidden; }
        ::selection { background: #3A5FA5; color: #fff; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #3A5FA5; border-radius: 2px; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes expandDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes progressGrow {
          from { width: 0; }
          to   { width: 100%; }
        }

        .p-row { transition: background 0.22s ease; }
        .p-row:hover { background: #F0EEE8 !important; }
        .p-row.active { background: #3A5FA5 !important; }
        .p-row.active .p-num { color: rgba(255,255,255,0.15) !important; }
        .p-row.active .p-title { color: #ffffff !important; }
        .p-row.active .p-lead { color: rgba(255,255,255,0.62) !important; }
        .p-row.active .p-tag { color: rgba(255,255,255,0.38) !important; }
        .p-row.active .p-arrow { color: rgba(255,255,255,0.5) !important; transform: rotate(90deg) !important; }

        .p-row-reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.5s ease, transform 0.5s ease; }
        .p-row-reveal.visible { opacity: 1; transform: translateY(0); }

        .nav-btn { transition: background 0.15s, color 0.15s, border-color 0.15s; }
        .nav-btn:hover { background: #F0EEE8 !important; color: #111 !important; }

        .detail-btn { transition: background 0.15s, color 0.15s, border-color 0.15s; cursor: pointer; }
        .detail-btn:hover { background: #0a0a0a !important; color: #fff !important; border-color: #0a0a0a !important; }

        .related-item { transition: padding-left 0.2s ease, background 0.2s ease; }
        .related-item:hover { padding-left: 10px !important; background: #ffffff; }

        .model-cell { transition: background 0.2s; }
        .model-cell:hover { background: #F0EEE8; }
        .model-cell:hover .model-circle { background: #3A5FA5 !important; color: #fff !important; }

        .lang-pill { transition: all 0.15s; }
      `}</style>

      {/* ── SCROLL PROGRESS BAR ── */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 2, zIndex: 200, background: "transparent" }}>
        <div style={{ height: "100%", background: B, width: `${scrollProgress * 100}%`, transition: "width 0.1s linear" }} />
      </div>

      <div style={{ fontFamily: BF, background: OW, color: T, minHeight: "100vh" }}>

        {/* ── NAV ── */}
        <nav style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          height: 54, display: "flex", alignItems: "stretch",
          background: scrolled ? `rgba(255,255,255,0.97)` : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? `1px solid ${G2}` : "1px solid transparent",
          transition: "all 0.35s ease",
          boxShadow: scrolled ? "0 1px 24px rgba(0,0,0,0.06)" : "none",
        }}>
          {/* Brand */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 24px", background: B, border: "none", borderRight: `1px solid ${BD}`, cursor: "pointer", flexShrink: 0, transition: "background 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = BD}
            onMouseLeave={e => e.currentTarget.style.background = B}
          >
            <span style={{ fontFamily: DF, fontWeight: 900, fontSize: 26, color: "rgba(255,255,255,0.2)", letterSpacing: "-0.04em", lineHeight: 1 }}>16</span>
            <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.2)" }} />
            <span style={{ fontFamily: DF, fontWeight: 900, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: W, lineHeight: 1.3 }}>Functional<br />Principles</span>
          </button>

          {/* Chapter nav */}
          <div style={{ display: "flex", alignItems: "stretch", flex: 1, overflowX: "auto", scrollbarWidth: "none" }}>
            {principles.map((p, i) => (
              <button key={i} className="nav-btn" onClick={() => openDetail(i)} style={{
                display: "flex", alignItems: "center", gap: 5, padding: "0 15px",
                border: "none", borderRight: `1px solid ${G2}`,
                background: activeIndex === i ? BL : "transparent",
                fontFamily: DF, fontWeight: 700, fontSize: 11,
                letterSpacing: "0.08em", textTransform: "uppercase",
                color: activeIndex === i ? B : G3,
                cursor: "pointer", whiteSpace: "nowrap",
                borderBottom: activeIndex === i ? `2px solid ${B}` : "2px solid transparent",
              }}>
                <span style={{ fontSize: 9, opacity: 0.45, fontWeight: 400 }}>{p.num}</span>
                {shortTitle(p)}
              </button>
            ))}
          </div>

          {/* Lang + meta */}
          <div style={{ display: "flex", alignItems: "center", gap: 0, borderLeft: `1px solid ${G2}`, flexShrink: 0 }}>
            {(["en", "de"] as Lang[]).map(l => (
              <button key={l} className="lang-pill" onClick={() => setLang(l)} style={{
                height: "100%", padding: "0 16px", border: "none",
                borderRight: `1px solid ${G2}`,
                background: lang === l ? B : "transparent",
                fontFamily: DF, fontWeight: 900, fontSize: 11,
                letterSpacing: "0.16em", textTransform: "uppercase",
                color: lang === l ? W : G3, cursor: "pointer",
              }}>{l.toUpperCase()}</button>
            ))}
            <div style={{ display: "flex", alignItems: "center", padding: "0 18px", gap: 8 }}>
              <span style={{ fontFamily: DF, fontWeight: 700, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: G3 }}>Rune Pettersson</span>
              <div style={{ width: 1, height: 14, background: G2 }} />
              <span style={{ fontFamily: DF, fontWeight: 400, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: G3 }}>Infology</span>
            </div>
          </div>
        </nav>

        {/* ── HERO ── */}
        <section style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "55% 45%", borderBottom: `1.5px solid ${K}` }}>
          {/* Left — blue */}
          <div style={{ background: B, padding: "100px 60px 60px", display: "flex", flexDirection: "column", justifyContent: "space-between", borderRight: `1.5px solid ${K}`, position: "relative", overflow: "hidden" }}>
            {/* Ghost 16 */}
            <div aria-hidden style={{ position: "absolute", bottom: -60, right: -40, fontFamily: DF, fontWeight: 900, fontSize: "38vw", lineHeight: 0.78, color: "rgba(255,255,255,0.045)", letterSpacing: "-0.07em", pointerEvents: "none", userSelect: "none" }}>16</div>
            {/* Top label */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, animation: "fadeIn 0.6s ease both" }}>
              <div style={{ width: 28, height: 1.5, background: "rgba(255,255,255,0.35)" }} />
              <span style={{ fontFamily: DF, fontWeight: 700, fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>{t.chapter}</span>
            </div>
            {/* Wordmark */}
            <div style={{ animation: "fadeUp 0.9s 0.1s ease both" }}>
              <div style={{ fontFamily: DF, fontWeight: 900, fontSize: "clamp(88px, 14vw, 172px)", lineHeight: 0.82, color: W, textTransform: "uppercase", letterSpacing: "-0.03em" }}>
                PRIN<br />CI<br />PLES
              </div>
              <div style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 2, background: "rgba(255,255,255,0.35)" }} />
                <span style={{ fontFamily: DF, fontWeight: 400, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)" }}>6 {t.progress}</span>
              </div>
            </div>
          </div>

          {/* Right — white */}
          <div style={{ padding: "100px 56px 60px", background: W, display: "flex", flexDirection: "column", justifyContent: "space-between", animation: "fadeUp 0.9s 0.22s ease both" }}>
            {/* Top meta */}
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <span style={{ fontFamily: DF, fontWeight: 700, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: B }}>{t.meta1}</span>
              <span style={{ fontFamily: DF, fontWeight: 400, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: G3 }}>{t.meta2}</span>
            </div>

            {/* Intro */}
            <div style={{ maxWidth: 400 }}>
              <p style={{ fontSize: 19, lineHeight: 1.7, color: T, marginBottom: 28, fontWeight: 400, letterSpacing: "-0.01em" }}>
                {principles[0].lead[lang]}
              </p>
              <div style={{ borderLeft: `3px solid ${B}`, paddingLeft: 18, paddingTop: 2, paddingBottom: 2 }}>
                <p style={{ fontSize: 13.5, lineHeight: 1.7, fontStyle: "italic", color: G4 }}>{t.yinYang}</p>
              </div>
            </div>

            {/* Scroll cue */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 1, height: 52, background: G2 }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <span style={{ fontFamily: DF, fontWeight: 700, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: G3 }}>{t.scrollCue}</span>
                <div style={{ display: "flex", gap: 4 }}>
                  {principles.map((_, i) => (
                    <div key={i} style={{ width: 20, height: 2, background: activeIndex === i ? B : G2, transition: "background 0.3s" }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── PRINCIPLES LIST ── */}
        <section style={{ borderBottom: `1.5px solid ${K}` }}>
          {/* Header bar */}
          <div style={{ display: "flex", alignItems: "center", padding: "14px 32px", borderBottom: `1px solid ${G2}`, background: W, gap: 14 }}>
            <span style={{ fontFamily: DF, fontWeight: 900, fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: B }}>01–06</span>
            <div style={{ flex: 1, height: 1, background: G2 }} />
            <span style={{ fontFamily: DF, fontWeight: 700, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: G3 }}>{t.sectionLabel}</span>
          </div>

          {principles.map((p, i) => {
            const isActive = activeIndex === i;
            const isVisible = visibleRows.has(i);
            return (
              <div key={i}>
                {/* Row */}
                <div
                  ref={el => { rowRefs.current[i] = el; }}
                  data-idx={i}
                  className={`p-row p-row-reveal${isActive ? " active" : ""}${isVisible ? " visible" : ""}`}
                  onClick={() => openDetail(i)}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "72px 1fr 48px",
                    alignItems: "center",
                    padding: "30px 32px",
                    borderBottom: `1px solid ${G2}`,
                    cursor: "pointer",
                    background: isActive ? B : W,
                    gap: 28,
                    transitionDelay: `${i * 0.06}s`,
                  }}
                >
                  <div className="p-num" style={{ fontFamily: DF, fontWeight: 900, fontSize: 52, lineHeight: 1, letterSpacing: "-0.04em", color: G2, transition: "color 0.22s" }}>{p.num}</div>
                  <div>
                    <div className="p-title" style={{ fontFamily: DF, fontWeight: 900, fontSize: 26, textTransform: "uppercase", letterSpacing: "0.03em", color: T, lineHeight: 1, marginBottom: 8, transition: "color 0.22s" }}>{p.title[lang]}</div>
                    <div className="p-lead" style={{ fontSize: 14, lineHeight: 1.58, color: G4, maxWidth: 580, transition: "color 0.22s" }}>{p.lead[lang]}</div>
                    <div className="p-tag" style={{ fontFamily: DF, fontWeight: 700, fontSize: 9.5, letterSpacing: "0.2em", textTransform: "uppercase", color: G3, marginTop: 10, transition: "color 0.22s" }}>{p.tag[lang]}</div>
                  </div>
                  <div className="p-arrow" style={{ fontFamily: DF, fontWeight: 700, fontSize: 20, color: G3, transform: isActive ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.3s ease, color 0.22s", textAlign: "center" }}>↓</div>
                </div>

                {/* Detail panel */}
                {isActive && (
                  <div ref={detailRef} style={{ background: OW, borderBottom: `1px solid ${G2}`, animation: "expandDown 0.28s ease both" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "260px 1fr" }}>
                      {/* Sidebar */}
                      <div style={{ padding: "44px 32px", borderRight: `1px solid ${G2}`, background: W, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                        <div>
                          <div style={{ fontFamily: DF, fontWeight: 900, fontSize: 80, lineHeight: 0.95, color: B, letterSpacing: "-0.05em", marginBottom: 10 }}>{p.num}</div>
                          <div style={{ fontFamily: DF, fontWeight: 900, fontSize: 20, textTransform: "uppercase", letterSpacing: "0.04em", color: T, marginBottom: 12, lineHeight: 1.1 }}>{p.title[lang]}</div>
                          <div style={{ display: "inline-block", background: B, color: W, fontFamily: DF, fontWeight: 700, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", padding: "4px 10px", marginBottom: 14 }}>{p.tag[lang]}</div>
                          <div style={{ fontFamily: DF, fontWeight: 700, fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: G3 }}>{p.chapter[lang]}</div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 32 }}>
                          <div style={{ display: "flex", gap: 6 }}>
                            <button className="detail-btn" onClick={() => navDetail(-1)} disabled={i === 0} style={{ flex: 1, padding: "9px 0", border: `1px solid ${G2}`, background: W, fontFamily: DF, fontWeight: 700, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: G4, opacity: i === 0 ? 0.3 : 1 }}>{t.prev}</button>
                            <button className="detail-btn" onClick={() => navDetail(1)} disabled={i === principles.length - 1} style={{ flex: 1, padding: "9px 0", border: `1px solid ${G2}`, background: W, fontFamily: DF, fontWeight: 700, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: G4, opacity: i === principles.length - 1 ? 0.3 : 1 }}>{t.next}</button>
                          </div>
                          <button className="detail-btn" onClick={() => setActiveIndex(null)} style={{ padding: "10px 0", border: `1.5px solid ${K}`, background: W, fontFamily: DF, fontWeight: 700, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: T }}>{t.close}</button>
                        </div>
                      </div>

                      {/* Content */}
                      <div style={{ padding: "44px 52px", overflowY: "auto", maxHeight: 580 }}>
                        {p.sections.map((s, si) => (
                          <div key={si}>
                            {s.head[lang] && (
                              <div style={{ fontFamily: DF, fontWeight: 700, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: B, marginBottom: 10, paddingBottom: 8, borderBottom: `1px solid ${G2}`, marginTop: si > 0 ? 32 : 0 }}>{s.head[lang]}</div>
                            )}
                            {s.paras[lang].map((para, pi) => (
                              <p key={pi} style={{ fontSize: 15, lineHeight: 1.8, color: G4, marginBottom: 13, maxWidth: 580 }}>{para}</p>
                            ))}
                            {s.bullets[lang].length > 0 && (
                              <ul style={{ listStyle: "none", margin: "10px 0 16px", display: "flex", flexDirection: "column", gap: 9 }}>
                                {s.bullets[lang].map((b, bi) => (
                                  <li key={bi} style={{ display: "flex", gap: 14, fontSize: 14, lineHeight: 1.62, color: G4 }}>
                                    <div style={{ width: 2.5, minHeight: 18, background: B, flexShrink: 0, marginTop: 3, borderRadius: 1 }} />
                                    {b}
                                  </li>
                                ))}
                              </ul>
                            )}
                            {s.after[lang].map((para, pi) => (
                              <p key={pi} style={{ fontSize: 15, lineHeight: 1.8, color: G4, marginBottom: 13, maxWidth: 580 }}>{para}</p>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* ── COMMUNICATION MODEL ── */}
        <section style={{ borderBottom: `1.5px solid ${K}` }}>
          <div style={{ display: "flex", alignItems: "center", padding: "14px 32px", borderBottom: `1px solid ${G2}`, background: W, gap: 14 }}>
            <span style={{ fontFamily: DF, fontWeight: 900, fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: B }}>Model</span>
            <div style={{ flex: 1, height: 1, background: G2 }} />
            <span style={{ fontFamily: DF, fontWeight: 700, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: G3 }}>{t.modelLabel}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", background: W }}>
            {modelSteps[lang].map((step, i) => (
              <div key={i} className="model-cell" style={{ padding: "44px 20px", borderRight: i < 4 ? `1px solid ${G2}` : "none", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12, position: "relative" }}>
                <div className="model-circle" style={{ width: 58, height: 58, border: `2px solid ${B}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DF, fontWeight: 900, fontSize: 22, color: B, background: BL, transition: "background 0.2s, color 0.2s" }}>{step.letter}</div>
                <div style={{ fontFamily: DF, fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.12em", color: T }}>{step.label}</div>
                <div style={{ fontSize: 12, lineHeight: 1.55, color: G3, maxWidth: 108 }}>{step.sub}</div>
                {i < 4 && (
                  <div style={{ position: "absolute", right: -13, top: "50%", transform: "translateY(-50%)", zIndex: 2, width: 26, height: 26, background: W, border: `1px solid ${G2}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: B, fontWeight: 700 }}>→</div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── FEATURED ── */}
        <section style={{ display: "grid", gridTemplateColumns: "3fr 2fr", borderBottom: `1.5px solid ${K}` }}>
          <div style={{ padding: "68px 60px", borderRight: `1.5px solid ${K}`, background: W }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
              <div style={{ background: B, color: W, fontFamily: DF, fontWeight: 700, fontSize: 9, letterSpacing: "0.24em", textTransform: "uppercase", padding: "5px 11px" }}>{t.featuredTag}</div>
              <div style={{ flex: 1, height: 1, background: G2 }} />
            </div>
            <div style={{ fontFamily: DF, fontWeight: 900, fontSize: 76, textTransform: "uppercase", lineHeight: 0.86, letterSpacing: "-0.025em", color: T, marginBottom: 32, whiteSpace: "pre-line" }}>{t.featuredTitle}</div>
            <p style={{ fontSize: 16, lineHeight: 1.78, color: G4, maxWidth: 460, marginBottom: 28 }}>{t.featuredBody}</p>
            <blockquote style={{ borderLeft: `4px solid ${B}`, padding: "18px 24px", background: G1, fontSize: 15, lineHeight: 1.72, fontStyle: "italic", color: T, maxWidth: 480, margin: 0 }}>{t.featuredQuote}</blockquote>
          </div>
          <div style={{ padding: "44px 36px", background: OW, display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: DF, fontWeight: 700, fontSize: 9, letterSpacing: "0.24em", textTransform: "uppercase", color: G3, marginBottom: 18, paddingBottom: 14, borderBottom: `1px solid ${G2}` }}>{t.relatedLabel}</div>
            {related.map(link => (
              <div key={link.i} className="related-item" onClick={() => openDetail(link.i)} style={{ padding: "15px 0", borderBottom: `1px solid ${G2}`, cursor: "pointer" }}>
                <div style={{ fontFamily: DF, fontWeight: 900, fontSize: 10, letterSpacing: "0.16em", color: B, marginBottom: 3 }}>{link.num}</div>
                <div style={{ fontFamily: DF, fontWeight: 700, fontSize: 16, textTransform: "uppercase", letterSpacing: "0.04em", color: T, marginBottom: 4 }}>{link.title[lang]}</div>
                <div style={{ fontSize: 12, lineHeight: 1.58, color: G3 }}>{link.desc[lang]}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer style={{ background: K, display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
          {t.footerLabels.map((label, i) => (
            <div key={i} style={{ padding: "34px 28px", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none", display: "flex", flexDirection: "column", gap: 7 }}>
              <div style={{ fontFamily: DF, fontWeight: 700, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>{label}</div>
              <div style={{ fontFamily: DF, fontWeight: 700, fontSize: 16, letterSpacing: "0.03em", color: i === 2 ? B : W }}>{t.footerVals[i]}</div>
            </div>
          ))}
        </footer>

      </div>
    </>
  );
}