import type { Post } from "@/app/data/posts";
import { PostItem } from "./PostItem";

type PostListProps = {
	posts: Post[];
};

export function PostList({ posts }: PostListProps) {
	return (
		<div className="flex flex-col">
			{posts.map((post, index) => (
				<div
					key={post.slug}
					className={
						index > 0 ? "border-t border-[var(--line)] pt-14 mt-14" : ""
					}
				>
					<PostItem post={post} />
				</div>
			))}
		</div>
	);
}
