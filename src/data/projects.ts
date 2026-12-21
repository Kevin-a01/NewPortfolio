import type { Localized } from './profile'

export type Category = 'fullstack' | 'frontend' | 'team'
export type Project = {
  slug: string
  title: string
  category: Category
  type: Localized
  description: Localized
  details: Localized
  technologies: string[]
  github?: string
  demo?: string
  cover: 'sales' | 'fashion' | 'jewelry' | 'shop' | 'chat' | 'jobs' | 'default'
  // Optional: add a real screenshot to public/images/projects and enter its relative path.
  image?: string
}

export const projects: Project[] = [
  {
    slug: 'pawsisters-sales-tracker',
    title: 'Pawsisters Sales Tracker',
    category: 'fullstack',
    type: { en: 'Business tool · Personal project', sv: 'Affärsverktyg · Hobbyprojekt' },
    description: { en: 'A practical sales tracker for an Artist Alley shop, built to make event sales easier to record and review.', sv: 'En säljtracker för en Artist Alley-butik som gör eventförsäljning enklare att registrera och följa upp.' },
    details: { en: 'The application lets users log events, products, prices and payment methods. Sales appear in a table, can be filtered by payment method and can be saved at the end of the day for later analysis.', sv: 'Applikationen låter användaren registrera event, produkter, priser och betalningsmetoder. Försäljningen visas i en tabell, kan filtreras efter betalningsmetod och sparas för senare analys vid dagens slut.' },
    technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
    github: 'https://github.com/Kevin-a01/Pawsisters_sales_tracker',
    cover: 'sales',
  },
  {
    slug: 'pawsisters-shop',
    title: 'Pawsisters / FreakyFashion',
    category: 'fullstack',
    type: { en: 'E-commerce · Course project', sv: 'E-handel · Kursprojekt' },
    description: { en: 'A Next.js e-commerce project exploring the fundamentals of fullstack development with React.', sv: 'E-handelsprojekt i Next.js där jag utforskade grunderna i fullstack-utveckling med React.' },
    details: { en: 'I chose to build an e-commerce site for a course to learn the fundamentals of Next.js, building product experiences with React and Tailwind CSS.', sv: 'Jag valde att bygga en e-handel under en kurs för att lära mig grunderna i Next.js och skapa produktupplevelser med React och Tailwind CSS.' },
    technologies: ['Next.js', 'React', 'Node.js', 'Tailwind CSS'],
    github: 'https://github.com/Kevin-a01/pawsisters-freakyfashion',
    cover: 'shop',
  },
  {
    slug: 'jobtracker',
    title: 'JobTracker',
    category: 'fullstack',
    type: { en: 'Productivity tool · Personal project', sv: 'Produktivitetsverktyg · Hobbyprojekt' },
    description: { en: 'A personal job application tracker, from initial application to interview, with authentication and live data updates.', sv: 'En personlig jobbansökningstracker, från ansökan till intervju, med autentisering och realtidsuppdateringar.' },
    details: { en: 'Built with Vue.js and Supabase, JobTracker is designed to manage the job application pipeline and keep application status organized.', sv: 'JobTracker byggdes med Vue.js och Supabase för att hantera hela jobbansökningsflödet och hålla ordning på ansökningsstatus.' },
    technologies: ['Vue.js', 'Supabase', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/Kevin-a01/JobTracker',
    cover: 'jobs',
  },
  {
    slug: 'freakyfashion',
    title: 'FreakyFashion 1.0',
    category: 'fullstack',
    type: { en: 'E-commerce · Course project', sv: 'E-handel · Kursprojekt' },
    description: { en: 'A fashion e-commerce project developed during my JavaScript 2 course with React and a Node.js backend.', sv: 'En modeinriktad e-handel utvecklad under kursen JavaScript 2 med React och en Node.js-backend.' },
    details: { en: 'A course project focused on learning React and building a web shop with Express, Node.js and Tailwind CSS.', sv: 'Ett kursprojekt fokuserat på att lära mig React och bygga en webbshop med Express, Node.js och Tailwind CSS.' },
    technologies: ['React', 'Express', 'Node.js', 'Tailwind CSS'],
    github: 'https://github.com/Kevin-a01/freakyfashion1.0',
    cover: 'fashion',
  },
  {
    slug: 'elitejewelry',
    title: 'EliteJewelry',
    category: 'team',
    type: { en: 'E-commerce · Team project', sv: 'E-handel · Grupprojekt' },
    description: { en: 'A collaborative jewelry storefront built as part of a course focused on agile teamwork and UX/UI design.', sv: 'En smyckesbutik byggd tillsammans med klasskamrater i en kurs med fokus på agilt samarbete och UX/UI-design.' },
    details: { en: 'Together with classmates, I worked on wireframes and an e-commerce experience using EJS, Express, Node.js and Tailwind CSS. The project gave us practical experience with agile project methods.', sv: 'Tillsammans med klasskamrater arbetade jag med wireframes och en e-handel med EJS, Express, Node.js och Tailwind CSS. Projektet gav oss praktisk erfarenhet av agila projektmetoder.' },
    technologies: ['EJS', 'Express', 'Node.js', 'SQLite', 'Tailwind CSS'],
    github: 'https://github.com/Dima-ja/EliteJewelry',
    cover: 'jewelry',
  },
  {
    slug: 'pawsisters-support-bot',
    title: 'Pawsisters Support Bot',
    category: 'frontend',
    type: { en: 'AI chat · Personal project', sv: 'AI-chatt · Hobbyprojekt' },
    description: { en: 'A simple chatbot for the Pawsisters webshop, built to practice modern frontend technologies and simulate customer support.', sv: 'En enkel chatbot för Pawsisters webbshop för att träna moderna frontendtekniker och simulera kundsupport.' },
    details: { en: 'A frontend hobby project using React, Next.js, Tailwind CSS and the Groq AI API to explore a conversational customer support experience.', sv: 'Ett frontendprojekt med React, Next.js, Tailwind CSS och Groq AI API för att utforska kundsupport i chattform.' },
    technologies: ['React', 'Next.js', 'Groq AI API', 'Tailwind CSS'],
    github: 'https://github.com/Kevin-a01/support-bot',
    demo: 'https://support-bot-lime.vercel.app/',
    cover: 'chat',
  },
]
