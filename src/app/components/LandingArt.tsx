export function LandingArt() {
	return (
		<div className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden">
			<img
				src="/bg.png"
				alt=""
				aria-hidden
				className="h-[100dvh] w-auto select-none"
			/>
		</div>
	);
}
