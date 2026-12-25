import Link from "next/link";

const footerLinks = [
  { label: "হোম / Home", href: "/" },
  { label: "পর্ব / Episodes", href: "/#episodes" },
  { label: "শর্টলিস্ট / Shortlist", href: "/shortlist" },
  { label: "সাইন ইন / Sign in", href: "/profile" },
];

export default function Footer() {
  return (
    <footer id="contact" className="mx-auto w-full max-w-5xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 border border-slate-300 bg-white px-4 py-6 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-base font-bold text-slate-900">
            বিজ্ঞান সাধারণ ও অসাধারণ
          </p>
          <p className="mt-0.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-emerald-600">
            Biggan Sadharon O Osadharon
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            বাংলাদেশ টেলিভিশনের বিজ্ঞানভিত্তিক সাপ্তাহিক আয়োজন। শিক্ষার্থীদের জন্য নিবন্ধন, যাচাই, শর্টলিস্ট ও অফিশিয়াল ফরম।
          </p>
        </div>

        <div>
          <p className="text-base font-bold text-slate-900">দ্রুত লিংক / Links</p>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-emerald-700"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-base font-bold text-slate-900">যোগাযোগ / Contact</p>
          <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-700">
            <li>বাংলাদেশ টেলিভিশন, রামপুরা, ঢাকা-১২১৯</li>
            <li>
              ফোন / Phone:{" "}
              <a href="tel:01715752713" className="hover:text-emerald-700">
                01715752713
              </a>
            </li>
            <li>
              ইমেইল / Email:{" "}
              <a
                href="mailto:mofizulcmes@gmail.com"
                className="hover:text-emerald-700"
              >
                mofizulcmes@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
