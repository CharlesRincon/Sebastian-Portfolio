import mushroomMania from "../assets/images/MushroomMania.jpg";
import crowdFighter from "../assets/images/CrowdFighter.jpg";
import zombieHospital from "../assets/images/ZombieHospital.jpg";
import coralium from "../assets/images/Coralium.jpg";
import bookingPlatform from "../assets/images/BookingPlatform.jpg";
import sismos3d from "../assets/images/Sismos3D.jpg";

// Text fields are { en, es } (or a plain string when both are the same).
// The 3D desk (portfolio-3d/src/content.ts) mirrors these: update both together.

// The first game is shown as the featured, full-width one.
export const games = [
    {
        title: "MushroomMania",
        category: { en: "2D platformer", es: "Plataformas 2D" },
        meta: "2026 · Unity, C#, WebGL",
        description: {
            en: "A platformer I made with a friend. They drew everything; I wrote all the code. You run, fight up close, unlock a double jump, and can pull up a map mid-level.",
            es: "Un juego de plataformas que hice con una compañera. Ella dibujó todo; yo escribí todo el código. Corres, peleas cuerpo a cuerpo, desbloqueas un doble salto y puedes abrir un mapa en mitad del nivel.",
        },
        image: mushroomMania,
        alt: {
            en: "MushroomMania gameplay: a squirrel on floating grass platforms in a forest",
            es: "MushroomMania: una ardilla sobre plataformas de césped flotantes en un bosque",
        },
        link: "https://charlesrincon.itch.io/mushroommania",
        linkLabel: { en: "Play it in your browser", es: "Juégalo en el navegador" },
    },
    {
        title: "CrowdFighter",
        category: "Beat 'em up",
        meta: "2026 · Unity, C#",
        description: {
            en: "Pixel-art brawling in back alleys. I built the combat, enemy AI and health system, and spent most of my time making hits land and read clearly.",
            es: "Peleas en pixel art por callejones. Hice el combate, la IA de los enemigos y el sistema de vida, y dediqué la mayor parte del tiempo a que cada golpe se sienta y se entienda.",
        },
        image: crowdFighter,
        alt: {
            en: "CrowdFighter gameplay: a pixel-art cat fighting rats in an alley",
            es: "CrowdFighter: un gato en pixel art peleando contra ratas en un callejón",
        },
        link: "https://charlesrincon.itch.io/crowdfighter",
        linkLabel: { en: "Play on itch.io", es: "Jugar en itch.io" },
    },
    {
        title: "Zombie Hospital",
        category: "FPS / survival horror",
        meta: "2026 · Unity, C#",
        description: {
            en: "A first-person shooter set in an abandoned hospital. Limited ammo, zombie AI, objectives to work through, and lighting tuned to keep you uneasy.",
            es: "Un shooter en primera persona en un hospital abandonado. Munición limitada, IA de zombis, objetivos por cumplir e iluminación pensada para mantenerte inquieto.",
        },
        image: zombieHospital,
        alt: {
            en: "Zombie Hospital gameplay: a zombie in a dark hospital corridor",
            es: "Zombie Hospital: un zombi en un pasillo oscuro de hospital",
        },
        link: "https://charlesrincon.itch.io/zombie-hospital",
        linkLabel: { en: "Play on itch.io", es: "Jugar en itch.io" },
    },
];

export const current = {
    title: "Coralium",
    meta: { en: "2.5D adventure · Tamarillo Games · Unity, C#", es: "Aventura 2.5D · Tamarillo Games · Unity, C#" },
    description: {
        en: "An underwater game coming to Steam. You play a small coral polyp that brings reefs back to life and picks up abilities from other fish. I'm one of the programmers on the team.",
        es: "Un juego submarino que llegará a Steam. Eres un pequeño pólipo de coral que devuelve la vida a los arrecifes y obtiene habilidades de otros peces. Soy uno de los programadores del equipo.",
    },
    image: coralium,
    alt: {
        en: "Coralium gameplay: a small coral polyp on an underwater reef",
        es: "Coralium: un pequeño pólipo de coral sobre un arrecife submarino",
    },
    link: "https://store.steampowered.com/app/2896770/Coralium/",
    linkLabel: { en: "Wishlist on Steam", es: "Añádelo a tu lista en Steam" },
};

export const apps = [
    {
        title: "Booking Platform",
        category: { en: "Web & mobile app", es: "App web y móvil" },
        meta: "2026 · React Native, Expo, TypeScript, Supabase",
        description: {
            en: "An appointment app for barbershops, salons and clinics. One codebase runs on Android, iOS and the web. Each business sets its own branding, services and hours without touching code, and Postgres row-level security keeps their data apart.",
            es: "Una app de citas para barberías, salones y consultorios. Un solo código funciona en Android, iOS y web. Cada negocio configura su marca, servicios y horarios sin tocar código, y la seguridad por filas de Postgres mantiene sus datos separados.",
        },
        image: bookingPlatform,
        alt: {
            en: "Booking Platform: a demo barbershop page with services and opening hours",
            es: "Plataforma de reservas: página de una barbería de demostración con servicios y horarios",
        },
        link: "https://reservas-demo.expo.app",
        linkLabel: { en: "Try the live demo", es: "Probar la demo" },
    },
    {
        title: "Sismos 3D",
        category: { en: "Interactive web", es: "Web interactiva" },
        meta: "2026 · three.js, TypeScript, GLSL",
        description: {
            en: "A 3D globe of the world's earthquakes, fed live by the USGS. Markers are sized and colored by magnitude, ripples run in a GPU shader, and a timeline replays the whole period in 20 seconds, smooth even with 10,000 quakes. Filters by time and magnitude, and touch-friendly picking on mobile.",
            es: "Un globo 3D con los sismos del mundo, alimentado en vivo por el USGS. Los marcadores cambian de tamaño y color según la magnitud, las ondas corren en un shader de GPU y una línea de tiempo reproduce todo el periodo en 20 segundos, fluida incluso con 10 000 sismos. Filtros por tiempo y magnitud, y selección táctil cómoda en el móvil.",
        },
        image: sismos3d,
        alt: {
            en: "Sismos 3D: a dark globe with earthquake markers over Europe and Africa, filters and a list of the strongest quakes",
            es: "Sismos 3D: un globo oscuro con marcadores de sismos sobre Europa y África, filtros y la lista de los más fuertes",
        },
        link: "https://charlesrincon.github.io/sismos-3d/",
        linkLabel: { en: "Open the live globe", es: "Abrir el globo en vivo" },
    },
];

export const stack = [
    { label: { en: "Games", es: "Juegos" }, items: ["Unity", "C#", "Photon Fusion", "Vuforia", "WebGL"] },
    { label: { en: "Web & apps", es: "Web y apps" }, items: ["React", "React Native", "three.js", "JavaScript", "TypeScript", "Supabase", "Tailwind CSS", "HTML & CSS"] },
    { label: { en: "Workflow", es: "Flujo de trabajo" }, items: ["Git", "GitHub", "Vite", "Expo"] },
];
