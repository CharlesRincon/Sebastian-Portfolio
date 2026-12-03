import mushroomMania from "../assets/images/MushroomMania.jpg";
import crowdFighter from "../assets/images/CrowdFighter.jpg";
import zombieHospital from "../assets/images/ZombieHospital.jpg";
import coralium from "../assets/images/Coralium.jpg";
import bookingPlatform from "../assets/images/BookingPlatform.jpg";
import sismos3d from "../assets/images/Sismos3D.jpg";

// The first game is shown as the featured, full-width one.
export const games = [
    {
        title: "MushroomMania",
        category: "2D platformer",
        meta: "2026 · Unity, C#, WebGL",
        description: "A platformer I made with a friend. They drew everything; I wrote all the code. You run, fight up close, unlock a double jump, and can pull up a map mid-level.",
        image: mushroomMania,
        alt: "MushroomMania gameplay: a squirrel on floating grass platforms in a forest",
        link: "https://charlesrincon.itch.io/mushroommania",
        linkLabel: "Play it in your browser",
    },
    {
        title: "CrowdFighter",
        category: "Beat 'em up",
        meta: "2026 · Unity, C#",
        description: "Pixel-art brawling in back alleys. I built the combat, enemy AI and health system, and spent most of my time making hits land and read clearly.",
        image: crowdFighter,
        alt: "CrowdFighter gameplay: a pixel-art cat fighting rats in an alley",
        link: "https://charlesrincon.itch.io/crowdfighter",
        linkLabel: "Play on itch.io",
    },
    {
        title: "Zombie Hospital",
        category: "FPS / survival horror",
        meta: "2026 · Unity, C#",
        description: "A first-person shooter set in an abandoned hospital. Limited ammo, zombie AI, objectives to work through, and lighting tuned to keep you uneasy.",
        image: zombieHospital,
        alt: "Zombie Hospital gameplay: a zombie in a dark hospital corridor",
        link: "https://charlesrincon.itch.io/zombie-hospital",
        linkLabel: "Play on itch.io",
    },
];

export const current = {
    title: "Coralium",
    meta: "2.5D adventure · Tamarillo Games · Unity, C#",
    description: "An underwater game coming to Steam. You play a small coral polyp that brings reefs back to life and picks up abilities from other fish. I'm one of the programmers on the team.",
    image: coralium,
    alt: "Coralium gameplay: a small coral polyp on an underwater reef",
    link: "https://store.steampowered.com/app/2896770/Coralium/",
    linkLabel: "Wishlist on Steam",
};

export const apps = [
    {
        title: "Booking Platform",
        category: "Web & mobile app",
        meta: "2026 · React Native, Expo, TypeScript, Supabase",
        description: "An appointment app for barbershops, salons and clinics. One codebase runs on Android, iOS and the web. Each business sets its own branding, services and hours without touching code, and Postgres row-level security keeps their data apart.",
        image: bookingPlatform,
        alt: "Booking Platform: a demo barbershop page with services and opening hours",
        link: "https://reservas-demo.expo.app",
        linkLabel: "Try the live demo",
    },
    {
        title: "Sismos 3D",
        category: "Interactive web",
        meta: "2026 · three.js, TypeScript, GLSL",
        description: "A 3D globe of the world's earthquakes, fed live by the USGS. Markers are sized and colored by magnitude, ripples run in a GPU shader, and a timeline replays the whole period in 20 seconds, smooth even with 10,000 quakes. Filters by time and magnitude, and touch-friendly picking on mobile.",
        image: sismos3d,
        alt: "Sismos 3D: a dark globe with earthquake markers over Europe and Africa, filters and a list of the strongest quakes",
        link: "https://charlesrincon.github.io/sismos-3d/",
        linkLabel: "Open the live globe",
    },
];

export const stack = [
    { label: "Games", items: ["Unity", "C#", "Photon Fusion", "Vuforia", "WebGL"] },
    { label: "Web & apps", items: ["React", "React Native", "three.js", "JavaScript", "TypeScript", "Supabase", "Tailwind CSS", "HTML & CSS"] },
    { label: "Workflow", items: ["Git", "GitHub", "Vite", "Expo"] },
];
