import Link from "next/link";
import type { Post } from "@/app/data/posts";
import { DottedRule } from "./DottedRule";

type PostItemProps = {
	post: Post;
};

export function PostItem({ post }: PostItemProps) {
	return (
		<article className="flex flex-col gap-5">
			<Link
				href={`/blog/${post.slug}`}
				className="text-2xl font-bold uppercase tracking-wide text-[var(--pink)] transition-opacity duration-150 hover:opacity-70"
			>
				{post.title}
			</Link>
			<DottedRule />
			<time className="text-[var(--muted)]">{post.date}</time>
			<p className="max-w-[65ch] leading-relaxed text-[var(--fg)]">
				{post.excerpt}
			</p>
			<Link
				href={`/blog/${post.slug}`}
				className="text-[var(--pink)] transition-opacity duration-150 hover:opacity-70"
			>
				[Read more]
			</Link>
		</article>
	);
}
