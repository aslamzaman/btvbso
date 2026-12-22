"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Noto_Serif_Bengali } from "next/font/google";

const bengali = Noto_Serif_Bengali({
    subsets: ["bengali", "latin"],
    weight: ["400", "600", "700"],
    display: "swap",
});

const fields = [
    { key: "nameEnglish", label: "Name (English)", bn: "নাম (ইংরেজি)" },
    { key: "nameBangla", label: "Name (Bangla)", bn: "নাম (বাংলা)", bangla: true },
    { key: "nicNameEnglish", label: "Nickname (English)", bn: "ডাকনাম (ইংরেজি)" },
    { key: "nicNameBangla", label: "Nickname (Bangla)", bn: "ডাকনাম (বাংলা)", bangla: true },
    { key: "fathersName", label: "Father's Name", bn: "পিতার নাম" },
    { key: "mothersName", label: "Mother's Name", bn: "মাতার নাম" },
    { key: "presentAddress", label: "Present Address", bn: "বর্তমান ঠিকানা" },
    { key: "permanentAddress", label: "Permanent Address", bn: "স্থায়ী ঠিকানা" },
    { key: "nid", label: "NID", bn: "জাতীয় পরিচয়পত্র" },
    { key: "mobile", label: "Mobile", bn: "মোবাইল" },
    { key: "email", label: "Email", bn: "ইমেইল" },
    { key: "bankAccountName", label: "Bank Account Name", bn: "ব্যাংক হিসাবের নাম" },
    { key: "bankAccountNumber", label: "Bank Account Number", bn: "ব্যাংক হিসাব নম্বর" },
    { key: "bankName", label: "Bank Name", bn: "ব্যাংকের নাম" },
    { key: "branchName", label: "Branch Name", bn: "শাখার নাম" },
    { key: "routingNumber", label: "Routing Number", bn: "রাউটিং নম্বর" },
    { key: "remarks", label: "Remarks", bn: "মন্তব্য" },
];

const formatDate = (value) => {
    if (!value) return "-";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString("en-GB");
};

const Row = ({ label, bn, value, bangla }) => (
    <div className="flex flex-col gap-0.5 border-b border-slate-100 py-2 sm:flex-row sm:items-start sm:gap-4">
        <div className="w-full shrink-0 sm:w-56">
            <p className="text-sm font-semibold text-slate-900">{label}</p>
            <p className={`${bengali.className} text-xs text-slate-500`}>{bn}</p>
        </div>
        <p className={`${bangla ? bengali.className : ""} w-full break-words text-sm text-slate-700`}>
            {value ? value : "-"}
        </p>
    </div>
);

const Profile = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        try {
            const value = sessionStorage.getItem("memberData");
            setData(value ? JSON.parse(value) : null);
        } catch (error) {
            console.error("Error reading member data:", error);
            setData(null);
        }
    }, []);

    if (data === null) {
        return (
            <div className={`${bengali.className} mx-4 rounded-md border-2 border-gray-300 bg-white p-6 text-center shadow-md`}>
                <h2 className="text-2xl font-bold text-blue-600">কোনো তথ্য পাওয়া যায়নি</h2>
                <p className="mt-2 text-sm text-slate-600">No profile data found. Please sign in first.</p>
                <Link href="/" className="inline-block bg-blue-600 hover:bg-blue-800 text-white text-center mt-4 mx-0.5 px-4 py-2 font-semibold rounded-md">
                    Sign In
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-4 rounded-md border-2 border-gray-300 bg-white shadow-md">
            <div className="flex flex-wrap justify-between items-center gap-2 border-b border-gray-300 p-4">
                <div>
                    <h2 className={`${bengali.className} text-3xl font-bold text-blue-600`}>প্রোফাইল</h2>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Profile</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 print:hidden">
                    <Link href="/" className="bg-gray-100 hover:bg-gray-300 text-black text-center px-4 py-2 font-semibold rounded-md">
                        Close
                    </Link>
                    <Link href="/profile/print" className="bg-blue-600 hover:bg-blue-800 text-white text-center px-4 py-2 font-semibold rounded-md cursor-pointer">
                        Print
                    </Link>
                </div>
            </div>

            <div className="p-4 bg-white">
                <div className="mb-4 border-b border-slate-200 pb-2">
                    <h3 className="text-lg font-bold text-slate-900">
                        {data.nameEnglish || "-"}
                    </h3>
                    <p className={`${bengali.className} text-base text-slate-700`}>{data.nameBangla || "-"}</p>
                </div>

                {fields.map((field) => (
                    <Row
                        key={field.key}
                        label={field.label}
                        bn={field.bn}
                        bangla={field.bangla}
                        value={data[field.key]}
                    />
                ))}
                <Row label="Created At" bn="তৈরির তারিখ" value={formatDate(data.createdAt)} />
            </div>
        </div>
    );
};

export default Profile;
