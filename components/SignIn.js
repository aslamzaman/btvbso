"use client";
import React, { useState } from "react";
import Link from "next/link";
import {getDataFromFirebase } from "@/libs/firebaseFunction";
import { signInSchema } from "@/libs/Schema";
import { useRouter } from "next/navigation";



const TextEn = ({ Title, Id, Change, Value, Chr }) => {
    return (
        <div className="w-full flex flex-col items-start">
            <label className='text-xs font-semibold mb-1 opacity-50' htmlFor={Id}>{Title}</label>
            <input onChange={Change} value={Value} type="text" id={Id} name={Id} required className="w-full px-2 py-1.5 text-gray-600 ring-1 focus:ring-4 ring-blue-300 outline-none rounded duration-300" maxLength={Chr} />
        </div>
    )
}

const TextBn = ({ Title, Id, Change, Value, Chr }) => {
    return (
        <div className={`${bengali.className} w-full flex flex-col items-start`}>
            <label className='text-xs font-semibold mb-1 opacity-50' htmlFor={Id}>{Title}</label>
            <input onChange={Change} value={Value} type="text" id={Id} name={Id} required className="w-full px-2 py-1.5 text-gray-600 ring-1 focus:ring-4 ring-blue-300 outline-none rounded duration-300" maxLength={Chr} />
        </div>
    )
}

const BtnSubmit = ({ Title, Class }) => {
    return (
        <button type="submit" className={`text-center mt-3 mx-0.5 px-3 py-2 font-semibold rounded-md focus:ring-1 ring-blue-200 ring-offset-2 duration-300 ${Class}`}>{Title}</button>
    )
}



const SignIn = () => {
    const [mobile, setMobile] = useState("");
    const [nid, setNid] = useState("");
    const [msg, setMsg] = useState("NID ও মোবাইল দিয়ে সাইন ইন করুন");

    //----------------------------
    const router = useRouter();


    const saveHandler = async (e) => {
        e.preventDefault();
        try {
            const arrayObject = [
                nid,
                mobile
            ];

            const data = await getDataFromFirebase("registration");
            const findData = data.find(item => item.nid === nid && item.mobile === mobile);
            console.log("Data saved successfully:", findData);
            if (findData) {
                setMsg("সাইন ইন সফল হয়েছে।");
                router.push("/");
                // router.push(`/profile/${findData.id}`);
            } else {
                setMsg("সাইন ইন ব্যর্থ হয়েছে। অনুগ্রহ করে তথ্য যাচাই করুন।");
            }
        } catch (error) {
            console.error("Error saving member data:", error);
            router.push("/");
        } finally {
            router.push("/");
        }
    };

    return (
        <>
            <p className="text-sm mt-2 text-blue-700">{msg}</p>
            <form onSubmit={saveHandler} className="py-4">
                {/* Adjust Chr props to change maximum allowed character lengths */}
                <div className="grid grid-cols-2 gap-4">
                    <TextEn Title="Mobile Number" Id="mobile" Change={(e) => setMobile(e.target.value)} Value={mobile} Chr={50} />
                    <TextEn Title="NID (National ID)" Id="nid" Change={(e) => setNid(e.target.value)} Value={nid} Chr={50} />
                </div>
                <div className="w-full mt-4 flex justify-start pointer-events-auto">
                    <BtnSubmit Title="Sign In" Class="bg-blue-600 hover:bg-blue-800 text-white" />
                </div>
            </form>
        </>
    );
};

export default SignIn;


