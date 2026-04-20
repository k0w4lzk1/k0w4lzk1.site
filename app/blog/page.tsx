import Navbar from "@/components/Navbar";
import BlogCard from "@/components/BlogCard";
import { getAllPosts } from "@/lib/posts";
import { Kaushan_Script } from "next/font/google";

const kaushan = Kaushan_Script({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export default function Blog() {
  const sorted = getAllPosts();

  return (
    <div className="min-h-screen blog-bg">
      <div className="min-h-screen blog-bg-overlay">
        <Navbar />
        <section className="px-4 sm:px-6 py-12 sm:py-16 md:py-24 flex flex-col items-center">
          <h1
            className={`${kaushan.className} text-5xl sm:text-6xl md:text-8xl font-normal text-ink text-center mb-10 sm:mb-14 md:mb-16`}
          >
            Blogs
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 w-full max-w-6xl">
            {sorted.map((post) => (
              <BlogCard
                key={post.slug}
                post={post}
                titleFontClassName={kaushan.className}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
