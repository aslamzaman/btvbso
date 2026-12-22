"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Noto_Serif_Bengali } from "next/font/google";

// The same Bangla serif font as the profile page. display "block" keeps the
// font from swapping to a fallback while the print dialog is open.
const bengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "600", "700"],
  display: "block",
  preload: true,
  fallback: ["serif"],
});

// A4 print preview: page 1 (form) and page 2 (instructions) are background images.
// Coordinates are in percent of the A4 sheet, taken from the form image.

const SHEET_STYLE = {
  width: "210mm",
  height: "297mm",
};

// Value positions on page 1. `top` is the dotted line; text sits just above it.
const POS = {
  name: { left: "44.3%", top: "16.25%", width: "50%" },
  nicName: { left: "30%", top: "18.5%", width: "63%" },
  nid: { left: "50%", top: "21.2%", width: "50%" },
  presentAddress: { left: "27.4%", top: "23.6%", width: "61%" },
  permanentAddress: { left: "25.5%", top: "25.9%", width: "63%" },
  mobile: { left: "28%", top: "28.1%", width: "26%" },
  email: { left: "61.1%", top: "28.1%", width: "28%" },
  bankAccountName: { left: "46%", top: "51.3%", width: "80%" },
  bankName: { left: "21.8%", top: "56%", width: "29%" },
  branchName: { left: "62%", top: "56%", width: "29%" },
};

// Box strips on page 1: left, top, width, height and cell count.
const BOX = {
  bankAccountNumber: { left: "31.4%", top: "44.7%", width: "62%", height: "3.43%", count: 17 },
  routingNumber: { left: "31.6%", top: "58.2%", width: "33.3%", height: "3.43%", count: 9 },
};

// The form image is a real <img>, not a CSS background, so it always prints.
const Sheet = ({ src, children }) => (
  <div
    className="sheet relative mx-auto overflow-hidden bg-white shadow-lg print:shadow-none"
    style={SHEET_STYLE}
  >
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={src}
      alt=""
      className="absolute inset-0 h-full w-full"
      style={{ objectFit: "fill" }}
    />
    {children}
  </div>
);

// Text that sits on top of a dotted line.
const Line = ({ value, left, top, width }) => {
  if (!value) return null;
  return (
    <span
      className="absolute whitespace-nowrap overflow-hidden text-slate-900"
      style={{
        left,
        top,
        width,
        transform: "translateY(-100%)",
        paddingBottom: "1px",
        fontSize: "13pt",
        lineHeight: 1.4,
        fontFamily: bengali.style.fontFamily,
      }}
    >
      {value}
    </span>
  );
};

// One character per box in a strip of boxes.
const Boxes = ({ value, left, top, width, height, count }) => (
  <div className="absolute flex" style={{ left, top, width, height }}>
    {Array.from({ length: count }).map((_, index) => (
      <span
        key={index}
        className="flex flex-1 items-center justify-center text-slate-900"
        style={{ fontSize: "12pt", lineHeight: 1, fontFamily: bengali.style.fontFamily }}
      >
        {value ? value[index] || "" : ""}
      </span>
    ))}
  </div>
);


const BoxValue = ({ value, left, top, width }) => {
  const freshValue = String(value).replace(/\D/g, "");
  const splitValue = freshValue.split("");
  return (
    <div className="absolute flex flex-row justify-between" style={{ width, left, top }} >
      {splitValue.map((item, index) => (
        <span key={index}>{item}</span>
      ))}
    </div>
  )
}


const TextLine = ({ value, left, top }) => {
  return (
    <div className="absolute w-auto flex flex-row justify-between" style={{ left, top }} >
        <span>{value}</span>
    </div>
  )
}


