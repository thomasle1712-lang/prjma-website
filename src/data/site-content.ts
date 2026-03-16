// ============================================================
// PRJMA Website - Alle extrahierten Inhalte & Daten
// Quelle: https://www.prjma.de/
// ============================================================

export const siteConfig = {
  name: "P R J M A Unternehmensberatungs GmbH",
  shortName: "PRJMA",
  tagline: "Wir lassen Sie nicht im Regen stehen!",
  description:
    "Spezialisten für Buchhaltung, Lohnbuchhaltung, Controlling & Digitalisierung",
  url: "https://www.prjma.de",
  calendly: "https://calendly.com/unternehmensberatung-i303",
};

// ============================================================
// KONTAKTDATEN
// ============================================================
export const contact = {
  address: {
    street: "Schlehenstrasse 6",
    zip: "90542",
    city: "Eckental / Brand",
    country: "Deutschland / Germany",
  },
  phone: "+49 9126 / 298 40 – 0",
  phoneTel: "tel:+499126298400",
  fax: "+49 (0) 9126-29840-10",
  email: "unternehmensberatung@prjma.de",
  googleMaps: "https://goo.gl/maps/2UHVKzXKZcpCjqpe6",
};

// ============================================================
// SOCIAL MEDIA
// ============================================================
export const socialMedia = {
  instagram: "https://www.instagram.com/prjma_unternehmensberatung/",
  facebook: "https://www.facebook.com/prjma",
  linkedin:
    "https://www.linkedin.com/company/leonidas-prjma-unternehmensberatungs-gmbh/about/",
};

// ============================================================
// IMPRESSUM
// ============================================================
export const impressum = {
  firma: "P R J M A Unternehmensberatungs GmbH",
  geschaeftsfuehrer: ["Petra Hofmann", "Ralf Schamberger"],
  registergericht: "Fürth",
  registernummer: "HRB 16491",
  ustId: "DE314763025",
  datenschutzbeauftragter: "Thilo Steinmann",
  fotografie: "© Thomas Riese",
  webdesign: "www.vivids.io",
  iconsLizenz: "Creative Commons BY 3.0 (Freepik/FlatIcon)",
  disclaimer:
    "Unsere Tätigkeiten führen wir gemäß § 6 Abs. 4 Steuerberatungsgesetz (StBerG) aus.",
};

// ============================================================
// NAVIGATION
// ============================================================
export const navigation = [
  { label: "Leistungen", href: "/leistungen" },
  { label: "Wir für Sie", href: "/wir-fuer-sie" },
  { label: "Wer wir sind", href: "/wer-wir-sind" },
  { label: "Karriere", href: "/karriere" },
  { label: "Kontakt", href: "/kontakt" },
];

export const footerLinks = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
  {
    label: "AGB",
    href: "https://cdn.prod.website-files.com/5f2a5029687d5d67f93c6bfc/610fd8cd67acf56f544fbbce_Allgemeine%20Gescha%CC%88ftsbedingungen%20der%20P%20R%20J%20M%20A%20Unternehmensberatungs%20GmbH.pdf",
    external: true,
  },
];

// ============================================================
// STARTSEITE
// ============================================================
export const homepage = {
  hero: {
    headline: "Wir lassen Sie nicht im Regen stehen!",
    welcome: "Herzlich willkommen bei den Spezialisten!",
    subtext:
      "Während Sie sich um Ihr Geschäft kümmern, kümmern wir uns um Ihr(e)",
    services: [
      "Finanzbuchhaltung",
      "Lohnbuchhaltung",
      "Controlling",
      "Digitalisierung",
    ],
  },
  karriereTeaser: {
    headline: "Wollen Sie ein Teil von unserem Team sein? Wir suchen:",
    description:
      "Dass Sie zuverlässig, teamfähig und belastbar sind, wissen wir bereits. Sie hätten sich sonst nicht, wie wir, für die Welt des Rechnungswesens entschieden.",
    stelle:
      "Ein Bilanzbuchhalter (m/w/d) oder Steuerfachwirt (m/w/d) (VZ oder TZ)",
    cta: "Mehr erfahren",
    ctaHref: "/karriere",
  },
  kontaktTeaser:
    "Nach einem persönlichen Beratungsgespräch lassen wir Ihnen gerne ein individuelles auf Sie zugeschnittenes Angebot zukommen.",
};

