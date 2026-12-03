import { stack } from "../data/projects";

export default function Stack() {
    return (
        <section id="stack" className="mb-[clamp(72px,9vw,112px)] border-y border-neutral-800 bg-surface">
            <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,48px)] py-[clamp(48px,6vw,72px)]">
                <div className="mb-[clamp(28px,4vw,40px)] flex flex-col gap-2.5">
                    <div>
                        <div className="mb-4 h-[3px] w-8 bg-accent" />
                        <h2 className="m-0 text-[clamp(28px,3.4vw,40px)] tracking-[-0.03em]">What I work with</h2>
                    </div>
                    <p className="m-0 max-w-[340px] text-[15px] leading-relaxed text-neutral-400">
                        The tools I reach for, depending on what I'm building.
                    </p>
                </div>

                <dl className="m-0 flex flex-col border-t border-neutral-800">
                    {stack.map((group) => (
                        <div
                            key={group.label}
                            className="grid grid-cols-[minmax(0,clamp(90px,18vw,180px))_minmax(0,1fr)] items-center gap-x-8 gap-y-3 border-b border-neutral-800 py-[18px]"
                        >
                            <dt className="text-sm text-accent-300">{group.label}</dt>
                            <dd className="m-0 flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-md border border-neutral-800 bg-bg px-3 py-1.5 font-heading text-[17px] font-medium tracking-[-0.01em]"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
