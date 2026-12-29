import { Noto_Serif_Bengali } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProfileView from "./ProfileView";

const bengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Profile Page | বিজ্ঞান: সাধারণ ও অসাধারণ",
};

export default function ProfilePage() {
  return (
    <div className={`${bengali.className} min-h-screen bg-slate-50 text-slate-900`}>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6 lg:px-8">
        <ProfileView />
      </main>
      <Footer />
    </div>
  );
}
