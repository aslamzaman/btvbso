import { Noto_Serif_Bengali } from "next/font/google";
import Profile from "@/components/Profile";



const bengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});



export default function Home() {
  return (

    <div className="w-full max-w-6xl mx-auto my-10">
      <Profile />
    </div>

  );
}
