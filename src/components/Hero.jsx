import { motion } from "framer-motion";
import portraitPhoto from "../assets/images/PortraitPhoto.jpg";
import { useLang } from "../i18n";
import { ease, fadeUp } from "./motion";

// Heading, then text, then buttons; the portrait follows with its red frame sliding into place.
const sequence = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

export default function Hero() {
    const { lang, t } = useLang();
    return (
        <section
            id="top"
            className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-stretch gap-x-[clamp(32px,4vw,56px)] gap-y-12 px-[clamp(20px,5vw,48px)] pt-[clamp(40px,7vw,88px)] pb-[clamp(72px,10vw,128px)]"
        >
            <motion.div
                variants={sequence}
                initial="hidden"
                animate="show"
                className="flex min-w-0 flex-col justify-between gap-8 pt-1 pb-5"
            >
                <motion.h1 variants={fadeUp} className="m-0 text-[clamp(40px,5.2vw,72px)] leading-[0.98] tracking-[-0.04em] text-balance">
                    {lang === "es" ? <>Hago juegos, apps y sitios web, <span className="text-accent">de principio a fin.</span></> : <>I build games, apps and websites, <span className="text-accent">end to end.</span></>}
                </motion.h1>

                <motion.p variants={fadeUp} className="m-0 max-w-[540px] text-[clamp(17px,1.6vw,20px)] leading-relaxed text-neutral-300 text-pretty">
                    {t({
                        en: "Hi, I'm Sebastian, a 23-year-old multimedia engineer from Colombia. I don't stick to one kind of project: I program gameplay in Unity and C#, ship mobile and web apps with React Native and Supabase, and build interactive sites with React and three.js.",
                        es: "Hola, soy Sebastian, ingeniero multimedia de 23 años, de Colombia. No me quedo en un solo tipo de proyecto: programo gameplay en Unity y C#, publico apps móviles y web con React Native y Supabase, y construyo sitios interactivos con React y three.js.",
                    })}
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                    <a className="btn btn-primary" href="#games">{t({ en: "See my work", es: "Ver mi trabajo" })}</a>
                    <a className="btn btn-ghost" href="mailto:sebastianrn646@gmail.com">sebastianrn646@gmail.com</a>
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.35, ease }}
                className="relative w-full max-w-[440px] self-start justify-self-end"
            >
                <motion.div
                    aria-hidden="true"
                    initial={{ x: 0, y: 0 }}
                    animate={{ x: 16, y: 16 }}
                    transition={{ duration: 0.8, delay: 0.6, ease }}
                    className="absolute inset-0 rounded-[var(--radius-lg)] bg-accent-700"
                />
                <img
                    src={portraitPhoto}
                    alt="Sebastian Rincón"
                    className="relative aspect-[4/5] w-full rounded-[var(--radius-lg)] object-cover object-[50%_20%]"
                />
            </motion.div>
        </section>
    );
}
