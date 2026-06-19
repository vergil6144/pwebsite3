import Link from "next/link";

type HomeLink = {
	label: string;
	href: string;
	external?: boolean;
};

const links: HomeLink[] = [
	{ label: "PROJECTS", href: "/projects" },
	{ label: "BLOG", href: "/blog" },
	{ label: "ABOUT", href: "/about" },
];

export function HomeNav() {
	return (
		<nav className="flex flex-wrap items-center justify-center gap-x-14 gap-y-3 text-lg font-bold tracking-widest">
			{links.map((link) => (
				<Link
					key={link.label}
					href={link.href}
					target={link.external ? "_blank" : undefined}
					rel={link.external ? "noreferrer" : undefined}
					className="text-[var(--fg)] transition-colors duration-150 hover:text-[var(--pink)]"
				>
					{link.label}
				</Link>
			))}
		</nav>
	);
}
