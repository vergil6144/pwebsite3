type BarStripProps = {
	className?: string;
};

export function BarStrip({ className = "" }: BarStripProps) {
	return (
		<div
			aria-hidden
			className={`h-7 flex-1 ${className}`}
			style={{
				backgroundImage:
					"repeating-linear-gradient(90deg, var(--pink) 0 2px, transparent 2px 16px)",
			}}
		/>
	);
}
