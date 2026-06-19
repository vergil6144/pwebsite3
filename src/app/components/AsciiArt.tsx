import { asciiArt } from "@/app/lib/ascii";

const art = asciiArt.replace(/^\n+/, "").replace(/\n+$/, "");

type AsciiArtProps = {
	className?: string;
	style?: React.CSSProperties;
};

export function AsciiArt({ className = "", style }: AsciiArtProps) {
	return (
		<pre
			aria-hidden
			className={`m-0 select-none font-mono leading-none whitespace-pre ${className}`}
			style={style}
		>
			{art}
		</pre>
	);
}
