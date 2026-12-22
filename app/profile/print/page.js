"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Noto_Serif_Bengali } from "next/font/google";


const bengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "600", "700"],
  display: "block",
  preload: true,
  fallback: ["serif"],
});


const SHEET_STYLE = {
  width: "210mm",
  height: "297mm",
};


const Sheet = ({ src, children }) => {
  return (
    <div className="sheet relative mx-auto overflow-hidden bg-white shadow-lg print:shadow-none print:w-[210mm] h-[297mm]" style={SHEET_STYLE}>
      <Image src={src} width={2480} height={3508} alt="Form 1" className="absolute inset-0 h-full w-full object-cover" />
      {children}
    </div>
  )
};


const BoxValue = ({ value, left, top, width }) => {
  const freshValue = String(value ?? "").replace(/\D/g, "");
  const splitValue = freshValue.split("");
  return (
    <div className="absolute flex flex-row justify-between" style={{ width, left, top }} >
      {splitValue.map((item, index) => (
        <span className="text-xl" key={index}>{item}</span>
      ))}
    </div>
  )
}


const TextLine = ({ value, width, left, top }) => {
  return (
    <div className="absolute text-md whitespace-nowrap overflow-hidden" style={{width, left, top }} >     
      <span>{value}</span>  
    </div>
  )
}


const PrintPreview = () => {
  const [data, setData] = useState(null);
  const [ready, setReady] = useState(false);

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

  const handlePrint = async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    window.print();
  };

  if (!ready) return null;

  if (!data) {
    return (
      <div className={`${bengali.className} mx-4 my-10 rounded-md border-2 border-gray-300 bg-white p-6 text-center shadow-md`}>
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
          <TextLine value={data?.nameBangla} width="447px" left="340px" top="156px" />
          <TextLine value={data?.nicNameBangla} width="422px" left="365px" top="180px" />
          <TextLine value={data?.nid} width="405px" left="380px" top="212px" />
          <TextLine value={data?.presentAddress} width="566px" left="220px" top="238px" />
          <TextLine value={data?.permanentAddress} width="580px" left="205px" top="262px" />
          <TextLine value={data?.mobile} width="160px" left="205px" top="287px" />
          <TextLine value={data?.email} width="295px" left="490px" top="287px" />
          <BoxValue value={data?.bankAccountNumber} left="260px" top="506px" width="389px" />
          <TextLine value={data?.bankAccountName} width="450px" left="325px" top="552px" />
          <TextLine value={data?.bankName} width="330px" left="170px" top="598px" />
          <TextLine value={data?.branchName} width="275px" left="500px" top="603px" />
          <BoxValue value={data?.routingNumber} left="261px" top="659px" width="245px" />
        </Sheet>
<Sheet src="/assets/Page_02.jpg"></Sheet>


      </div>
    </div>
  );
};

export default PrintPreview;
