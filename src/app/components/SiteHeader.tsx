import Link from "next/link";
import { BarStrip } from "./BarStrip";
import { NavBar } from "./NavBar";

export function SiteHeader() {
	return (
		<header className="flex flex-col gap-6">
			<div className="flex items-stretch gap-3">
				<Link
					href="/"
					className="bg-[var(--pink)] px-4 py-1.5 text-xl font-bold"
				>
					<span className="text-[var(--bg)]">aditya</span>
				</Link>
				<BarStrip />
			</div>
			<NavBar />
		</header>
	);
}
