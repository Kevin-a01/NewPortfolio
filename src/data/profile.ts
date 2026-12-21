export type Language = "en" | "sv";
export type Localized = { en: string; sv: string };
export const asset = (path: string) =>
  import.meta.env.BASE_URL + path.replace(/^\//, "");

export const profile = {
  name: "Kevin Andersson",
  location: "Halmstad, Sweden",
  email: "kevin200032@live.se",
  github: "https://github.com/Kevin-a01",
  linkedin: "https://www.linkedin.com/in/kevin-andersson-731951192/",
  role: {
    en: "Frontend / Fullstack Developer",
    sv: "Frontend / Fullstack-utvecklare",
  },
  intro: {
    en: "I build thoughtful, functional web experiences — from responsive interfaces to the APIs that power them.",
    sv: "Jag bygger genomtänkta och funktionella webbupplevelser, från responsiva gränssnitt till API:erna som driver dem.",
  },
  about: {
    en: "Im a frontend and fullstack developer with a degree from EC Utbildning. I enjoy turning ideas into real applications, exploring new technologies and building solutions that work for the people using them.",
    sv: "Jag är frontend- och fullstack-utvecklare med examen från EC Utbildning. Jag tycker om att förvandla idéer till riktiga applikationer, utforska ny teknik och bygga lösningar som fungerar för människorna som använder dem.",
  },
};

export const skills = [
  {
    title: { en: "Frontend", sv: "Frontend" },
    items: [
      "React",
      "Next.js",
      "Angular",
      "Vue.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    title: { en: "Backend & data", sv: "Backend & data" },
    items: [
      "Node.js",
      "Express",
      "C# / .NET Web API",
      "Entity Framework Core",
      "PHP",
      "PostgreSQL",
      "SQLite",
      "SQL Server",
    ],
  },
  {
    title: { en: "Tools & workflow", sv: "Verktyg & arbetssätt" },
    items: ["Git", "GitHub", "REST APIs", "Scrum", "UI/UX"],
  },
];
