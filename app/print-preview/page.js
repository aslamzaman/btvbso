"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getDataFromFirebase } from "@/libs/firebaseFunction";

const membersCollection = "registration";

// Values on page 1. The position is a percent of the page width and height.
const textFields = [
  { key: "nameEnglish", left: 46.5, top: 15.62, width: 50 },
  { key: "nicNameEnglish", left: 48, top: 17.87, width: 60 },
  { key: "nid", left: 45, top: 20.42, width: 48 },
  { key: "presentAddress", left: 28.2, top: 22.79, width: 50 },
  { key: "permanentAddress", left: 26.7, top: 25.02, width: 90 },
  { key: "mobile", left: 30.4, top: 27.22, width: 26 },
  { key: "email", left: 63.3, top: 27.22, width: 20.5, size: "2.6mm" },
  { key: "bankAccountName", left: 48.5, top: 50.72, width: 30 },
  { key: "bankName", left: 22.5, top: 55.17, width: 33 },
  { key: "branchName", left: 63.0, top: 55.17, width: 21 },
];

// Boxed fields on page 1. Each box holds one character.
const boxedFields = [
  { key: "bankAccountNumber", left: 31.4, top: 44.45, width: 59.0, height: 3.4, boxes: 16 },
  { key: "routingNumber", left: 31.75, top: 57.85, width: 32.8, height: 3.7, boxes: 9 },
];

const valueStyle = {
  position: "absolute",
  transform: "translateY(-85%)",
  fontSize: "3.25mm",
  lineHeight: 1.2,
  color: "#0f172a",
  whiteSpace: "nowrap",
  overflow: "hidden",
};

const Page = ({ children, background, first = false, className = "" }) => (
  <div
    className={`relative overflow-hidden bg-white shadow-md print:shadow-none ${className}`}
    style={{ width: "210mm", height: "297mm" }}
  >
    <Image
      src={background}
      alt=""
      fill
      priority={first}
      sizes="2463mm"   
      className="object-fill"
    />
    {children}
  </div>
);

export default function PrintPreviewPage() {
  const [data, setData] = useState({});

  useEffect(() => {
    let isCancelled = false;

    const loadPreview = async () => {
      // Read the signed-in member's credentials.
      const mobile = sessionStorage.getItem("mobile")?.trim();
      const nid = sessionStorage.getItem("nid")?.trim();

      if (!mobile || !nid) return;

      // Load all registrations, then find the member with this Mobile Number and NID Number.
      const members = await getDataFromFirebase(membersCollection);
      const list = Array.isArray(members) ? members : [];
      const member = list.find(
        (item) =>
          item.mobile?.toString().trim() === mobile &&
          item.nid?.toString().trim() === nid
      );

      if (!isCancelled && member) {
        setData(member);
      }
    };

    loadPreview();

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-200">
      <style>{`
        @page { size: A4; margin: 0; }
        @media print {
          html, body { margin: 0; background: #fff; }
          .no-print { display: none !important; }
        }
      `}</style>

      <div className="no-print flex flex-wrap items-center justify-center gap-3 px-4 py-4 sm:justify-between">
        <Link
          href="/profile"
          className="rounded-md border border-slate-400 bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 sm:text-sm"
        >
          Back
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="cursor-pointer rounded-md bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 sm:text-sm"
        >
          Print
        </button>
      </div>

      <div className="mx-auto flex w-full flex-col items-center gap-4 px-2 pb-10 print:block print:gap-0 print:px-0 print:pb-0">
        <Page
          background="/assets/Page_01.jpg"
          first
          className="print:break-after-page"
        >
          {textFields.map((field) => (
            <span
              key={field.key}
              style={{
                ...valueStyle,
                left: `${field.left}%`,
                top: `${field.top}%`,
                maxWidth: `${field.width ?? 100}%`,       
                fontSize: field.size || valueStyle.fontSize,            
              }}
            >
              {data[field.key] || ""}
            </span>
          ))}

          {boxedFields.map((field) => {
            const value = (data[field.key] || "").toString();
            return (
              <div
                key={field.key}
                className="absolute flex"
                style={{
                  left: `${field.left}%`,
                  top: `${field.top}%`,
                  width: `${field.width}%`,
                  height: `${field.height}%`,
                }}
              >
                {Array.from({ length: field.boxes }).map((_, index) => (
                  <span
                    key={index}
                    className="flex flex-1 items-center justify-center"
                    style={{ fontSize: "4.00mm", lineHeight: 1, color: "#0f172a" }}
                  >
                    {value[index] || ""}
                  </span>
                ))}
              </div>
            );
          })}
        </Page>

        <Page background="/assets/Page_02.jpg" />
      </div>
    </div>
  );
}
