import { useLang } from "../i18n";
import { apps } from "../data/projects";
import { ExternalLink, SectionTitle, Shot } from "./ui";

export default function Apps() {
    const { t } = useLang();
    return (
        <section id="web" className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,48px)] py-28">
            <SectionTitle className="mb-8">{t({ en: "Web & apps", es: "Web y apps" })}</SectionTitle>

            {/* Every other project puts its screenshot on the right (desktop only) so the list doesn't read as a template. */}
            {apps.map((app, i) => (
                <article
                    key={app.title}
                    className={`grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] items-center gap-x-14 gap-y-6 not-first:mt-24 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
                >
                    <Shot href={app.link} src={app.image} alt={t(app.alt)} />
                    <div>
                        <span className="tag">{t(app.category)}</span>
                        <h3 className="mt-3 mb-1 text-[clamp(26px,3vw,34px)] tracking-[-0.02em]">{app.title}</h3>
                        <p className="mt-0 mb-3.5 text-sm text-neutral-500">{t(app.meta)}</p>
                        <p className="mt-0 mb-4 text-base leading-[1.65] text-neutral-300 text-pretty">{t(app.description)}</p>
                        <ExternalLink href={app.link}>{t(app.linkLabel)}</ExternalLink>
                    </div>
                </article>
            ))}
        </section>
    );
}
