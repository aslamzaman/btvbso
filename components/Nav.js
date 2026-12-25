import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Galary", href: "/#episodes" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  return (
    <header className="mx-auto w-full max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border border-slate-300 bg-white px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <span className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-full border border-slate-300">
            <Image
              src="/assets/logo-1.png"
              alt="বিজ্ঞান: সাধারণ ও অসাধারণ লোগো"
              fill
              sizes="44px"
              className="object-contain"
            />
          </span>
          <span className="text-base font-bold leading-tight text-slate-900 sm:text-lg">
            বিজ্ঞান: সাধারণ ও অসাধারণ
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-4 font-sans text-xs font-semibold uppercase tracking-wider sm:text-sm">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-slate-700 transition-colors hover:text-emerald-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
