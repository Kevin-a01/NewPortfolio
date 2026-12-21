# Kevin Andersson — Developer portfolio

En statisk, tvåspråkig portfolio med React 19, TypeScript, Vite, Tailwind CSS 4, Motion, Lenis och Lucide. Förberedd för GitHub Pages på `https://kevin-a01.github.io/MyPortfolio/`. Ingen server, databas eller hemliga API-nycklar behövs.

## Starta på din dator

Använd Node.js 22 (eller nyare).

```bash
npm ci
npm run dev
```

Öppna adressen som Vite visar (vanligen http://localhost:5173/MyPortfolio/).

Kontrollera bygget:

```bash
npm run build
npm run preview
```

## Publicera på GitHub Pages

Den här mappen innehåller källkoden till din nya portfolio. Det befintliga GitHub-repot har **inte** ändrats.

1. Skapa gärna en backup av din gamla portfolio innan du ersätter den (t.ex. en branch `backup-old-portfolio`).
2. Klona ditt befintliga repo `Kevin-a01/MyPortfolio` om du inte redan har det lokalt.
3. Ersätt den gamla källkoden i repot med innehållet i denna mapp. Behåll mappen `.git` som finns i din lokala klon. Se till att även den dolda mappen `.github` följer med och att gamla, överflödiga källfiler tas bort. Packa inte in själva `kevin-portfolio`-mappen i en undermapp i repot.
4. Kör `npm ci` och `npm run build` lokalt.
5. Gå till GitHub-repots **Settings → Pages → Build and deployment → Source** och välj **GitHub Actions**. Detta ersätter den tidigare branch-baserade publiceringen om du använder den.
6. Committa och pusha till `main`.

```bash
git add .
git commit -m "Rebuild portfolio with React and TypeScript"
git push origin main
```

Den medföljande workflow-filen `.github/workflows/deploy.yml` bygger och publicerar automatiskt. Gå till fliken **Actions** i GitHub och vänta tills körningen är grön. Din befintliga Pages-adress används.

Om du byter namn på ditt repository behöver du även ändra `base` i `vite.config.ts` och `og:url` i `index.html`. För en användarwebbplats utan repo-sökväg använder du `base: '/'`.

## Uppdatera portfolion

### Lägg till projekt

Alla projekt ligger i `src/data/projects.ts`. Lägg till ett objekt i arrayen:

```ts
{
  slug: 'mitt-nya-projekt',
  title: 'Mitt nya projekt',
  category: 'fullstack',
  type: { en: 'Personal project', sv: 'Hobbyprojekt' },
  description: {
    en: 'Short project description.',
    sv: 'Kort projektbeskrivning.',
  },
  details: {
    en: 'Explain what you built and why.',
    sv: 'Förklara vad du byggde och varför.',
  },
  technologies: ['React', 'TypeScript'],
  github: 'https://github.com/Kevin-a01/mitt-nya-projekt',
  // demo: 'https://example.com',
  cover: 'default',
  image: 'images/projects/mitt-nya-projekt.webp',
}
```

Lägg bilden i `public/images/projects/`. Strunta i `image` om du vill använda standardillustrationen. Projektkort, filter och detaljer uppdateras automatiskt. Använd en unik slug per projekt. Kategorier: `fullstack`, `frontend`, `team`.

Projektens omslag är illustrationer av innehållet, inte autentiska skärmdumpar av applikationerna. Vissa illustrationer använder befintliga bildfiler från dina projekt-repon. Du kan ersätta dem genom att lägga till egna skärmdumpar via `image`.

### Uppdatera uppgifter, CV och examensbevis

- `src/data/profile.ts` — namn, presentation, kontaktlänkar och kompetenser.
- `src/data/experience.ts` — erfarenhet, utbildning och dokumentens filvägar.
- `public/documents/` — lägg uppdaterade PDF- eller bildfiler här.
- `src/App.tsx` — text för sektioner och övrigt gränssnitt på engelska och svenska.

CV:t och examensbeviset har hämtats från din tidigare offentliga portfolio. Kontrollera dokumentens innehåll (inklusive adress, telefonnummer och eventuella andra personuppgifter) innan du publicerar dem igen. För CV-förhandsvisningen behöver du både PDF-filen och en bildversion. Examensbeviset är i originalets PNG-format. Om du senare har ett PDF-examensbevis, ändra `file`, `format` och `preview` i dokumentlistan.

Kontaktknappen använder `mailto:` och öppnar besökarens e-postprogram; LinkedIn och GitHub länkar direkt till dina profiler. Inget formulär eller lösenordsskyddat adminområde finns eftersom GitHub Pages är statisk hosting.

## Funktioner

- Responsiv layout, scrollprogress, scroll-reveals, smooth scroll och hoveranimationer.
- Stöd för reducerad rörelse.
- Projektfilter och projektdetaljer med delbara hash-länkar som fungerar även på GitHub Pages.
- CV- och examensbevisförhandsvisning i tillgängliga modaler med nedladdningslänkar.
- Svenska/engelska; språkval sparas lokalt i webbläsaren.
- Lokalt lagrade typsnitt; licenser finns i `public/fonts`.

Källor: innehåll och dokument från ditt befintliga `Kevin-a01/MyPortfolio`-repo; praktik- och utbildningsinformation från ditt CV. Projektbilder från `Kevin-a01/freakyfashion1.0` samt `Kevin-a01/pawsisters-freakyfashion`. Använd inga nya eller privata dokument på den offentliga webbplatsen utan att först granska dem.
