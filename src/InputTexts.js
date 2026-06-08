import React, {useState} from "react";

export default function InputTexts() {

    const [stuClass,setClass] = useState("高智商xx");
    const [stuNum,setNum] = useState("A000001");
    const [stuName,setName] = useState("Sophie");
    const [memberID,setID] = useState("Sophie");
    const [memberPW,setPW] = useState("sophie@nkust");

    const maskPassword = (password) => {
        if (password.length === 0) return "";
        return "*".repeat(password.length);
    };

    return (
    <>
        <input type="text" placeholder="請輸入班級" value={stuClass} onChange={(e) => setClass(e.target.value)} />
        <p>班級:{stuClass}</p>
        <input type="text" placeholder="請輸入學號" value={stuNum} onChange={(e) => setNum(e.target.value)} />
        <p>學號:{stuNum}</p>
        <input type="text" placeholder="請輸入姓名" value={stuName} onChange={(e) => setName(e.target.value)} />
        <p>姓名:{stuName}</p>
        <input type="text" placeholder="請輸入帳號" value={memberID} onChange={(e) => setID(e.target.value)} />
        <p>帳號:{memberID}</p>
        <input type="password" placeholder="請輸入密碼" value={memberPW} onChange={(e) => setPW(e.target.value)} />
        <p>密碼:{maskPassword(memberPW)}</p>
    </>
  );
}