// ============================================================
// LEISTUNGEN
// ============================================================
export const leistungen = [
  {
    id: "buchhaltung",
    title: "Buchhaltung",
    iconWeiss: "/images/icons/accounts-folders_weiss.svg",
    iconRot: "/images/icons/accounts-folders_rot.svg",
    description:
      "Sie bekommen schon Bauchschmerzen bei dem bloßen Gedanken daran? Unsere Buchhaltungsroutiniers machen das nicht nur sehr gut und versiert, sondern auch noch richtig gerne!",
  },
  {
    id: "lohnbuchhaltung",
    title: "Lohnbuchhaltung",
    iconWeiss: "/images/icons/gehaltsabrechnung_weiss.svg",
    iconRot: "/images/icons/gehaltsabrechnung_rot.svg",
    description:
      "Lohnbuchhaltung erfordert viel Hintergrundwissen in den Bereichen Steuerrecht, Arbeitsrecht, Sozialversicherungen und Reisekostenabrechnung.",
  },
  {
    id: "controlling",
    title: "Controlling",
    iconWeiss: "/images/icons/calculator_weiss.svg",
    iconRot: "/images/icons/calculator_rot.svg",
    description:
      "Erfassung, Auswertung, Analyse und Aggregation von Positionen, Budget-Planung und Reports.",
  },
  {
    id: "digitalisierung",
    title: "Digitalisierung",
    iconWeiss: "/images/icons/digitalisierung_weiss.svg",
    iconRot: "/images/icons/digitalisierung_rot.svg",
    description:
      "Den Prozess der Digitalisierung im eigenen Unternehmen zu wagen, ist allerdings oftmals eine Hürde.",
  },
];

// ============================================================
// WIR FÜR SIE - Branchen
// ============================================================
export const branchen = [
  {
    id: "handwerk",
    title: "Handwerk",
    description:
      "Individuelle Ausrichtung, flexibel zwischen Digitalisierung und traditionellen Methoden.",
  },
  {
    id: "gastronomie",
    title: "Gastronomie",
    description:
      "Übernahme von Buchhaltung, Lohnbuchhaltung und Kostenrechnung.",
  },
  {
    id: "onlinehandel",
    title: "Online-Handel",
    description:
      "Spezialbetreuung für compliance-gerechte Buchhaltung mit besonderen Regelungen.",
  },
  {
    id: "freelancer",
    title: "Freelancer",
    description:
      "Digitale Dokumentenverwaltung – Ihre Dokumente laden Sie nur digital hoch.",
  },
  {
    id: "startups",
    title: "Start-ups",
    description:
      "Unterstützung bei Finanzierung, Fördermittelanträgen und Unternehmensbewertung.",
  },
  {
    id: "mittelstand",
    title: "Mittelstand",
    description:
      "Gerade im Mittelstand stellt sich oft die Frage, ob es sinnvoller wäre, Buchhaltung, Personalwesen und Controlling in externe Hände zu legen.",
  },
];

export const wirFuerSieIntro =
  "Gerade im Mittelstand stellt sich im Hinblick auf die Themenbereiche Buchhaltung, Personalwesen und Controlling oft die Frage, ob es vielleicht sinnvoller wäre, diese Aufgabengebiete in externe Hände zu legen.";

export const teamQualifikationen = [
  "Bachelor of Arts / BWL",
  "Bilanzbuchhalter",
  "Industriekauffrau",
  "Steuerfachangestellte",
  "Steuerfachwirtin",
  "Master of Science / Financing & Controlling",
];

// ============================================================
// TEAM - WER WIR SIND
// ============================================================
export interface TeamMember {
  name: string;
  position: string;
  qualifikation?: string;
  schwerpunkte?: string;
  photo: string;
  isGeschaeftsfuehrung?: boolean;
}

