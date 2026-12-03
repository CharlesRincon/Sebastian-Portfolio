import { games } from "../data/projects";
import { ExternalLink, SectionTitle, Shot } from "./ui";

export default function Games() {
    const [featured, ...rest] = games;

    return (
        <section id="games" className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,48px)] pb-28">
            <div className="mb-8 flex items-end justify-between gap-4">
                <SectionTitle>Games</SectionTitle>
                <ExternalLink href="https://charlesrincon.itch.io">All on itch.io</ExternalLink>
            </div>

            <article className="mb-22">
                <Shot href={featured.link} src={featured.image} alt={featured.alt} aspect="aspect-[16/8]" />
                <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-14 gap-y-4">
                    <div>
                        <span className="tag">{featured.category}</span>
                        <h3 className="mt-3 mb-1.5 text-[clamp(28px,3.4vw,40px)] tracking-[-0.025em]">{featured.title}</h3>
                        <p className="m-0 text-sm text-neutral-500">{featured.meta}</p>
                    </div>
                    <div>
                        <p className="mt-0 mb-3.5 text-base leading-[1.65] text-neutral-300 text-pretty">{featured.description}</p>
                        <ExternalLink href={featured.link}>{featured.linkLabel}</ExternalLink>
                    </div>
                </div>
            </article>

            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-x-10 gap-y-16">
                {rest.map((game) => (
                    <article key={game.title}>
                        <Shot href={game.link} src={game.image} alt={game.alt} />
                        <span className="tag mt-5">{game.category}</span>
                        <h3 className="mt-2.5 mb-1 text-[26px] tracking-[-0.02em]">{game.title}</h3>
                        <p className="mt-0 mb-3 text-sm text-neutral-500">{game.meta}</p>
                        <p className="mt-0 mb-3 text-[15px] leading-[1.65] text-neutral-300 text-pretty">{game.description}</p>
                        <ExternalLink href={game.link}>{game.linkLabel}</ExternalLink>
                    </article>
                ))}
            </div>
        </section>
    );
}
