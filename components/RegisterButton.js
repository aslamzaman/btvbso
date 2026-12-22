"use client";
import React, { useState } from "react";
import { Noto_Serif_Bengali } from "next/font/google";
import { useRouter } from "next/navigation";

const bengali = Noto_Serif_Bengali({
    subsets: ["bengali", "latin"],
    weight: ["400", "600", "700"],
    display: "swap",
});


const BtnEn = ({ Title, Click, Class }) => {
    return (
        <button onClick={Click} className={`${bengali.className} text-center mt-3 mx-0.5 px-3 py-2 font-semibold rounded-md focus:ring-1 ring-blue-200 ring-offset-2 duration-300 ${Class} cursor-pointer`}>{Title}</button>

    )
}


const BtnSubmit = ({ Title, Class }) => {
    return (
        <button type="submit" className={`text-center mt-3 mx-0.5 px-3 py-2 font-semibold rounded-md focus:ring-1 ring-blue-200 ring-offset-2 duration-300 ${Class} cursor-pointer`}>{Title}</button>
    )
}



const RegisterButton = () => {

    //----------------------------
    const router = useRouter();

    const saveHandler = (e) => {
        e.preventDefault();
        const value = sessionStorage.getItem("memberData");
        const data = value ? JSON.parse(value) : [];
        console.log("Data from local storage:", data);
        if (data.length === 0) {
            console.log("No data found in local storage.");
            router.push("/register");
        } else {
            router.push("/profile");
        }
    }
        return (
            <>
                <div className="p-4">
                    gdfgdrgdfg
                    <form onSubmit={saveHandler}>
                        <div className="grid grid-cols-2 gap-4">
                            <BtnSubmit Title="Register" Class="bg-blue-600 hover:bg-blue-800 text-white" />
                            <BtnEn Title="শর্টলিস্ট দেখুন" Click={() => router.push("/shortlist")} Class="bg-cyan-200 hover:bg-cyan-400 text-black" />
                        </div>
                    </form>
                </div>
            </>
        );
    };

export default RegisterButton;


