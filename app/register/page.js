import Image from "next/image";
import Link from "next/link";
import { Noto_Serif_Bengali } from "next/font/google";
import Add from "@/components/RegisterForm";



const bengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/" },
  { label: "Services", href: "/" },
  { label: "Contact", href: "/" },
];

function SectionHeading({ bn, en }) {
  return (
    <div className="mb-6">
      <h2 className={`${bengali.className} text-2xl font-bold leading-snug text-slate-900 sm:text-3xl`}>
        {bn}
      </h2>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600">
        {en}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/assets/logo-1.png"
              alt="Logo"
              width={40}
              height={40}
              className="h-9 w-9 shrink-0"
            />
            <span
              className={`${bengali.className} text-base font-bold leading-tight text-slate-900 sm:text-lg`}
            >
              বিজ্ঞান সাধারণ ও অসাধারণ
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-1 text-sm font-medium">
            {navLinks.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-md px-3 py-2 transition-colors ${index === 0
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

      <main>
        <div className="w-full max-w-6xl mx-auto my-10">
          <Add />
        </div>
      </main>

    </div>
  );
}
