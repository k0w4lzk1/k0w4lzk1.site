import Image from "next/image";
import Link from "next/link";
import { Kaushan_Script } from "next/font/google";
import Navbar from "@/components/Navbar";

const kaushan = Kaushan_Script({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "About — k0w4lzk1",
  description: "Kartik T Nair aka k0w4lzk1 — student, security researcher, CTF player.",
};

const SOCIALS: {
  label: string;
  value: string;
  href?: string;
  note?: string;
}[] = [
  {
    label: "X / Twitter",
    value: "@k0w4lzk1",
    href: "https://x.com/k0w4lzk1",
  },
  {
    label: "LinkedIn",
    value: "Kartik Nair",
    href: "https://www.linkedin.com/in/kartik-nair-3b651a285/",
  },
  {
    label: "Discord",
    value: "@k0w4lzk1",
  },
  {
    label: "Gmail",
    value: "jsonborne007@gmail.com",
    href: "mailto:jsonborne007@gmail.com",
    note: "if you're old school",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen blog-bg">
      <div className="min-h-screen blog-bg-overlay">
        <Navbar />

        <main className="max-w-2xl mx-auto px-5 sm:px-6 pt-2 pb-24">
          <p className="text-[11px] uppercase tracking-[0.3em] text-accent mb-10 text-center">
	 (yes the pic is me,trust)
          </p>

          <div className="flex flex-col items-center text-center">
            <div className="pfp-frame">
              <Image
                src="/images/pfp.webp"
                alt="k0w4lzk1 profile picture"
                width={320}
                height={320}
                className="pfp-img"
                priority
              />
            </div>

            <h1
              className={`${kaushan.className} mt-8 text-5xl sm:text-6xl md:text-7xl text-ink leading-[1.05]`}
            >
              Hello, stranger.
            </h1>

            <p className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-ink-muted">
              @k0w4lzk1 · Kartik T Nair
            </p>
          </div>

          <div className="mt-10 text-[15px] sm:text-base leading-[1.85] text-ink-subtle space-y-5">
            <p>
              I&rsquo;m currently a student who spends most of his time on
              security research and playing CTFs with{" "}
              <a
                href="https://teambi0s.com"
                target="_blank"
                rel="noreferrer noopener"
                className="font-semibold text-accent hover:text-accent-hover underline decoration-accent-soft underline-offset-4 hover:decoration-accent transition"
              >
                teambi0s
              </a>
              , mostly on the web side — and, very recently, started poking
              around in AI security too.
            </p>
            <p>
              I write about things I discover along the way, the kind of stuff
              yesterday-me wasn&rsquo;t aware of but that I found interesting
              enough to bookmark in prose. If any of it helps someone else
              skip a wall I&rsquo;ve already walked into, good.
            </p>
            <p>
              And like any reasonable person, I&rsquo;ve spent a stupendous
              (concerning) amount of time on Minecraft Skyblock :)
            </p>
          </div>

          <section className="mt-14">
            <h2 className="text-[11px] uppercase tracking-[0.3em] text-ink-muted mb-5">
              reach me
            </h2>
            <ul className="space-y-3">
              {SOCIALS.map((s) => (
                <li
                  key={s.label}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4"
                >
                  <span className="inline-block w-28 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted shrink-0">
                    {s.label}
                  </span>
                  <span className="text-[15px] text-ink">
                    {s.href ? (
                      <a
                        href={s.href}
                        target={s.href.startsWith("http") ? "_blank" : undefined}
                        rel={s.href.startsWith("http") ? "me noreferrer noopener" : undefined}
                        className="font-semibold text-accent hover:text-accent-hover underline decoration-accent-soft underline-offset-4 hover:decoration-accent transition"
                      >
                        {s.value}
                      </a>
                    ) : (
                      <span className="font-mono font-semibold text-ink">{s.value}</span>
                    )}
                    {s.note ? (
                      <span className="text-ink-muted text-sm ml-2">
                        — {s.note}
                      </span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-16 border-t border-rule pt-8 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-ink-muted">
            <Link href="/" className="hover:text-ink transition">
              ← home
            </Link>
            <Link href="/blog" className="hover:text-ink transition">
              blog →
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
