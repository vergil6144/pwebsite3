import Link from "next/link";

type NavItem = {
	label: string;
	href: string;
	external?: boolean;
};

const items: NavItem[] = [
	{ label: "About", href: "/about" },
	{ label: "Blog", href: "/blog" },
	{ label: "GitHub", href: "https://github.com", external: true },
	{ label: "X", href: "https://x.com", external: true },
];

export function NavBar() {
	return (
		<nav className="flex flex-wrap items-center gap-x-8 gap-y-2 text-lg">
			{items.map((item) => (
				<Link
					key={item.label}
					href={item.href}
					target={item.external ? "_blank" : undefined}
					rel={item.external ? "noreferrer" : undefined}
					className="text-[var(--pink)] underline underline-offset-4 transition-opacity duration-150 hover:opacity-70"
				>
					{item.label}
				</Link>
			))}
		</nav>
	);
}
