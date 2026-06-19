type DottedRuleProps = {
	className?: string;
};

export function DottedRule({ className = "" }: DottedRuleProps) {
	return (
		<div
			aria-hidden
			className={`h-[3px] w-full ${className}`}
			style={{
				backgroundImage:
					"repeating-linear-gradient(90deg, var(--pink) 0 3px, transparent 3px 9px)",
			}}
		/>
	);
}