const PrintPreview = () => {
  const [data, setData] = useState(null);
  const [ready, setReady] = useState(false);

  // Wait for the web font before printing, so the print dialog does not use a
  // fallback font.
  const handlePrint = async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    window.print();
  };

  useEffect(() => {
    try {
      const value = sessionStorage.getItem("memberData");
      setData(value ? JSON.parse(value) : null);
    } catch (error) {
      console.error("Error reading member data:", error);
      setData(null);
    } finally {
      setReady(true);
    }
  }, []);

  if (!ready) return null;

  if (data === null) {
    return (
      <div className="mx-4 my-10 rounded-md border-2 border-gray-300 bg-white p-6 text-center shadow-md">
        <h2 className="text-2xl font-bold text-blue-600">No profile data found</h2>
        <p className="mt-2 text-sm text-slate-600">Please sign in first.</p>
        <Link href="/" className="inline-block bg-blue-600 hover:bg-blue-800 text-white mt-4 px-4 py-2 font-semibold rounded-md">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className={`${bengali.className} min-h-screen bg-slate-200 py-6 print:bg-white print:p-0`}>
      <style>{`
        @page { size: A4; margin: 0; }
        .sheet { break-after: page; }
        .sheet:last-of-type { break-after: auto; }
        @media print {
          html, body { background: #ffffff !important; }
          .sheet { box-shadow: none !important; }
          .sheet img { display: block !important; max-width: none; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          /* Keep the Bangla serif font in the printed sheet. */
          .sheet, .sheet * { font-family: ${bengali.style.fontFamily} !important; }
        }
      `}</style>

      <div className="mx-auto mb-6 flex w-full max-w-[210mm] items-center justify-between gap-3 px-4 print:hidden">
        <div>
          <h1 className="text-lg font-bold text-slate-900">Print Preview</h1>
          <p className="text-xs text-slate-600">A4 · 2 pages · use Print and choose {'"Save as PDF"'} if needed.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/profile" className="bg-gray-100 hover:bg-gray-300 text-black px-4 py-2 text-sm font-semibold rounded-md">
            Back
          </Link>
          <button onClick={handlePrint} className="bg-blue-600 hover:bg-blue-800 text-white px-4 py-2 text-sm font-semibold rounded-md cursor-pointer">
            Print
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-8 print:gap-0">

        <Sheet src="/assets/Page_01.jpg">
          <BoxValue value="00542654" left="0px" top="0px" width="500px" />
          <TextLine value="মোঃ মফিজুল হক" left="10px" top="50px" />
          <Line value={data.nameBangla || data.nameEnglish} {...POS.name} />
          <Line value={data.nicNameBangla || data.nicNameEnglish} {...POS.nicName} />
          <Line value={data.nid} {...POS.nid} />
          <Line value={data.presentAddress} {...POS.presentAddress} />
          <Line value={data.permanentAddress} {...POS.permanentAddress} />
          <Line value={data.mobile} {...POS.mobile} />
          <Line value={data.email} {...POS.email} />
          <Boxes value={data.bankAccountNumber} {...BOX.bankAccountNumber} />
          <Line value={data.bankAccountName} {...POS.bankAccountName} />
          <Line value={data.bankName} {...POS.bankName} />
          <Line value={data.branchName} {...POS.branchName} />
          <Boxes value={data.routingNumber} {...BOX.routingNumber} />
        </Sheet>

        <Sheet src="/assets/Page_02.jpg" />
        <div className="w-[210mm] h-[297mm] flex justify-center items-center">The default size of an A4 page in pixels is 2480 × 3508 px at 300 DPI (standard print quality), though it changes depending on the resolution you need—see the Moda A4 Paper Size Specifications for a full breakdown</div>
        <div className="w-[210mm] h-[297mm] flex justify-center items-center">The default size of an A4 page in pixels is 2480 × 3508 px at 300 DPI (standard print quality), though it changes depending on the resolution you need—see the Moda A4 Paper Size Specifications for a full breakdown</div>
        <div className="w-[210mm] h-[297mm] flex justify-center items-center">The default size of an A4 page in pixels is 2480 × 3508 px at 300 DPI (standard print quality), though it changes depending on the resolution you need—see the Moda A4 Paper Size Specifications for a full breakdown</div>
        <div className="w-[210mm] h-[297mm] flex justify-center items-center">The default size of an A4 page in pixels is 2480 × 3508 px at 300 DPI (standard print quality), though it changes depending on the resolution you need—see the Moda A4 Paper Size Specifications for a full breakdown</div>
        <div className="w-[210mm] h-[297mm] flex justify-center items-center">The default size of an A4 page in pixels is 2480 × 3508 px at 300 DPI (standard print quality), though it changes depending on the resolution you need—see the Moda A4 Paper Size Specifications for a full breakdown</div>

     
      </div>
    </div>
  );
};

export default PrintPreview;
