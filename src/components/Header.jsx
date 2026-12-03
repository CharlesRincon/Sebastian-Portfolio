const links = [
    { name: "Games", href: "#games" },
    { name: "Web & apps", href: "#web" },
    { name: "Contact", href: "#contact" },
];

export default function Header() {
    return (
        <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-[clamp(20px,5vw,48px)] py-7">
            <a href="#top" className="flex items-baseline gap-0.5 font-heading text-[17px] font-semibold text-ink hover:text-ink">
                Sebastian Rincón<span className="text-[22px] leading-none text-accent">.</span>
            </a>

            <nav aria-label="Main" className="flex flex-wrap gap-7 text-sm">
                {links.map((link) => (
                    <a key={link.href} href={link.href} className="text-neutral-400 hover:text-accent-300">
                        {link.name}
                    </a>
                ))}
            </nav>
        </header>
    );
}
