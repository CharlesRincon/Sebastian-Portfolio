import { motion } from "framer-motion";
import { useLang } from "../i18n";
import { ease } from "./motion";

const socials = [
    { name: "GitHub", href: "https://github.com/CharlesRincon" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/juan-sebastian-rincón-claros-a30186277/" },
    { name: "itch.io", href: "https://charlesrincon.itch.io" },
];

export default function Footer() {
    const { lang, t } = useLang();
    return (
        <footer id="contact" className="border-t-[3px] border-accent bg-accent-800 text-ink">
            <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,48px)] pt-[clamp(64px,10vw,128px)] pb-10">
                <h2 className="mt-0 mb-7 text-[clamp(44px,7vw,96px)] leading-[0.95] tracking-[-0.04em]">
                    {lang === "es" ? <>¿Tienes un proyecto<br />en mente?</> : <>Got a project<br />in mind?</>}
                </h2>

                <p className="mt-0 mb-5 max-w-[520px] text-[clamp(17px,1.6vw,20px)] leading-normal text-accent-200">
                    {t({ en: "A game, an app or a website. Tell me about it.", es: "Un juego, una app o un sitio web. Cuéntame." })}
                </p>

                <a
                    href="mailto:sebastianrn646@gmail.com"
                    className="relative inline-block break-all pb-1.5 text-[clamp(22px,3vw,34px)] font-medium text-ink hover:text-accent-300"
                >
                    sebastianrn646@gmail.com
                    {/* Red underline drawn left to right the first time it scrolls into view. */}
                    <motion.span
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1, transition: { duration: 0.9, delay: 0.2, ease } }}
                        viewport={{ once: true }}
                        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
                    />
                </a>

                <div className="mt-[clamp(56px,8vw,96px)] flex flex-wrap gap-6 border-t border-accent-700 pt-5 text-sm text-accent-300">
                    {socials.map((social) => (
                        <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="text-accent-300 hover:text-ink">
                            {social.name}
                        </a>
                    ))}
                    <span className="ml-auto">Colombia, 2026</span>
                </div>
            </div>
        </footer>
    );
}
