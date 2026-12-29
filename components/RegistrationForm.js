"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { profileFields } from "@/libs/memberData";
import { createMember, getAllMembers } from "@/libs/memberCrud";

const requiredFields = new Set(["nameEnglish", "nameBangla", "nid", "mobile"]);

const initialValues = profileFields.reduce((values, field) => {
  values[field.key] = "";
  return values;
}, {});

export default function RegistrationForm() {
  const router = useRouter();
  const [values, setValues] = useState(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;
    setError("");

    const trimmed = profileFields.reduce((data, field) => {
      data[field.key] = (values[field.key] ?? "").toString().trim();
      return data;
    }, {});

    const missing = profileFields.filter(
      (field) => requiredFields.has(field.key) && !trimmed[field.key]
    );

    if (missing.length > 0) {
      setError(
        `Required fields: ${missing.map((field) => field.label).join(", ")}`
      );
      return;
    }

    setIsSubmitting(true);

    try {
      // Do not allow the same NID or Mobile Number to register twice.
      const members = await getAllMembers();
      const list = Array.isArray(members) ? members : [];
      const duplicate = list.find(
        (item) =>
          item.nid?.toString().trim() === trimmed.nid ||
          item.mobile?.toString().trim() === trimmed.mobile
      );

      if (duplicate) {
        setError(
          "This NID or Mobile Number is already registered. Please sign in instead."
        );
        return;
      }

      const result = await createMember({
        ...trimmed,
        createdAt: new Date().toISOString(),
      });

      if (
        typeof result !== "string" ||
        !result.startsWith("Data saved successfully")
      ) {
        setError("Registration could not be completed. Please try again.");
        return;
      }

      // Keep the credentials so the profile page can load the new member.
      sessionStorage.setItem("mobile", trimmed.mobile);
      sessionStorage.setItem("nid", trimmed.nid);
      sessionStorage.removeItem("registration");
      router.push("/profile");
    } catch (err) {
      console.error("Registration failed:", err);
      setError("Registration could not be completed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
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
              required={requiredFields.has(field.key)}
              value={values[field.key] ?? ""}
              onChange={(event) => handleChange(field.key, event.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition-all duration-200 ease-out hover:border-slate-400 hover:shadow focus:border-emerald-600 focus:shadow-md focus:ring-2 focus:ring-emerald-500/25 active:border-emerald-700 sm:text-base"
            />
          </div>
        ))}
      </div>

      {error && (
        <p
          role="alert"
          className="mt-5 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-8 rounded-md bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:text-base cursor-pointer"
      >
        {isSubmitting
          ? "অপেক্ষা করুন... / Submitting..."
          : "নিবন্ধন সম্পন্ন করুন / Submit"}
      </button>
    </form>
  );
}
