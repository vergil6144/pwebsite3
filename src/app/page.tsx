import { HomeNav } from "./components/HomeNav";
import { LandingArt } from "./components/LandingArt";

export default function Home() {
	return (
		<main className="relative min-h-[100dvh] overflow-hidden">
			<LandingArt />
			<div className="absolute inset-x-0 top-[66%] flex justify-center px-6">
				<HomeNav />
			</div>
		</main>
	);
}
