import Link from "next/link";
import { Kaushan_Script } from "next/font/google";
import BlogCard from "@/components/BlogCard";
import { getLatestPosts } from "@/lib/posts";

const kaushan = Kaushan_Script({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export default function Latest_blog() {
  const latest = getLatestPosts(2);

  return (
    <section className="latest-blog-section w-full flex flex-col items-center px-4 sm:px-6 py-16 sm:py-20 md:py-28 gap-10 sm:gap-14">
      <h2
        className={`${kaushan.className} text-4xl sm:text-5xl md:text-7xl font-normal text-ink text-center`}
      >
        Latest Blogs
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 max-w-5xl w-full">
        {latest.map((post) => (
          <BlogCard
            key={post.slug}
            post={post}
            titleFontClassName={kaushan.className}
          />
        ))}
      </div>

      <Link
        href="/blog"
        className={`${kaushan.className} text-xl sm:text-2xl md:text-3xl text-ink underline decoration-ink-muted/50 underline-offset-8 hover:decoration-ink transition`}
      >
        Read all posts
      </Link>
    </section>
  );
}
