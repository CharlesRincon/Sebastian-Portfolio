import { motion } from "framer-motion";
import { useLang } from "../i18n";
import { fadeUp, inView } from "./motion";

// Small pieces shared by the portfolio sections.

export function SectionTitle({ children, className = "" }) {
    return (
        <div className={className}>
            <div className="mb-4 h-[3px] w-8 bg-accent" />
            <h2 className="m-0 text-[clamp(36px,5vw,56px)] tracking-[-0.03em]">{children}</h2>
        </div>
    );
}

export function ArrowIcon() {
    return (
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 256 256" fill="currentColor">
            <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
        </svg>
    );
}

export function ExternalLink({ href, children, className = "" }) {
    const { t } = useLang();
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-sm ${className}`}
        >
            {children}
            <ArrowIcon />
            <span className="sr-only">{t({ en: "(opens in a new tab)", es: "(se abre en una pestaña nueva)" })}</span>
        </a>
    );
}

// Screenshot that links to the project: fades up once when scrolled into view, red ring on hover.
export function Shot({ href, src, alt, aspect = "aspect-[16/10]" }) {
    return (
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={inView}>
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            className="block overflow-hidden rounded-md shadow-[0_0_0_1px_var(--color-neutral-800)] transition duration-300 hover:-translate-y-[3px] hover:shadow-[0_0_0_2px_var(--color-accent)]"
        >
            <img src={src} alt={alt} loading="lazy" decoding="async" className={`block w-full object-cover ${aspect}`} />
        </a>
        </motion.div>
    );
}
