"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInSchema } from "@/libs/Schema";
import { getDataFromFirebase } from "@/libs/firebaseFunction";

const membersCollection = "registration";

const fields = [
  { key: "mobile", label: "Mobile Number", type: "tel" },
  { key: "nid", label: "NID Number", type: "text" },
];

export default function SignInForm() {
  const router = useRouter();
  const [values, setValues] = useState({ mobile: "", nid: "" });

  const handleChange = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Normalize the typed values with the sign in schema.
    const credentials = signInSchema([values.nid, values.mobile]);
    const nid = credentials.nid.trim();
    const mobile = credentials.mobile.trim();

    // Load all registrations into IndexedDB, then read them from there.
    const members = await getDataFromFirebase(membersCollection);
    const list = Array.isArray(members) ? members : [];

    // Find the member with this Mobile Number and NID Number.
    const member = list.find(
      (item) =>
        item.mobile?.toString().trim() === mobile &&
        item.nid?.toString().trim() === nid
    );

    if (member) {
      // Keep the credentials so the profile page can load the latest member data.
      sessionStorage.setItem("mobile", mobile);
      sessionStorage.setItem("nid", nid);
      sessionStorage.removeItem("registration");
      router.push("/profile");
      return;
    }

    // Not found: say which values are wrong, then go back to the home page.
    window.alert("Mobile Number or NID Number is incorrect.");
    router.push("/");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.key} className="flex flex-col gap-1.5">
            <label
              htmlFor={`signin-${field.key}`}
              className="text-sm font-semibold text-slate-700 sm:text-base"
            >
              {field.label} :
            </label>
            <input
              id={`signin-${field.key}`}
              name={field.key}
              type={field.type}
              value={values[field.key]}
              onChange={(event) => handleChange(field.key, event.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition-all duration-200 ease-out hover:border-slate-400 hover:shadow focus:border-emerald-600 focus:shadow-md focus:ring-2 focus:ring-emerald-500/25 active:border-emerald-700 sm:text-base"
            />
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="mt-6 cursor-pointer rounded-md bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500/40 active:scale-[0.98] sm:text-base"
      >
        Sign In
      </button>
    </form>
  );
}
