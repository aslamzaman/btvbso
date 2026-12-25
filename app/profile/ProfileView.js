"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { profileFields } from "@/libs/memberData";
import { getDataFromFirebase } from "@/libs/firebaseFunction";

const membersCollection = "registration";

export default function ProfileView() {
  const router = useRouter();
  const [data, setData] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    const loadProfile = async () => {
      // Read the signed-in member's credentials.
      const mobile = sessionStorage.getItem("mobile")?.trim();
      const nid = sessionStorage.getItem("nid")?.trim();

      // No credentials: go to the home page.
      if (!mobile || !nid) {
        router.replace("/");
        return;
      }

      // Load all registrations, then find the member with this Mobile Number and NID Number.
      const members = await getDataFromFirebase(membersCollection);
      const list = Array.isArray(members) ? members : [];
      const member = list.find(
        (item) =>
          item.mobile?.toString().trim() === mobile &&
          item.nid?.toString().trim() === nid
      );

      if (isCancelled) return;

      // Not found: go to the home page.
      if (!member) {
        router.replace("/");
        return;
      }

      setData(member);
    };

    loadProfile();

    return () => {
      isCancelled = true;
    };
  }, [router]);

  if (!data) {
    return (
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-gradient-to-r from-emerald-50 to-white px-5 py-5 sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
            Profile Page
          </h1>
          <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600">
            Registration Details
          </p>
        </div>
        <p className="px-5 py-8 text-sm text-slate-700 sm:px-8 sm:text-base">
          Loading profile…
        </p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-gradient-to-r from-emerald-50 to-white px-5 py-5 sm:px-8">
        <div>
          <h1 className="text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
            Profile Page
          </h1>
          <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600">
            Registration Details
          </p>
        </div>

        <button
         id="priviewButton"
          type="button"
          onClick={() => router.push("/print-preview")}
          className="shrink-0 cursor-pointer rounded-md bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500/40 active:scale-[0.98] sm:text-sm"
        >
          Print Preview
        </button>
      </div>

      <dl className="divide-y divide-slate-100 px-5 sm:px-8">
        {profileFields.map((field) => (
          <div
            key={field.key}
            className="grid grid-cols-1 gap-x-6 gap-y-1 py-3.5 transition-colors duration-200 hover:bg-slate-50/70 sm:grid-cols-[220px_1fr] sm:px-2"
          >
            <dt className="font-sans text-xs font-semibold uppercase tracking-wide text-slate-500 sm:text-sm sm:normal-case sm:tracking-normal">
              {field.label}
            </dt>
            <dd className="break-words text-sm font-semibold text-slate-900 sm:text-base sm:font-normal">
              {data[field.key] || "—"}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200 bg-slate-50 px-5 py-3 font-sans text-xs text-slate-500 sm:px-8">
        <span>ID: {data.id || "—"}</span>
        <span className="hidden h-3 w-px bg-slate-300 sm:inline-block" />
        <span>
          Created:{" "}
          {data.createdAt
            ? new Date(data.createdAt).toLocaleString("en-GB")
            : "—"}
        </span>
      </div>
    </section>
  );
}
