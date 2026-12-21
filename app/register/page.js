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
          <h4 className="text-md text-gray-600 text-start uppercase">Student Registration</h4>
          <h1 className={`${bengali.className} w-full text-3xl text-blue-600 font-bold text-start`}>শিক্ষার্থী নিবন্ধন</h1>
          <h4 className="text-sm text-gray-600 text-start uppercase">Student Registration Form</h4>

          <p className={`${bengali.className} text-sm leading-12`}>প্রদত্ত তথ্য অবশ্যই সঠিক হতে হবে। তাই, 'রেজিস্টার' (Register) বোতামে ক্লিক করার আগে অনুগ্রহ করে সবকিছু সতর্কতার সাথে দেখে নিন।</p>
          <hr className="mt-4 border border-blue-200" />
        </div>

        <div className="w-full max-w-6xl mx-auto grid grid-cols-2 gap-4">


        <Add />

          
          <div>জমা দিলে আপনি তথ্যের সত্যতা নিশ্চিত করছেন। আগে থেকেই অ্যাকাউন্ট আছে? সাইন ইন করুন</div>
          <div>নিবন্ধন সম্পন্ন করুন</div>


        </div>



      </main>






      <footer className={`${bengali.className} bg-slate-950 text-slate-300`}>
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-2">
              <Image
                src="/assets/round_logo.png"
                alt="Logo"
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <h3 className="text-lg font-bold text-white">বিজ্ঞান সাধারণ ও অসাধারণ</h3>
            </div>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-emerald-400">
              Biggan Sadharon O Osadharon
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              বাংলাদেশ টেলিভিশনের বিজ্ঞানভিত্তিক কুইজ অনুষ্ঠান। শিক্ষার্থীদের জন্য নিবন্ধন, যাচাই,
              শর্টলিস্ট ও অফিসিয়াল ফরম।
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-400">
              দ্রুত লিংক / Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                "হোম / Home",
                "পর্ব / Episodes",
                "শর্টলিস্ট / Shortlist",
                "সাইন ইন / Sign in",
              ].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-slate-300 transition-colors hover:text-white">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-400">
              যোগাযোগ / Contact
            </h3>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-400">
              <li>বাংলাদেশ টেলিভিশন, রামপুরা, ঢাকা-১২১৯</li>
              <li>ফোন / Phone: ০৯৬১২-৩৩৩৪৪৪</li>
              <li>ইমেইল / Email: quiz@btv.gov.bd</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
            <p>© 2026 Bangladesh Television. All rights reserved.</p>
            <p>বাংলাদেশ টেলিভিশন · বিটিভি কুইজ পোর্টাল</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
