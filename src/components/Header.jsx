import { setLang, useLang } from "../i18n";

const DESK_3D_URL = "https://charlesrincon.github.io/portfolio-3d/";

const links = [
    { name: { en: "Games", es: "Juegos" }, href: "#games" },
    { name: { en: "Web & apps", es: "Web y apps" }, href: "#web" },
    { name: { en: "Contact", es: "Contacto" }, href: "#contact" },
];

export default function Header() {
    const { lang, t } = useLang();
    const other = lang === "en" ? "es" : "en";

    return (
        <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-4 px-[clamp(20px,5vw,48px)] py-7">
            <a href="#top" className="flex items-baseline gap-0.5 font-heading text-[17px] font-semibold text-ink hover:text-ink">
                Sebastian Rincón<span className="text-[22px] leading-none text-accent">.</span>
            </a>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
                <nav aria-label={t({ en: "Main", es: "Principal" })} className="flex flex-wrap gap-7">
                    {links.map((link) => (
                        <a key={link.href} href={link.href} className="text-neutral-400 hover:text-accent-300">
                            {t(link.name)}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setLang(other)}
                        lang={other}
                        aria-label={other === "es" ? "Ver en español" : "View in English"}
                        className="btn cursor-pointer border-neutral-800! bg-transparent text-neutral-300 hover:border-accent! hover:text-ink"
                    >
                        {other.toUpperCase()}
                    </button>
                    <a className="btn btn-primary" href={DESK_3D_URL}>
                        {t({ en: "View in 3D", es: "Ver en 3D" })}
                    </a>
                </div>
            </div>
        </header>
    );
}
