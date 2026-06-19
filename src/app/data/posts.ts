export type Post = {
	slug: string;
	title: string;
	date: string;
	excerpt: string;
};

export const posts: Post[] = [
	{
		slug: "gpn-ctf-2024-parabox",
		title: "GPN CTF 2024 - PARABOX",
		date: "Nov 27, 2024",
		excerpt: "A GameBoy reverse engineering challenge from GPN CTF 2024.",
	},
	{
		slug: "hello-world",
		title: "Hello World",
		date: "Sep 15, 2024",
		excerpt: "A short note on why this site exists and what to expect here.",
	},
];
