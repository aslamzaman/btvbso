import Image from "next/image";
import Link from "next/link";
import { Noto_Serif_Bengali } from "next/font/google";
import { YouTubeEmbed } from '@next/third-parties/google';
import SignIn from "@/components/SignIn";
import RegisterButton from "@/components/RegisterButton";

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
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/assets/logo-1.png"
              alt="Logo"
              width={40}
              height={40}
              className="h-9 w-9 shrink-0"
            />
            <span
              className={`${bengali.className} text-base font-bold leading-tight tracking-tight text-slate-900 sm:text-lg`}
            >
              বিজ্ঞান সাধারণ ও অসাধারণ
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-1 text-sm font-medium">
            {navLinks.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-lg px-3.5 py-2.5 transition-colors duration-200 ${index === 0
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
        <section id="top" className="relative h-[425px] isolate overflow-hidden border-b border-slate-200 bg-[url(/assets/banner.jpeg)] bg-center bg-no-repeat bg-cover">
          <div className="relative mx-auto w-full max-w-6xl overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/40 to-transparent"
            />

            <div className="absolute inset-x-4 top-14 max-sm:top-10 z-10 mx-auto flex max-w-4xl flex-col items-center text-center leading-none">
              <h1
                className={`${bengali.className} text-balance text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl`}
              >
                বিজ্ঞান সাধারণ ও অসাধারণ
              </h1>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300 sm:text-sm">
                Biggan Sadharon O Osadharon
              </p>
            </div>

          </div>



          <div className="absolute w-full bottom-px">

            <div className="w-full bottom-px flex justify-between">
              <div className="w-[200px] h-[200px] lg:w-[250px] lg:h-[250px] flex flex-col items-center text-center justify-between bg-no-repeat bg-cover bg-center bg-[url(/assets/jamal.png)]">
                <div></div>
                <div className={`${bengali.className} w-full py-1 flex flex-col items-center text-center bg-linear-to-b from-cyan-500 to-blue-800 rounded-t-full`}>
                  <h2 className="text-base text-yellow-300">প্রযোজনা</h2>
                  <p className="text-lg font-bold text-white leading-4">জামাল উদ্দিন ফরহাদ</p>
                </div>
              </div>
              <div className="w-[200px] h-[200px] lg:w-[250px] lg:h-[250px] flex flex-col items-center text-center justify-between bg-no-repeat bg-cover bg-center bg-[url(/assets/ibrahim.png)]">
                <div></div>
                <div className={`${bengali.className} w-full py-1 flex flex-col items-center text-center bg-linear-to-b from-cyan-500 to-blue-800 rounded-t-full`}>
                  <h2 className="text-base text-yellow-300">গবেষণা ও উপস্থাপনা</h2>
                  <p className="text-lg font-bold text-white leading-4">ড. মুহাম্মদ ইব্রাহীম</p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute w-full bottom-[50px] lg:bottom-[20px] flex flex-col items-center text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <RegisterButton />
            </div>
          </div>


        </section>





        <div className="mx-auto w-full max-w-6xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <section className={`${bengali.className} grid grid-cols-1 gap-6 lg:grid-cols-2`}>
            <article className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/5 transition-shadow duration-200 hover:shadow-md sm:p-8">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5h2M12 5v14M5 19h14M7 9a5 5 0 0 0 10 0" />
                  </svg>
                </span>
                <div>
                  <h2 className="text-xl font-bold leading-snug text-slate-900 sm:text-2xl">নোটিশ বোর্ড</h2>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-600">
                    Notice Board
                  </p>
                </div>
              </div>

              <p className="mt-4 inline-flex w-fit items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                তারিখ: ২০২৬-১২-২০
              </p>
              <hr className="my-5 border-slate-200" />
              <p className="py-4 text-sm leading-relaxed text-slate-600 sm:text-base">

                বাংলাদেশ টেলিভিশনের (বিটিভি) জনপ্রিয় কুইজ প্রতিযোগিতা <span className="font-bold text-slate-900">'বিজ্ঞান সাধারণ ও অসাধারণ'</span>-এর আসন্ন পর্বগুলোর জন্য মাধ্যমিক ও উচ্চ মাধ্যমিক পর্যায়ে ২৫ থেকে ৩০ জন অংশগ্রহণকারীর (ছেলে ও মেয়ে) প্রাথমিক তথ্য সংগ্রহ করা হচ্ছে। সংগৃহীত তথ্যের ভিত্তিতে নির্ধারিত আবেদন ফর্ম পূরণ করা হবে।
              </p>
              <ul className="list-disc">         
                  <li>আবেদনের আহ্বান: আগ্রহী শিক্ষার্থীদের নির্ধারিত ফর্ম পূরণ করে যথাসময়ে আবেদন করার জন্য অনুরোধ করা হচ্ছে।</li>

                  <li>পর্বভিত্তিক বিজ্ঞপ্তি: প্রতিটি রেকর্ডিং/অনুষ্ঠানের পূর্বে আলাদা নোটিশের মাধ্যমে সময়সূচি ও অন্যান্য নির্দেশনা জানানো হবে।</li>

                  <li>সম্প্রচার মাধ্যম: নির্বাচিত ও ধারণকৃত অনুষ্ঠানগুলো বাংলাদেশ টেলিভিশন (BTV)-এ সম্প্রচারের পাশাপাশি YouTube-এ প্রকাশ করা হবে।</li>
              </ul>
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold leading-relaxed text-emerald-800 sm:text-base">
                আগামী ২০২৬-১২-২১ তারিখ সকাল ১০.০০ টায় সকল অংশগ্রহণকারীকে উপস্থিত থাকার জন্য অনুরোধ করা হলো।
              </div>
            </article>

            <article className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/5 transition-shadow duration-200 hover:shadow-md sm:p-8">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 19V6a2 2 0 0 1 2-2h9l5 5v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM14 4v5h5M8 13h8M8 17h5" />
                  </svg>
                </span>
                <div>
                  <h2 className="text-xl font-bold leading-snug text-slate-900 sm:text-2xl">শিক্ষার্থী পোর্টাল</h2>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky-600">
                    Student Portal
                  </p>
                </div>
              </div>
              <SignIn />
              <hr className="my-4 border-slate-200" />
              <h1 className="text-lg font-bold text-slate-900">নির্দেশাবলী / Instructions</h1>
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {[
                  "ফর্ম প্রিন্ট ও সংরক্ষণ: EFTN ফর্মটি একটি A4 সাইজের কাগজের উভয় পৃষ্ঠায় (এপিঠ-ওপিঠ) প্রিন্ট করুন এবং অংশগ্রহণের দিন অবশ্যই সঙ্গে আনুন।",
                  "তথ্য যাচাই: প্রিন্টের পূর্বে আপনার ব্যক্তিগত তথ্যগুলো ভালোভাবে যাচাই করে নিশ্চিত হয়ে নিন।",
                  "এটি একটি জাতীয় অনুষ্ঠান; তাই পোশাক দেশীয় ও সার্বজনীন হওয়া বাঞ্ছনীয়।",
                  "স্কুল বা কলেজের নির্ধারিত পোশাক (ইউনিফর্ম) পরিধান করবেন না।",
                  "ধবধবে সাদা পোশাক পরিহার করুন।",
                  "দ্বিতীয় পর্বের রেকর্ডিংয়ে প্রথম পর্বের পোশাক পুনরায় পরিধান করবেন না। এ কারণে একাধিক পোশাক সঙ্গে রাখার জন্য অনুরোধ করা হলো।",
                  "রেকর্ডিং সংক্রান্ত সতর্কতা: রেকর্ডিং চলাকালীন মুখের ওপর কোনো ধরনের কাপড় বা আচ্ছাদন রাখবেন না।",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </section>

          <section>
            <div className={bengali.className}>
              <SectionHeading bn="কীভাবে অংশ নেবেন" en="How to take part" />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  step: "১",
                  title: "নিবন্ধন",
                  text: "NID ও মোবাইল নম্বর দিয়ে অ্যাকাউন্ট খুলুন এবং তথ্য পূরণ করুন।",
                },
                {
                  step: "২",
                  title: "যাচাই ও শর্টলিস্ট",
                  text: "তথ্য যাচাইয়ের পর নির্বাচিত শিক্ষার্থীদের তালিকা প্রকাশিত হবে।",
                },
                {
                  step: "৩",
                  title: "ফরম প্রিন্ট",
                  text: "প্রোফাইল থেকে A4 অফিসিয়াল ফরম প্রিন্ট করে রেকর্ডিংয়ে আনুন।",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className={`${bengali.className} flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-7`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-base font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            className={`${bengali.className} flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-900 px-6 py-8 text-center shadow-xl shadow-slate-900/10 sm:px-10 md:flex-row md:text-left`}
          >
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                আপনার নাম কি শর্টলিস্ট এ আছে?
              </h2>
              <p className="mt-1 text-sm text-slate-300 sm:text-base">
                শর্টলিস্ট দেখুন অথবা নতুন করে নিবন্ধন করুন।
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <RegisterButton />
            </div>
          </section>



          <section className="w-full flex justify-center">
            <div className="w-9/12 mx-auto p-4">

              <YouTubeEmbed
                videoid="Es4VLsbxH34"
                height={400}
                width="100%"
                params="controls=1"
              />
            </div>

          </section>



        </div>
      </main>






      <footer className={`${bengali.className} bg-slate-950 text-slate-300`}>
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-2">
              <Image
                src="/assets/logo-1.png"
                alt="Logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-full"
              />
              <h3 className="text-lg font-bold text-white">বিজ্ঞান সাধারণ ও অসাধারণ</h3>
            </div>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-emerald-400">
              Biggan Sadharon O Osadharon
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              বাংলাদেশ টেলিভিশনের বিজ্ঞানভিত্তিক সাপ্তাহিক কুইজ অনুষ্ঠান। শিক্ষার্থীদের জন্য নিবন্ধন, যাচাই,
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
              <li>ফোন / Phone: 01715752713</li>
              <li>ইমেইল / Email: mofizulcmes@gmail.com</li>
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
