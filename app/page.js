import Image from "next/image";
import Link from "next/link";
import { Noto_Serif_Bengali } from "next/font/google";
import Navbar from "@/components/Navbar";
import RegisterButton from "@/components/RegisterButton";
import SignInForm from "@/components/SignInForm";

const bengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const noticeParagraphs = [
  "বাংলাদেশ টেলিভিশনের (বিটিভি) ফিল্ডভিত্তিক বিজ্ঞান বাছাই পর্বের “বিজ্ঞান: সাধারণ ও অসাধারণ” এর চলমান নিবন্ধন চলছে। অংশগ্রহণ ও শর্তাবলি জানতে নিচের নির্দেশনা ও নিয়মাবলি দেখুন। নির্ধারিত সময়ের মধ্যে নিবন্ধন সম্পন্ন করুন।",
  "আগ্রহীদের জানানো যাচ্ছে: প্রথম ধাপে রেজিস্ট্রেশন প্রক্রিয়া সম্পন্ন করার পর শুধুমাত্র নির্বাচিত শিক্ষার্থীদের তালিকা প্রকাশ করা হবে।",
  "বিজ্ঞানী, গবেষক, উদ্ভাবক ও মেধাবী শিক্ষার্থীদের অংশগ্রহণকে উৎসাহিত করা হবে। অনুষ্ঠানটির মাধ্যমে বিজ্ঞান ও প্রযুক্তি বিষয়ে সচেতনতা ও অনুপ্রেরণা ছড়িয়ে দেওয়া হবে। পর্বগুলো YouTube-এ প্রদর্শন করা হবে।",
];

const instructions = [
"রেকর্ডিংয়ের সময় স্কুল বা কলেজের নির্ধারিত ইউনিফর্ম পরিধান করা থেকে বিরত থাকুন।", 
"সম্পূর্ণ সাদা পোশাক পরিধান না করার জন্য বিশেষভাবে অনুরোধ করা হচ্ছে।",
"রেকর্ডিং চলাকালে মুখমণ্ডল কোনো কাপড় বা অন্য কোনো উপকরণ দিয়ে আবৃত রাখা যাবে না। মুখমণ্ডল স্পষ্টভাবে দৃশ্যমান থাকতে হবে।",
"এটি একটি জাতীয় পর্যায়ের অনুষ্ঠান। তাই পোশাক নির্বাচনের ক্ষেত্রে দেশীয় সংস্কৃতি ও ঐতিহ্যের সঙ্গে সামঞ্জস্যপূর্ণ, সর্বজনগ্রহণযোগ্য পোশাক পরিধান করার জন্য অনুরোধ করা হচ্ছে।", 
"দ্বিতীয় পর্বের রেকর্ডিংয়ে প্রথম পর্বে পরিধান করা পোশাক পুনরায় ব্যবহার না করার জন্য অনুরোধ করা হচ্ছে। এ কারণে রেকর্ডিংয়ের জন্য একাধিক সেট পোশাক সঙ্গে নিয়ে আসবেন।",  
"আপনার ব্যক্তিগত তথ্যগুলো ভালোভাবে যাচাই ও মিলিয়ে নিন। কোনো তথ্য ভুল বা অসম্পূর্ণ থাকলে প্রয়োজনীয় সংশোধন নিশ্চিত করুন।",
"আপনার তথ্যসংবলিত ডকুমেন্টটি A4 সাইজের কাগজে উভয় পৃষ্ঠায় (Front & Back) প্রিন্ট করে এক কপি সঙ্গে নিয়ে আসবেন।"
];

const steps = [
  {
    title: "নিবন্ধন",
    text: "NID ও মোবাইল নম্বর দিয়ে অ্যাকাউন্ট খুলুন এবং তথ্য পূরণ করুন।",
  },
  {
    title: "যাচাই ও শর্টলিস্ট",
    text: "তথ্য যাচাইয়ের পর নির্বাচিত শিক্ষার্থীদের তালিকা প্রকাশিত হবে।",
  },
  {
    title: "ফরম প্রিন্ট",
    text: "প্রোফাইল থেকে A4 আকারের অফিশিয়াল ফরম প্রিন্ট করে রেজিস্ট্রেশনে আনুন।",
  },
];

const footerLinks = [
  { label: "হোম / Home", href: "/" },
  { label: "পর্ব / Episodes", href: "#episodes" },
  { label: "শর্টলিস্ট / Shortlist", href: "/shortlist" },
  { label: "সাইন ইন / Sign in", href: "/profile" },
];

