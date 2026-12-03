import portraitPhoto from "../assets/images/PortraitPhoto.jpg";

export default function Hero() {
    return (
        <section
            id="top"
            className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-stretch gap-x-[clamp(32px,4vw,56px)] gap-y-12 px-[clamp(20px,5vw,48px)] pt-[clamp(40px,7vw,88px)] pb-[clamp(72px,10vw,128px)]"
        >
            <div className="flex min-w-0 flex-col justify-between gap-8 pt-1 pb-5">
                <h1 className="m-0 text-[clamp(40px,5.2vw,72px)] leading-[0.98] tracking-[-0.04em] text-balance">
                    I build games, apps and websites, <span className="text-accent">end to end.</span>
                </h1>

                <p className="m-0 max-w-[540px] text-[clamp(17px,1.6vw,20px)] leading-relaxed text-neutral-300 text-pretty">
                    Hi, I'm Sebastian, a 23-year-old multimedia engineer from Colombia. I don't stick to one kind of
                    project: I program gameplay in Unity and C#, ship mobile and web apps with React Native and
                    Supabase, and build interactive sites with React and three.js.
                </p>

                <div className="flex flex-wrap gap-3">
                    <a className="btn btn-primary" href="#games">See my work</a>
                    <a className="btn btn-ghost" href="mailto:sebastianrn646@gmail.com">sebastianrn646@gmail.com</a>
                </div>
            </div>

            <div className="relative w-full max-w-[440px] self-start justify-self-end">
                <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-[var(--radius-lg)] bg-accent-700" />
                <img
                    src={portraitPhoto}
                    alt="Sebastian Rincón"
                    className="relative aspect-[4/5] w-full rounded-[var(--radius-lg)] object-cover object-[50%_20%]"
                />
            </div>
        </section>
    );
}
