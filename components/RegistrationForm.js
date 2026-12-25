"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { profileFields } from "@/libs/memberData";

const initialValues = profileFields.reduce((values, field) => {
  values[field.key] = "";
  return values;
}, {});

export default function RegistrationForm() {
  const router = useRouter();
  const [values, setValues] = useState(initialValues);

  const handleChange = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sessionStorage.setItem("registration", JSON.stringify(values));
    router.push("/profile");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mt-6 space-y-4">
        {profileFields.map((field) => (
          <div
            key={field.key}
            className="grid grid-cols-1 items-center gap-x-6 gap-y-1.5 sm:grid-cols-[200px_1fr]"
          >
            <label
              htmlFor={field.key}
              className="text-sm font-semibold text-slate-700 sm:text-base"
            >
              {field.label} :
            </label>
            <input
              id={field.key}
              name={field.key}
              type={field.key === "email" ? "email" : "text"}
              value={values[field.key] ?? ""}
              onChange={(event) => handleChange(field.key, event.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition-all duration-200 ease-out hover:border-slate-400 hover:shadow focus:border-emerald-600 focus:shadow-md focus:ring-2 focus:ring-emerald-500/25 active:border-emerald-700 sm:text-base"
            />
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="mt-8 rounded-md bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500/40 active:scale-[0.98] sm:text-base"
      >
        নিবন্ধন সম্পন্ন করুন / Submit
      </button>
    </form>
  );
}
