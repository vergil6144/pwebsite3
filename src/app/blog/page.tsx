import { PostList } from "../components/PostList";
import { SiteHeader } from "../components/SiteHeader";
import { posts } from "../data/posts";

export default function Blog() {
	return (
		<main className="min-h-[100dvh] bg-[url('/bg2.png')] bg-[length:90.5%] bg-right bg-no-repeat">
			<div className="max-w-2xl px-6 py-10 md:px-12">
				<SiteHeader />
				<section className="mt-20">
					<PostList posts={posts} />
				</section>
			</div>
		</main>
	);
}
