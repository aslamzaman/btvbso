// str.toString() ; Number(str) || 0 ; true/fale


export const memberSchema = (data = []) => {
    if (!Array.isArray(data) || data.length < 17) {
        throw new Error("Data array of at least 17 elements");
    }
    const [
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
    ] = data;

    return {
        nameEnglish: nameEnglish.toString(),
        nameBangla: nameBangla.toString(),
        nicNameEnglish: nicNameEnglish.toString(),
        nicNameBangla: nicNameBangla.toString(),
        fathersName: fathersName.toString(),
        mothersName: mothersName.toString(),
        presentAddress: presentAddress.toString(),
        permanentAddress: permanentAddress.toString(),
        nid: nid.toString(),
        mobile: mobile.toString(),
        email: email.toString(),
        bankAccountName: bankAccountName.toString(),
        bankAccountNumber: bankAccountNumber.toString(),
        bankName: bankName.toString(),
        branchName: branchName.toString(),
        routingNumber: routingNumber.toString(),
        remarks: remarks.toString(),
        createdAt: new Date().toISOString()
    };
};


export const signInSchema = (data = []) => {
    if (!Array.isArray(data) || data.length < 2) {
        throw new Error("Data array of at least 2 elements");
    }
    const [       
        nid,
        mobile
    ] = data;

    return {       
        nid: nid.toString(),
        mobile: mobile.toString()
    };
};