import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Galary", href: "#episodes" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/assets/logo-1.png"
            alt="বিজ্ঞান: সাধারণ ও অসাধারণ লোগো"
            width={44}
            height={44}
            className="h-10 w-10 shrink-0 object-contain"
          />
          <span className="text-base font-bold leading-tight text-slate-900 sm:text-lg">
            বিজ্ঞান: সাধারণ ও অসাধারণ
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-1 font-sans text-sm font-medium">
          {navLinks.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className={`rounded-md px-3 py-2 tracking-wide transition-colors ${
                index === 0
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