export const geschaeftsfuehrung: TeamMember[] = [
  {
    name: "Petra Hofmann",
    position: "Geschäftsführerin",
    schwerpunkte: "Buchhaltung, Lohnbuchhaltung und Unternehmensberatung",
    photo: "/images/team/Petra_Hofmann_web.jpg",
    isGeschaeftsfuehrung: true,
  },
  {
    name: "Ralf Schamberger",
    position: "Geschäftsführer",
    schwerpunkte: "Digitalisierung, Controlling, Finanzierung",
    photo: "/images/team/Ralf_Schamberger_web.jpg",
    isGeschaeftsfuehrung: true,
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Christine Falkner",
    position: "Syndikus-Steuerberater",
    photo: "/images/team/Christine_Falkner_web1.jpeg",
  },
  {
    name: "Karin Jonkman",
    position: "Assistenz Geschäftsführung",
    qualifikation: "Industriekauffrau",
    photo: "/images/team/Karin_Jonkman_web.jpg",
  },
  {
    name: "Adrijana Aracic",
    position: "Buchhaltung, Lohnbuchhaltung, Ausbildungsbetreuung",
    qualifikation: "Kauffrau Büromanagement",
    photo: "/images/team/Adrijana_Aracic_web.jpg",
  },
  {
    name: "Sabine Suhl",
    position: "Buchhaltung, Unternehmensberatung",
    qualifikation: "Steuerfachwirtin",
    photo: "/images/team/Sabine_Suhl_2_web.jpg",
  },
  {
    name: "Alexandra Elterlein",
    position: "Buchhaltung",
    qualifikation: "Steuerfachangestellte",
    photo: "/images/team/Alexandra_Elterein_web.jpeg",
  },
  {
    name: "Lisa Metz",
    position: "Buchhaltung, Unternehmensberatung",
    qualifikation: "Bilanzbuchhalterin",
    photo: "/images/team/Lisa_Metz_web.jpg",
  },
  {
    name: "Anna Metz",
    position: "Buchhaltung, Reisekostenabrechnung, EDV-Betreuung",
    qualifikation: "Kauffrau Groß-/Außenhandel",
    photo: "/images/team/Anna_Metz_web.JPG",
  },
  {
    name: "Tanja Stenglein",
    position: "Lohnbuchhaltung, Ausbildungsbetreuung",
    qualifikation: "Wirtschaftsfachwirtin, zertifizierte Entgeltabrechnerin",
    photo: "/images/team/Tanja_Raum_web.jpg",
  },
  {
    name: "Sandra Raum",
    position: "Lohnbuchhaltung, Controlling",
    qualifikation: "Bachelor of Arts (BWL)",
    photo: "/images/team/Sandra_Raum_web.jpg",
  },
  {
    name: "Elke Kroczek",
    position: "Teamassistenz",
    qualifikation: "Bürokauffrau",
    photo: "/images/team/Elke_580-900.jpg",
  },
  {
    name: "Michelle Zimmermann",
    position: "Buchhaltung",
    qualifikation: "Auszubildende Kauffrau Büromanagement",
    photo: "/images/team/MichelleZ_Original.jpeg",
  },
  {
    name: "Tim Hofmann",
    position: "Unternehmensberatung",
    qualifikation: "Steuerfachangestellter, Student BWL",
    photo: "/images/team/Tim_620-910.jpg",
  },
  {
    name: "Maximilian Hofmann",
    position: "Controlling",
    qualifikation: "Student Wirtschaftsingenieurwesen",
    photo: "/images/team/657-850.jpg",
  },
];

export const maskottchen = {
  names: "BetsySue & CleoLee",
  rolle: "Security & Gute-Laune-Garantoren",
  photo: "/images/team/Hundis.jpg",
};

// ============================================================
// KARRIERE / JOBS
// ============================================================
export const karriere = {
  intro:
    "Du fragst dich, was tun die mit dem PRJMA eigentlich? Die Antwort: Wir sind Spezialisten in Sachen Buchhaltung, Lohnbuchhaltung, Finanzierung, Controlling & Digitalisierung!",
  stelle: {
    titel: "Bilanzbuchhalter (m/w/d) oder Steuerfachwirt (m/w/d) (VZ oder TZ)",
    startdatum: "01.09.2024",
    aufgaben: [
      "Vorbereitung von Jahresabschlüssen und betrieblichen Steuererklärungen",
      "Zusammenarbeit mit externen Abschlussprüfern",
      "Bearbeitung von Buchhaltungen verschiedener Gesellschaftsformen",
      "Aktive Mitgestaltung von Mandantenbeziehungen",
      "Arbeit mit DATEV-Plattformen, Unternehmen-Online & SmartTransfer",
    ],
    anforderungen: [
      "Abschluss als Bilanzbuchhalter/Steuerfachwirt oder BWL-Studium",
      "Berufserfahrung im Jahresabschlussbereich",
      "Kenntnisse Handelsgesetzbuch",
      "DATEV- und Microsoft-Office-Kenntnisse",
      "Selbstständige Arbeitsweise, Neugierde für Digitalisierung",
    ],
    benefits: [
      "Wertschätzende Zusammenarbeit in einem ungezwungenen Team",
      "Intensive Einarbeitung und individuelle Weiterbildung",
      "Moderne, großzügige Arbeitsplätze",
      "Leistungsgerechte Vergütung, Fitnessstudiobezuschussung",
      "Flexible Arbeitszeiten, Arbeitszeitkonto",
    ],
    ansprechperson: "Frau Hofmann",
    bewerbungEmail: "unternehmensberatung@prjma.de",
  },
};

// ============================================================
// DESIGN TOKENS (aus der bestehenden Website)
// ============================================================
export const designTokens = {
  colors: {
    primary: "#C8102E", // Rot (PRJMA-Rot)
    dark: "#1A1A1A", // Dunkel / Fast-Schwarz
    white: "#FFFFFF",
    background: "#F5F5F5", // Heller Hintergrund
  },
  fonts: {
    heading: "DM Sans",
    body: "Lato",
  },
};
