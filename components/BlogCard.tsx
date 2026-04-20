import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

type Props = {
  post: PostMeta;
  titleFontClassName?: string;
};

export default function BlogCard({ post, titleFontClassName = "" }: Props) {
  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block bg-paper/90 backdrop-blur-sm border border-paper-border rounded-sm shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
    >
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface">
        {post.image ? (
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="p-4 sm:p-5 md:p-6 flex flex-col gap-2 sm:gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          {post.CTF ? (
            <span className="text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 rounded-sm bg-chip-bg text-chip-fg">
              {post.CTF}
            </span>
          ) : null}
          {post.read ? (
            <span className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              {post.read} min
            </span>
          ) : null}
        </div>
        <h3
          className={`${titleFontClassName} text-2xl sm:text-3xl md:text-4xl text-ink leading-tight`}
        >
          {post.title}
        </h3>
        {post.description ? (
          <p className="text-sm text-ink-subtle leading-relaxed font-sans line-clamp-3">
            {post.description}
          </p>
        ) : null}
        {formattedDate ? (
          <span className="text-[11px] sm:text-xs uppercase tracking-widest text-ink-muted font-sans mt-1">
            {formattedDate}
          </span>
        ) : null}
      </div>
    </Link>
  );
}
