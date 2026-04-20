import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Kaushan_Script } from "next/font/google";
import Navbar from "@/components/Navbar";
import TableOfContents from "@/components/TableOfContents";
import { getAllPosts, getPost } from "@/lib/posts";

const kaushan = Kaushan_Script({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <div className="min-h-screen blog-bg">
      <div className="min-h-screen blog-bg-overlay">
        <Navbar />

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-2 pb-20">
          <Link
            href="/blog"
            className="inline-block text-[11px] sm:text-xs uppercase tracking-[0.2em] text-ink-muted hover:text-ink transition mb-6"
          >
            ← All blogs
          </Link>

          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_260px] xl:gap-10 items-start">
            <article className="post-card min-w-0">
              {post.image ? (
                <div className="relative w-full aspect-[16/9] overflow-hidden rounded-t-md">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 900px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                </div>
              ) : null}

              <header className="px-6 sm:px-12 md:px-16 pt-10 sm:pt-14 pb-8 text-center border-b border-rule">
                <div className="flex items-center justify-center gap-3 flex-wrap mb-5">
                  {formattedDate ? (
                    <time className="text-[11px] uppercase tracking-[0.25em] text-ink-muted">
                      {formattedDate}
                    </time>
                  ) : null}
                  {post.CTF ? (
                    <span className="text-[11px] uppercase tracking-[0.25em] px-2.5 py-1 rounded-sm bg-chip-bg text-chip-fg">
                      {post.CTF}
                    </span>
                  ) : null}
                  {post.read ? (
                    <span className="text-[11px] uppercase tracking-[0.25em] text-ink-muted">
                      {post.read} min read
                    </span>
                  ) : null}
                </div>

                <h1
                  className={`${kaushan.className} text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.1] tracking-tight`}
                >
                  {post.title}
                </h1>

                {post.description ? (
                  <p className="mt-5 text-base sm:text-lg text-ink-subtle italic max-w-2xl mx-auto leading-relaxed">
                    {post.description}
                  </p>
                ) : null}
              </header>

              <div
                className="post-content px-6 sm:px-12 md:px-16 py-10 sm:py-14"
                dangerouslySetInnerHTML={{ __html: post.html }}
              />
            </article>

            <aside className="hidden xl:block sticky top-6 self-start">
              <TableOfContents headings={post.headings} />
            </aside>
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/blog"
              className={`${kaushan.className} text-2xl md:text-3xl text-ink underline decoration-ink-muted/50 underline-offset-8 hover:decoration-ink transition`}
            >
              Read more posts
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
