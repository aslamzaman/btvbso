"use client";

import { useRouter } from "next/navigation";

export default function RegisterButton({ className, children }) {
  const router = useRouter();

  const handleClick = () => {
    const mobile = sessionStorage.getItem("mobile");
    const nid = sessionStorage.getItem("nid");

    if (mobile && nid) {
      router.push("/profile");
    } else {
      router.push("/register");
    }
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children}
    </button>
  );
}
