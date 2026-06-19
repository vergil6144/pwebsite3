import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import type { ReactNode } from "react";

const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-mono",
});

export const metadata = {
	title: "aditya.sh",
	description: "Personal site and notes by aditya.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en" className={jetbrainsMono.variable}>
			<body className="min-h-[100dvh] bg-[var(--bg)] text-[var(--fg)]">
				{children}
			</body>
		</html>
	);
}
