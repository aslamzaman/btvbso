import { Noto_Serif_Bengali } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegistrationForm from "@/components/RegistrationForm";

const bengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Registration Form | বিজ্ঞান: সাধারণ ও অসাধারণ",
};

export default function RegisterPage() {
  return (
    <div className={`${bengali.className} min-h-screen bg-white text-slate-900`}>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6 lg:px-8">
        <section className="border-2 border-slate-800 bg-white p-5 sm:p-8">
          <h1 className="text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
            Registration Form
          </h1>
          <RegistrationForm />
        </section>
      </main>
      <Footer />
    </div>
  );
}