export default function Home() {
  return (
    <div className={`${bengali.className} min-h-screen bg-slate-50 text-slate-900`}>
      <Navbar />

      <main>
        {/* Hero Banner */}
        <section className="w-full">
          <div className="relative w-full overflow-hidden bg-slate-900">
            <Image
              src="/assets/banner.jpeg"
              alt="বিজ্ঞান: সাধারণ ও অসাধারণ ব্যানার"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-900/25 to-slate-950/50" />

            <div className="relative mx-auto flex min-h-[520px] w-full max-w-6xl flex-col gap-8 px-4 py-6 sm:min-h-[580px] sm:px-6 sm:py-10 lg:px-8">
              <div className="pt-6 text-center">
                <h1 className="text-3xl font-bold leading-tight text-white drop-shadow-md sm:text-5xl">
                  বিজ্ঞান: সাধারণ ও অসাধারণ
                </h1>
                <p className="mt-2 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300 sm:text-base">
                  Biggan: Sadharon O Osadharon
                </p>
              </div>

              <div className="mt-auto flex w-full items-end justify-between gap-2 sm:gap-6">
                {/* Left image: Jamal */}
                <div className="flex min-w-0 flex-col items-start">
                  <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-white/70 bg-slate-800 shadow-lg sm:h-52 sm:w-40">
                    <Image
                      src="/assets/jamal.png"
                      alt="প্রযোজক মোঃ জামাল উদ্দিন ফরহাদ"
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2 text-left text-[9px] font-semibold leading-tight text-white sm:text-sm">
                    প্রযোজক
                    <br />
                    মোঃ জামাল উদ্দিন ফরহাদ
                  </p>
                </div>

                {/* Buttons: same bottom line as the two photos */}
                <div className="flex flex-nowrap items-end justify-center gap-2 pb-1 sm:gap-3 sm:pb-0">
                  <RegisterButton className="shrink-0 whitespace-nowrap rounded-lg bg-emerald-500 px-3 py-2.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-emerald-400 sm:px-6 sm:py-3 sm:text-base cursor-pointer">
                    Registration
                  </RegisterButton>
                </div>

                {/* Right image: Ibrahim */}
                <div className="flex min-w-0 flex-col items-end">
                  <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-white/70 bg-slate-800 shadow-lg sm:h-52 sm:w-40">
                    <Image
                      src="/assets/ibrahim.png"
                      alt="পরিবেশক ও উপস্থাপক ডঃ মুহসীন ইব্রাহীম"
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2 text-right text-[9px] font-semibold leading-tight text-white sm:text-sm">
                    গবেষণা ও উপস্থাপনা
                    <br />
                    ডঃ মুহাম্মদ ইব্রাহীম
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Notice Board + Instructions */}
        <section id="about" className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold leading-snug text-slate-900">
                নোটিশ বোর্ড
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-emerald-500" />
              <div className="mt-5 space-y-4 text-sm leading-7 text-slate-700 sm:text-base">
                {noticeParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold leading-snug text-slate-900">
                অংশগ্রহণকারীর তথ্য
              </h2>
              <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600">
                Instructions                
              </p>
              <div className="w-20 h-1 mt-2 bg-green-600"></div>
              <p className="mt-6 text-gray-400">
                NID ও মোবাইল দিয়ে সাইন ইন করুন।  প্রোফাইল যাচাই করুন।  বিটিভি অফিসিয়াল ফর্ম প্রিন্ট নিন এবং অংশগ্রহণের দিন সঙ্গে আনুন
              </p>
              <hr className="border-gray-300" />
              <SignInForm />
              <ul className="mt-5 space-y-2.5 text-sm leading-6 text-slate-700 sm:text-base">
                {instructions.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <h4 className="font-bold mt-4">*** সকলকে উপরোক্ত নির্দেশনাবলি যথাযথভাবে অনুসরণ করার জন্য বিশেষভাবে অনুরোধ করা হলো।</h4>
            </article>
          </div>
        </section>

        {/* How to participate */}
        <section className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
            কীভাবে অংশ নেবেন
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 font-sans text-sm font-bold text-emerald-700">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-700">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA bar */}
        <section className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-lg font-bold text-slate-900 sm:text-xl">
                আপনার নাম কি শর্টলিস্ট এ আছে?
              </p>
              <p className="mt-1 text-sm text-slate-700 sm:text-base">
                শর্টলিস্ট দেখুন অথবা নতুন করে নিবন্ধন করুন।
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <RegisterButton className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 sm:text-base cursor-pointer">
                Registration
              </RegisterButton>
            </div>
          </div>
        </section>

        {/* Episodes */}
        <section id="episodes" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {["eb5W3BQ0n1s", "Es4VLsbxH34"].map((videoId) => (
              <div
                key={videoId}
                className="aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm"
              >
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}`}
                  title={`YouTube video ${videoId}`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-slate-200">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <p className="text-base font-bold text-white">
              বিজ্ঞান সাধারণ ও অসাধারণ
            </p>
            <p className="mt-0.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-emerald-400">
              Biggan Sadharon O Osadharon
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              বাংলাদেশ টেলিভিশনের বিজ্ঞানভিত্তিক আয়োজন। অংশগ্রহণের জন্য নিবন্ধন করুন, শর্টলিস্ট দেখুন এবং অফিশিয়াল ফরম প্রিন্ট করুন।
            </p>
          </div>

          <div>
            <p className="text-base font-bold text-white">দ্রুত লিংক / Links</p>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-base font-bold text-white">যোগাযোগ / Contact</p>
            <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-300">
              <li>বাংলাদেশ টেলিভিশন, রামপুরা, ঢাকা-১২১৯</li>
              <li>
                ফোন / Phone:{" "}
                <a href="tel:01715752713" className="hover:text-emerald-400">
                  01715752713
                </a>
              </li>
              <li>
                ইমেইল / Email:{" "}
                <a
                  href="mailto:mofizulcmes@gmail.com"
                  className="hover:text-emerald-400"
                >
                  mofizulcmes@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
