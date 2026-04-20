import Link from "next/link";
import { Miltonian } from "next/font/google";
import ThemeToggle from "@/components/ThemeToggle";

const miltonian = Miltonian({
  subsets: ["latin"],
  weight: "400",
});

export default function Navbar() {
  return (
    <nav
      className={`${miltonian.className} w-full flex justify-between items-center gap-3 px-4 sm:px-6 md:px-10 py-3 sm:py-4`}
    >
      <h1 className="text-3xl sm:text-4xl md:text-6xl font-normal leading-none">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          k0w4lzk1
        </Link>
      </h1>

      <div className="flex items-center gap-4 sm:gap-6 md:gap-10 text-lg sm:text-xl md:text-3xl">
        <Link href="/blog" className="hover:opacity-70 transition-opacity">
          Blog
        </Link>
        <Link href="/about" className="hover:opacity-70 transition-opacity">
          About
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
