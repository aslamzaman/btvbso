"use client";
import { Noto_Serif_Bengali } from "next/font/google";
import Link from "next/link";

const bengali = Noto_Serif_Bengali({
    subsets: ["bengali", "latin"],
    weight: ["400", "600", "700"],
    display: "swap",
});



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



import React, { useState } from "react";
// import { addDataToFirebase } from "@/lib/firebaseFunction";
// import { memberSchema } from "@/lib/Schema";


const Add = ({ message }) => {
    const [nameEnglish, setNameEnglish] = useState("");
    const [nameBangla, setNameBangla] = useState("");
    const [nicNameEnglish, setNicNameEnglish] = useState("");
    const [nicNameBangla, setNicNameBangla] = useState("");
    const [fathersName, setFathersName] = useState("");
    const [mothersName, setMothersName] = useState("");
    const [presentAddress, setPresentAddress] = useState("");
    const [permanentAddress, setPermanentAddress] = useState("");
    const [nid, setNid] = useState("");
    const [mobile, setMobile] = useState("");
    const [email, setEmail] = useState("");
    const [bankAccountName, setBankAccountName] = useState("");
    const [bankAccountNumber, setBankAccountNumber] = useState("");
    const [bankName, setBankName] = useState("");
    const [branchName, setBranchName] = useState("");
    const [routingNumber, setRoutingNumber] = useState("");
    const [remarks, setRemarks] = useState("");

    const [show, setShow] = useState(false);
    const [busy, setBusy] = useState(false);







    //----------------------------



    const showAddForm = () => {
        setShow(true);
        resetVariables();
    };

    const closeAddForm = () => {
        setShow(false);
    };

    const resetVariables = () => {
        setNameEnglish("");
        setNameBangla("");
        setNicNameEnglish("");
        setNicNameBangla("");
        setFathersName("");
        setMothersName("");
        setPresentAddress("");
        setPermanentAddress("");
        setNid("");
        setMobile("");
        setEmail("");
        setBankAccountName("");
        setBankAccountNumber("");
        setBankName("");
        setBranchName("");
        setRoutingNumber("");
        setRemarks("");
    };

  const saveHandler = (e) => {e.preventDefault();}

    const saveHandler1 = async (e) => {
        e.preventDefault();
        try {
            setBusy(true);
            // 17 fields in schema order (add custom validation here if needed)
            const arrayObject = [
                nameEnglish,
                nameBangla,
                nicNameEnglish,
                nicNameBangla,
                fathersName,
                mothersName,
                presentAddress,
                permanentAddress,
                nid,
                mobile,
                email,
                bankAccountName,
                bankAccountNumber,
                bankName,
                branchName,
                routingNumber,
                remarks
            ];
            const data = memberSchema(arrayObject);
            const msg = await addDataToFirebase("member", data);
            message(msg);
        } catch (error) {
            console.error("Error saving member data:", error);
            message("Error saving member data.");
        } finally {
            setBusy(false);
            setShow(false);
        }
    };

    return (
        <>
            <div className="fixed left-0 top-[60px] right-0 bottom-0 p-4 bg-gray-500/50 z-10 overflow-auto">
                <div className="w-full lg:w-3/4 mx-auto my-8 bg-white border-2 border-gray-300 rounded-md shadow-md duration-500">
                    <div className="p-4 flex justify-between items-center border-b border-gray-300 rounded-t-md">
                        <h1 className="text-xl font-bold text-blue-600">Add New Data</h1>
                        <Link href="/" className="w-8 h-8 p-0.5 bg-gray-50 hover:bg-gray-300 rounded-md transition duration-500 cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-full h-full stroke-black">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </Link>
                    </div>

                    <div className="p-4 border-0 text-black">
                        <div className="w-full overflow-auto">
                            <div className="p-4">
                                <form onSubmit={saveHandler}>
                                    {/* Adjust Chr props to change maximum allowed character lengths */}
                                    <div className="grid grid-cols-1 gap-4">
                                        <TextEn Title="Name (English)" Id="nameEnglish" Change={(e) => setNameEnglish(e.target.value)} Value={nameEnglish} Chr={50} />
                                        <TextEn Title="Name (Bangla)" Id="nameBangla" Change={(e) => setNameBangla(e.target.value)} Value={nameBangla} Chr={50} />
                                        <TextEn Title="Nickname (English)" Id="nicNameEnglish" Change={(e) => setNicNameEnglish(e.target.value)} Value={nicNameEnglish} Chr={50} />
                                        <TextEn Title="Nickname (Bangla)" Id="nicNameBangla" Change={(e) => setNicNameBangla(e.target.value)} Value={nicNameBangla} Chr={50} />
                                        <TextEn Title="Father's Name" Id="fathersName" Change={(e) => setFathersName(e.target.value)} Value={fathersName} Chr={50} />
                                        <TextEn Title="Mother's Name" Id="mothersName" Change={(e) => setMothersName(e.target.value)} Value={mothersName} Chr={50} />
                                        <TextEn Title="Present Address" Id="presentAddress" Change={(e) => setPresentAddress(e.target.value)} Value={presentAddress} Chr={150} />
                                        <TextEn Title="Permanent Address" Id="permanentAddress" Change={(e) => setPermanentAddress(e.target.value)} Value={permanentAddress} Chr={150} />
                                        <TextEn Title="NID" Id="nid" Change={(e) => setNid(e.target.value)} Value={nid} Chr={20} />
                                        <TextEn Title="Mobile" Id="mobile" Change={(e) => setMobile(e.target.value)} Value={mobile} Chr={20} />
                                        <TextEn Title="Email" Id="email" Change={(e) => setEmail(e.target.value)} Value={email} Chr={100} />
                                        <TextEn Title="Bank Account Name" Id="bankAccountName" Change={(e) => setBankAccountName(e.target.value)} Value={bankAccountName} Chr={100} />
                                        <TextEn Title="Bank Account Number" Id="bankAccountNumber" Change={(e) => setBankAccountNumber(e.target.value)} Value={bankAccountNumber} Chr={30} />
                                        <TextEn Title="Bank Name" Id="bankName" Change={(e) => setBankName(e.target.value)} Value={bankName} Chr={100} />
                                        <TextEn Title="Branch Name" Id="branchName" Change={(e) => setBranchName(e.target.value)} Value={branchName} Chr={100} />
                                        <TextEn Title="Routing Number" Id="routingNumber" Change={(e) => setRoutingNumber(e.target.value)} Value={routingNumber} Chr={20} />
                                        <TextEn Title="Remarks" Id="remarks" Change={(e) => setRemarks(e.target.value)} Value={remarks} Chr={200} />
                                    </div>
                                    <div className="w-full mt-4 flex justify-start pointer-events-auto">
                                        <Link href="/" className="bg-pink-600 hover:bg-pink-800 text-white text-center mt-3 mx-0.5 px-4 py-2 font-semibold rounded-md focus:ring-1 ring-blue-200 ring-offset-2 duration-300 cursor-pointer" >
                                            Close</Link>
                                        <BtnSubmit Title="Save" Class="bg-blue-600 hover:bg-blue-800 text-white" />
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <button onClick={showAddForm} className="px-1 py-1 bg-blue-500 hover:bg-blue-700 rounded-md transition duration-500 cursor-pointer" title="Add New">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor" className="w-7 h-7 stroke-white hover:stroke-gray-100">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
            </button>
        </>
    );
};

export default Add;


