import Link from "next/link";
import { Kaushan_Script } from "next/font/google";
import Navbar from "@/components/Navbar";
import Latest_blog from "@/components/Latest_blog";

const kaushan = Kaushan_Script({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export default function Home() {
  return (
    <>
      <section className="hero-section w-full min-h-[100svh] flex flex-col">
        <Navbar />

        <div className="flex-1 flex flex-col items-center justify-center text-center px-6 hero-enter">
          <h1
            className={`${kaushan.className} text-[clamp(3rem,11vw,9rem)] text-ink leading-[0.95] max-w-5xl`}
          >
            Hello there,<br />
            <span className="inline-block mt-2 md:mt-3">wanderer.</span>
          </h1>

          <p className="mt-10 max-w-lg text-base sm:text-lg text-ink-subtle leading-relaxed">
            You&rsquo;ve wandered onto my notes — CTF writeups, security concepts, and whatever floats my boat at this point.
          </p>
        </div>

        <Link
          href="#latest"
          aria-label="Scroll to latest posts"
          className="pb-8 sm:pb-10 text-center text-[10px] sm:text-xs uppercase tracking-[0.4em] text-ink-muted hover:text-ink transition group"
        >
          <span className="inline-flex flex-col items-center gap-2">
            <span>latest</span>
            <span className="group-hover:translate-y-1 transition-transform">↓</span>
          </span>
        </Link>
      </section>

      <div id="latest">
        <Latest_blog />
      </div>
    </>
  );
}
