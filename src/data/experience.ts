import type { Localized } from "./profile";

export type Experience = {
  period: Localized;
  title: Localized;
  organization: string;
  location?: string;
  description: Localized;
};

export const experience: Experience[] = [
  {
    period: { en: "Feb 2026 – May 2026", sv: "Feb 2026 – Maj 2026" },
    title: {
      en: "Fullstack-developer intern (LIA)",
      sv: "Fullstack-utvecklare (LIA)",
    },
    organization: "Svensk Media Partner",
    location: "Halmstad",
    description: {
      en: "Developed an automated audit tool that crawls source code from a URL, with keyword scanning to help analyze GDPR and cookie compliance.",
      sv: "Utvecklade ett automatiserat audit-verktyg som crawlar källkod från en URL, med sökordsskanning för analys av GDPR- och cookie-efterlevnad.",
    },
  },
  {
    period: { en: "Aug 2024 – Jun 2026", sv: "Aug 2024 – Juni 2026" },
    title: {
      en: "Frontend / Fullstack Development",
      sv: "Frontend / Fullstack-utveckling",
    },
    organization: "EC Utbildning",
    description: {
      en: "Vocational higher education covering frontend, backend, REST APIs, UX/UI, agile project methods, internship and a degree project.",
      sv: "Yrkeshögskoleutbildning inom frontend, backend, REST API:er, UX/UI, agila projektmetoder, LIA och examensarbete.",
    },
  },
];

export type DocumentItem = {
  id: string;
  title: Localized;
  description: Localized;
  file: string;
  preview?: string;
  format: string;
  kind: "cv" | "degree";
};

export const documents: DocumentItem[] = [
  {
    id: "cv",
    title: { en: "Curriculum vitae", sv: "Mitt CV" },
    description: {
      en: "My experience, education and technical skills. In Swedish.",
      sv: "Min erfarenhet, utbildning och tekniska kompetens.",
    },
    file: "documents/Kevin_Andersson_Cv.pdf",
    preview: "documents/fullstack_cv.jpg",
    format: "PDF",
    kind: "cv",
  },
  {
    id: "degree",
    title: { en: "Degree certificate", sv: "Examensbevis" },
    description: {
      en: "Frontend / Fullstack Development, EC Utbildning.",
      sv: "Frontend / Fullstack-utveckling, EC Utbildning.",
    },
    file: "documents/Examens_Bevis.png",
    preview: "documents/Examens_Bevis.png",
    format: "PNG",
    kind: "degree",
  },
];
