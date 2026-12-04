import { useLang } from "../i18n";
import { current } from "../data/projects";
import { motion } from "framer-motion";
import { ArrowIcon } from "./ui";
import { ease, inView } from "./motion";

export default function Now() {
    const { t } = useLang();
    return (
        <section className="border-y border-accent-700 bg-[linear-gradient(160deg,var(--color-accent-900)_0%,var(--color-accent-800)_100%)]">
            <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-center gap-x-14 gap-y-8 px-[clamp(20px,5vw,48px)] py-[clamp(56px,8vw,96px)]">
                <div>
                    <p className="mt-0 mb-3 text-sm text-accent-300">{t({ en: "What I'm working on now", es: "En lo que trabajo ahora" })}</p>
                    <h2 className="mt-0 mb-2.5 text-[clamp(40px,6vw,72px)] leading-none tracking-[-0.035em]">{current.title}</h2>
                    <p className="mt-0 mb-5 text-sm text-accent-300">{t(current.meta)}</p>
                    <p className="mt-0 mb-6 max-w-[480px] text-base leading-[1.65] text-accent-200 text-pretty">{t(current.description)}</p>
                    <a className="btn btn-primary text-ink! hover:text-ink!" href={current.link} target="_blank" rel="noopener noreferrer">
                        {t(current.linkLabel)}
                        <ArrowIcon />
                        <span className="sr-only">{t({ en: "(opens in a new tab)", es: "(se abre en una pestaña nueva)" })}</span>
                    </a>
                </div>

                {/* Tilts into its resting 1.5deg angle on scroll; straightens on hover. */}
                <motion.a
                    href={current.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    initial={{ opacity: 0, y: 32, rotate: -4 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 1.5, transition: { duration: 0.9, ease } }}
                    whileHover={{ rotate: 0, scale: 1.01, transition: { duration: 0.3 } }}
                    viewport={inView}
                    className="block overflow-hidden rounded-md shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
                >
                    <img src={current.image} alt={t(current.alt)} loading="lazy" decoding="async" className="block aspect-[16/10] w-full object-cover" />
                </motion.a>
            </div>
        </section>
    );
}
