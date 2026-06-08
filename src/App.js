import logo from './logo.svg';
import './App.css';
import Greeting from './components/Greeting.js';
import  React, { useState, useEffect ,useRef, useMemo} from 'react';
import { Profile } from './Gallery.js';
import Gallery2 from './Gallery2.js';
import InputTexts from './InputTexts.js';
import StartRating from './StarRating.js';
import Numbers from './Numbers.js';
import { NumbersWithLimitByHTML} from './Numbers.js';
import { NumbersWithLimitBycss} from './Numbers.js';
import ProductList from './components/ProductList.js';
import CartSummary from './components/CartSummary.js';
import styled from '@emotion/styled';
import { css } from '@emotion/react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { Home, Events, Products, Contact, Services, History, Location } from './pages';
import { About } from './about';
import { Components } from './Components';
import { Nest } from './Nest';
import Error404 from './404';
import wm from "./wm.jpg";
import mg from "./mg.jpg";
import { Counter } from './Counter.js';
import { Space, Button } from 'antd';
import { useTranslation } from "react-i18next";
import i18n from "./i18n"; 
import {QRCodeSVG} from 'qrcode.react';
import { Player, ControlBar, ReplayControl, ForwardControl, PlaybackRateMenuButton} from 'video-react';
import "video-react/dist/video-react.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  FaUser,
  FaEnvelope,
  FaExclamationCircle,
  FaPaperPlane
} from "react-icons/fa";



  function MyClock(props) {
    const [currentTime, setCurrentTime] = useState(
      new Date().toLocaleTimeString(),
    );

  useEffect(( )=>{
    const interval = setInterval(() =>{
      setCurrentTime(new Date().toLocaleTimeString());
    },1000);
    return () => clearInterval(interval);
  },[]);
  return(
    <div>
      <h1>Hello, world!</h1>
      <h2>It is {currentTime}.</h2>
    </div>
  );
  }

  const posts = [
    {id: 1, title: '微積分', content:'有寫過有筆記'},
    {id: 2, title: '英文課本', content:'有寫過有答案'},
    {id: 3, title: '現代詩階梯', content:'有寫過有筆記'},
    {id: 4, title: '會計學', content:'有寫過有筆記'},
    {id: 5, title: '中文閱讀與表達', content:'沒有寫過'}
  ];

  function Blog(props) {
    const content = props.posts.map((post) =>
    <div>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
    </div>
    );
    return (
      <div>
        {content}
      </div>
    );
  }


  function Welcome(props) {
    return <p>{props.name} {props.id}</p>;
  }

 function formatName(props){
  return props.firstName+ ' ' + props.lastName;
 }

 function Add1(props) {
  return (
    <>
    {props.op1} + {props.op2} = {parseInt(props.op1) - parseInt(props.op2)}
    <br/>
    </>
  );
 }
 
 function Sub1(props) {
  return (
    <>
    {props.op1} - {props.op2} = {parseInt(props.op1) + parseInt(props.op2)}
    <br/>
    </>
  );
 }
 

 function GetGreeting(props) {
    if(props) {
      return <h1>Hello, {formatName(props)}!</h1>;
    }
    return <h1>Hello,Stranger.</h1>;
 }

 function Hello(props) {
  return (
    <div>
      <h1>嗨,{props.name}</h1>
      <p>值從props來,固定不動,輸入的</p>
    </div>
  )
 }
 function Accept(props) {
  return (
    <div>
      <h1>你現在有,{props.number}</h1>
      <p>(接收的值一樣是從props傳來的,但這個props的值本身是一個state)</p>
    </div>
  )
 }
 function Compon(props){
  return (
    <h1>A Component. {props.item}</h1>
  );
 }

 const compons = Array.from({length:4});

 function Compon1(props){
  return (
    <ul>
      <li>
        <h3 align="left">Student's number: {props.item} Student's name: {props.item1} Student's grade: {props.item2}</h3>
      </li>
    </ul>
  );
 }

 function MyComponent() {
  console.log("creating function MyComponent");

  useEffect(() => {
    console.log("useEffect excuted");
  });

  return (
    <>
      {console.log("rendering")}
      <h1>Hello Effect</h1>
    </>
  );
}

function MyComponent1() {
  console.log("creating function Component");

  const [count1, setCount] = useState(0);
  const [count2, setCount2] = useState(0);

  useEffect(() => {
    console.log("useEffect1 excuted");
  }, [count1]);

  useEffect(() => {
    console.log("useEffect2 excuted");
  }, [count2]);

  const addCount = (() => {
    console.log("button1 be clicked");
    setCount(count1 + 1);
  });

  const addCount2 = (() => {
    console.log("button2 be clicked");
    setCount2(count2 + 1);
  });
  
  return (
    <>
      {console.log("rendering")}
      <h1>count1: {count1}</h1>
      <h1>count2: {count2}</h1>
      <button onClick={addCount}>AddCount1</button>
      <button onClick={addCount2}>AddCount2</button>
    </>
  );
}

function MyComponent3() {
  console.log("creating function Component");

  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  useEffect(() => {
    console.log("Component mounted");
    alert("歡迎進入系統");
  }, []);

  useEffect(() => {
    console.log("count changed : " + count);

    document.title = `目前計數 : ${count}`;
  }, [count]);

  useEffect(() => {
    console.log("name changed : " + name);
  }, [name]);

  useEffect(() => {
    return () => {
      console.log("Component unmounted");
    };
  }, []);

  const addCount = () => {
    setCount(count + 1);
  };

  return (
    <div>
      {console.log("rendering")}
      <h1>useEffect 延伸範例</h1>
      <h2>count: {count}</h2>
      <button onClick={addCount}>Count + 1</button>
      <hr />
      <h2>姓名輸入</h2>
      <input type="text" value={name} 
      onChange={(e) => setName(e.target.value)} placeholder="請輸入姓名" />
      <h3>目前姓名 : {name}</h3>
    </div>
  );
}

function MyComponent4() {
  console.log("creating function Component");

  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const [seconds, setSeconds] = useState(0);

  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    console.log("Component mounted");
    alert("歡迎進入系統");
  }, []);

  useEffect(() => {
    console.log("count changed : " + count);

    document.title = `目前計數 : ${count}`;
  }, [count]);

  useEffect(() => {
    console.log("name changed : " + name);
  }, [name]);

  useEffect(() => {
    let timer;
    if(isRunning) {
      console.log("Timer started");
       timer = setInterval(() => {
        setSeconds(prevSecond => prevSecond + 1);
      }, 1000);
    }

    return () => {
      console.log("Timer cleanup");
        clearInterval(timer);
      };
  }, [isRunning]);

    useEffect(() => {
    return () => {
      console.log("Component unmounted");
    };
  }, []);

  const addCount = () => {
    setCount(count + 1);
  };

  const startTimer = () => {
    setIsRunning(true);
  };

  const stopTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div>
      {console.log("rendering")}
      <h1>useEffect Timer 範例</h1>
      <hr />

      {/* Count*/}
      <h2>count: {count}</h2>
      <button onClick={addCount}>Count + 1</button>

      <hr />
      
      {/* Name */}
      <h2>姓名輸入</h2>
      <input type="text" value={name} 
      onChange={(e) => setName(e.target.value)} placeholder="請輸入姓名" />
      <h3>目前姓名 : {name}</h3>
      <hr />
      
      {/* Timer */}
      <h2>Timer 計時器</h2>
      <h1>{seconds} 秒</h1>
      <button onClick={startTimer}>開始</button>
      <button onClick={stopTimer}>停止</button>
      <button onClick={resetTimer}>重設</button>
    </div>
  );
}

function MyComponent5() {
  const [state, setState] = useState(0);
  const [state2, setState2] = useState(0);

  const memoizedValue = useMemo(() => {
    console.log("重新產生亂數");

    return (Math.random() * 100).toFixed(3);
  },[state]);

  return (
    <>
      {console.log("rendering")}
      <h1>useMemo 亂數範例</h1>
      <h2>亂數值: {memoizedValue}</h2>
      <h2>State: {state}</h2>
      <h2>State2: {state2}</h2>

      {/* 會重新產生亂數 */}
      <button onClick={() => setState(state + 1)}>改變 State (重新產生亂數)</button>
      <br></br>
      {/* 不會重新產生亂數 */}
      <button onClick={() => setState2(state2 + 1)}>改變 State2 (不會重新產生亂數)</button>      
    </>
  );
}

function MyComponent6() {

  const [wmQty, setwmQty] = useState(1);
  const [mgQty, setmgQty] = useState(1);
  const [note, setNote] = useState("");
  
  const wmPrice = 100;
  const mgPrice = 70;

  const totalPrice = useMemo(() => {
    console.log("重新計算購物車總金額");
    return (
      wmPrice * wmQty + mgPrice * mgQty).toFixed(2);
  }, [wmQty, mgQty]);

 

  return (
    <>
      {console.log("rendering")}
      <h1>useMemo 雙商品購物車範例</h1>
      <div style={{ display: "flex", justifyContent: "center", gap: "50px", marginTop: "20px" }}>
      <div style={{
        textAlign: "center",
        marginTop: "20px",
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "8px",
        width: "300px"
      }}>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        {/* 改成同資料夾 wm.jpg */}
        <img
          src={wm}
          alt="西瓜"
          width={120}
        />

        <h2>西瓜</h2>
        <p>單價: {wmPrice} 元</p>
        <p>數量: {wmQty}</p>
        <button onClick={() => setwmQty(wmQty + 1)}>增加數量</button>
        <button style={{ marginLeft: "10px" }} onClick={() => setwmQty(Math.max(0, wmQty - 1))}>減少數量</button>
      </div>
      </div>

      <div style={{
                  textAlign: "center",
                  marginTop: "20px",
                  border: "1px solid #ccc",
                  padding: "10px",
                  borderRadius: "8px",
                  width: "300px"
                }}>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        {/* 改成同資料夾 mg.jpg */}
        <img
          src={mg}
          alt="芒果"
          width={120}
        />

        <h2>芒果</h2>
        <p>單價: {mgPrice} 元</p>
        <p>數量: {mgQty}</p>
        <button onClick={() => setmgQty(mgQty + 1)}>增加數量</button>
        <button style={{ marginLeft: "10px" }} onClick={() => setmgQty(Math.max(0, mgQty - 1))}>減少數量</button>
      </div>
      </div>
      </div>
      
      <hr />
      <h3>
      購物車總金額: {totalPrice} 元
      </h3>
      <hr />

      <div style={{ marginTop: "20px" }}>
      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="輸入備註"
      />
      <p>備註：{note}</p>
      <p style={{ marginTop: "10px", textAlign: "center" }}>
      修改備註時會重新 render，但不會重新計算購物車總金額。
</p>
</div>
    </>
  );
}

  function Player1() {
  return (
    <Player
      fluid={false}
      width={600}
      height={400}
      muted={true}
      autoPlay={false}
      poster="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqG3ej7bFAZIs3S_PlvYnO7CKinP-kfNwbQQ&s"
      src="https://media.w3.org/2010/05/sintel/trailer_hd.mp4"
    >
      <ControlBar autoHide={false}>
        <PlaybackRateMenuButton rates={[5, 3, 2, 1, 0.5, 0.1]} />
        <ReplayControl seconds={5} order={2.1} />
        <ReplayControl seconds={10} order={2.2} />
        <ReplayControl seconds={30} order={2.3} />
        <ForwardControl seconds={5} order={3.1} />
        <ForwardControl seconds={10} order={3.2} />
        <ForwardControl seconds={30} order={3.3} />
      </ControlBar>
    </Player>
  );
}

function FormikForm() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
    },
    validate: (values) => {
      const errors = {};
      if (!values.name) {
        errors.name = "姓名不可以空白";
      }
      if (!values.email) {
        errors.email = "電子郵件不可以空白";
      }
      return errors;
    },
    onSubmit: (values) => {
      console.log(values);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <label htmlFor="name">Your Name</label>
      <input
        type="text"
        id="name"
        name="name"
        placeholder="請輸入姓名"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.name}
      />
      {formik.touched.name && formik.errors.name ? (
        <div style={{ color: "red" }}>{formik.errors.name}</div>
      ) : null}
      <br />

      <label htmlFor="email">Your E-Mail</label>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="請輸入電子郵件"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.email}
      />
      {formik.touched.email && formik.errors.email ? (
        <div style={{ color: "red" }}>{formik.errors.email}</div>
      ) : null}
      <br />

      <button type="submit">送出</button>
    </form>
     );
}

function FormikFormWithYup() {
  
  const validationSchema = Yup.object({
    name: Yup.string()
      .required("姓名不可空白")       
      .max(15, "姓名字數需在 15 字以內"), 
    email: Yup.string()
      .required("電子郵件不可空白")   
      .min(3, '電子郵件字數需在 3 字以上')
      .email("請輸入正確的電子郵件格式"), 
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      console.log(values);
      resetForm();
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <label htmlFor="name">姓名</label>
      <input
        type="text"
        id="name"
        name="name"
        placeholder="請輸入姓名"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.name}
      />
      {formik.touched.name && formik.errors.name ? (
        <div style={{ color: "red" }}>{formik.errors.name}</div>
      ) : null}
      <br />

      <label htmlFor="email">電子郵件</label>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="請輸入電子郵件"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.email}
      />
      {formik.touched.email && formik.errors.email ? (
        <div style={{ color: "red" }}>{formik.errors.email}</div>
      ) : null}
      <br />

      <button type="submit">送出</button>
    </form>
  );
}

function FormikFormWithValidate() {

  const emailRule = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i;

  const validate = (values) => {
    const errors = {};

   
    if (!values.name) {
      errors.name = "Name must not be empty.";
    } else if (values.name.length > 15) {
      errors.name = "Must be 15 characters or less.";
    }

   
    if (!values.email) {
      errors.email = "Email must not be empty.";
    } else if (!emailRule.test(values.email)) {
      errors.email = "Please enter a valid email.";
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
    },
    validate,
    onSubmit: (values, { resetForm }) => {
      console.log(values);
      resetForm();
    },
  });

  const showNameError = formik.touched.name && formik.errors.name;
  const showEmailError = formik.touched.email && formik.errors.email;

  return (
    <form onSubmit={formik.handleSubmit} className="form-container">
      <h2>Formik + React Icons 表單練習</h2>

      {/* Name 欄位 */}
      <div className="form-group">
        <label htmlFor="name">
          <FaUser className="label-icon" />
          Your Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="請輸入姓名"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.name}
          className={showNameError ? "invalid" : ""}
        />
        {showNameError ? (
          <div className="error-message">
            <FaExclamationCircle />
            {formik.errors.name}
          </div>
        ) : null}
      </div>

      {/* Email 欄位 */}
      <div className="form-group">
        <label htmlFor="email">
          <FaEnvelope className="label-icon" />
          Your E-Mail
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="請輸入電子郵件"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
          className={showEmailError ? "invalid" : ""}
        />
        {showEmailError ? (
          <div className="error-message">
            <FaExclamationCircle />
            {formik.errors.email}
          </div>
        ) : null}
      </div>

      {/* Submit 按鈕 */}
      <button type="submit">
        <FaPaperPlane />
        Submit
      </button>
    </form>
  );
}

function FormikFormWithYUP() {
  // Yup 驗證規則
  const validationSchema = Yup.object({
    name: Yup.string()
      .required("姓名不可空白")
      .max(15, "姓名字數需在 15 字以內"),
    email: Yup.string()
      .required("電子郵件不可空白")
      .email("請輸入正確的電子郵件格式"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      console.log(values);
      resetForm();
    },
  });

  const showNameError = formik.touched.name && formik.errors.name;
  const showEmailError = formik.touched.email && formik.errors.email;

  return (
    <form onSubmit={formik.handleSubmit} className="form-container">
      <h2>Formik + Yup 表單練習</h2>

      {/* Name 欄位 */}
      <div className="form-group">
        <label htmlFor="name">姓名</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="請輸入姓名"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.name}
          className={showNameError ? "invalid" : ""}
        />
        {showNameError ? (
          <div className="error-message">{formik.errors.name}</div>
        ) : null}
      </div>

      {/* Email 欄位 */}
      <div className="form-group">
        <label htmlFor="email">電子郵件</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="請輸入電子郵件"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
          className={showEmailError ? "invalid" : ""}
        />
        {showEmailError ? (
          <div className="error-message">{formik.errors.email}</div>
        ) : null}
      </div>

      <button type="submit">送出</button>
    </form>
  );
}
    
  const Container = styled.div`
  height: 100vh;
  background: linear-gradient(135deg, #ffd6e8, #d6f0ff);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Card = styled.div`
  min-width: 360px;
  background-color: #ffffff;
  border-radius: 25px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  text-align: center;
  border: 3px solid #ffe7f1;
  padding: 30px 25px;
  width: 300px;
`;

const Title = styled.h1`
  font-size: 25px;
  margin-bottom: 10px;
  color: #ff6fa5;
`;

const Subtitle = styled.p`
  font-size: 16px;
  margin-bottom: 20px;
  color: #666;
`;

const Content = styled.div`
  background-color: #fff5fa;
  padding: 15px;
  border-radius: 15px;
  margin-bottom: 20px;
  color: #555;
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px;
`;

const ButtonDefault = css`
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 16px;
  transition:  0.3s ;
  

  &:hover {
  transform: scale(1.05)
  opacity: 0.9;
}
`;

const PreButton = styled.button`
  ${ButtonDefault}
  background-color: #ff8fab;
`;

const NextButton = styled.button`
  ${ButtonDefault}
  background-color: #7cc6fe;
`;


export default function App() {

  const [myMoney,setMyMoney] = useState(1000);
  const [deposit,setDeposit] = useState("");
  const [withdraw,setWithdraw] = useState("");

  const handleDeposit = () => {
    const amount = Number(deposit);

    if(amount <= 0 || deposit === "") {
      alert("請輸入有效的存款金額");
      return;
    }

    setMyMoney(myMoney + amount);
    setDeposit("");
  };

  const handleWithdraw = () => {
    const amount = Number(withdraw);

    if(amount <= 0 || withdraw === "") {
      alert("請輸入有效的提款金額");
      return;
    }

    if(amount > myMoney) {
      alert("餘額不足");
      return;
    }

    setMyMoney(myMoney - amount);
    setWithdraw("");
  };



  var list1 = ['A001','A002','A003','A004','A005'];
  var list2 = ['Andy','Bob','Cathy','David','Eva'];
  var list3 = ['A+','A','B+','B','C'];

  const [cartItems, setCartItems] = useState([]);

  const students = [
    { name: "王小明", id: "110123456" },
    { name: "李小華", id: "110123457" },
    { name: "陳小美", id: "110123458" }
  ];

  const [index, setIndex] = useState(0);

  const prevStudent = () => {
    setIndex((prev) => (prev === 0 ? students.length - 1 : prev - 1));
  };

  const nextStudent = () => {
    setIndex((prev) => (prev === students.length - 1 ? 0 : prev + 1));
  };

  const txtTitle = useRef();
  const hexColor = useRef();

  const submit = e => {
    e.preventDefault();
    const title = txtTitle.current.value;
    const color = hexColor.current.value;
    console.log("submit");
    console.log("title: " + title + ", Color: " + color);
    txtTitle.current.value = "";
    hexColor.current.value = "#000000";
  }

  const [title, setTitle] = useState("");
  const [pw, setPW] = useState("");
  const [color, setColor] = useState("#000000");
  const submit1 = e => {
    e.preventDefault();
    console.log("submit1");
    console.log("title: " + title + ", password: " + pw + ", color: " + color);
    setTitle("");
    setPW("");
    setColor("");
  }

  const { t } = useTranslation();

  return (
    

    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          智慧商務系 C113156225 劉佩真
        </p><div>
      <Greeting />
    </div>

      <div>
        <Welcome name="Sopia" id='To'/>
        <Welcome name="Cahal" />
      </div>

      <div className="App">
        <Blog posts={posts}/>
      </div>
      
      <div>
        <Welcome name="Sophie"/>
        <GetGreeting firstName="Sophie" lastName="Liao"/>
        <Add1 op1="5" op2="6"/>
        <Sub1 op1="10" op2="6"/>
      </div>

      <div className="App">
        <h1>Example</h1>
          <MyClock/>
      </div>

      <div className="App">
      <Profile/>
      <Profile/>
      <Profile/>
     </div>

     <div className="App">
      <Gallery2 />
     </div>

     
     
      <div classname="App">
        <Hello name='andy' />
          <Accept number={myMoney} />
          <p onClick={e => { var currentMoney = myMoney + 100; setMyMoney(currentMoney); }}>更多錢</p>
          <p onClick={e => { var currentMoney = myMoney - 100; setMyMoney(currentMoney); }}>更少錢</p>
      </div>

      <hr />

      <div>
        <h3>存款</h3>
        <input
          type="number"
          placeholder='請輸入存款金額'
          value={deposit}
          onChange={(e) => setDeposit(e.target.value)}
        />
        <button onClick={handleDeposit}>存款</button>
      </div>

      <br />

      <div>
        <h3>提款</h3>
        <input
          type="number"
          placeholder='請輸入提款金額'
          value={withdraw}
          onChange={(e) => setWithdraw(e.target.value)}
        />
        <button onClick={handleWithdraw}>提款</button>
      </div>

      <div className="App">
        <main>
          <Compon/>
          <Compon/>
          <Compon/>
          <Compon/>
        </main>
      </div> 
      
      <div className="App">
        <main>
          {compons.map(() => (<Compon item="item"/>))}
        </main>
      </div> 
     

     <div className="App">
        <main>
          <Compon item="A"/>
          <Compon item="B"/>
          <Compon item="C"/>
          <Compon item="D"/>
        </main>
      </div> 

     <div className="App">
        <main>
          {compons.map((_, index) => (
            <Compon1 item={list1[index]} item1={list2[index]} item2={list3[index]} key={index}/>
            )
           )
          }
        </main>
      

        <hr />

        <ol>
          {compons.map((_, index) => (
            <li key={index}>
              <h3 align="left">Student's number: {list1[index]} Student's name: {list2[index]} Student's grade: {list3[index]}</h3>
            </li>
          ))}
        </ol>
    </div> 

    <div className="App-body">
        <h1>InputTexts</h1>
        <InputTexts />
    </div>

    <h1>StarRating</h1>
    <div style={{flexDirection: 'row'}}>
        <StartRating />
    </div>

    <h1>Numbers</h1>
    <Numbers/>

    <h1>Numbers With Limit By HTML</h1>
    <NumbersWithLimitByHTML/>

    <h1>Numbers With Limit By CSS</h1>
    <NumbersWithLimitBycss/>

    <div style={{ padding: '20px'}}>
      <h1>🛒 React 購物車</h1>
      <ProductList onConfirm={setCartItems} />
      {cartItems.length > 0 && <CartSummary items={cartItems} />}
    </div>
      
    <div className="container">
      <div className="card">

        <h1 className='title'>🌼React 卡片練習🌼</h1>

        <p className='subtitle'>這是一個簡單的 UI 卡片展示</p>

        <div className='content'>
          <p>👩‍🎓 學生姓名:Sophie</p>
          <p>🆔 學號:110123456</p>
        </div>

        <div className='button-group'>
          <button className='btn pink'>按我</button>
          <button className='btn blue'>再按我</button>
        </div>
      </div>
    </div>

    <div className='container'>
      <div className='card'>

        <h1 className='title'>🌼React 卡片練習🌼</h1>

        <p className='subtitle'>點擊按鈕切換學生資料</p>

        <div className='content'>
          <p>👩‍🎓 學生姓名 : {students[index].name}</p>
          <p>🆔 學號 : {students[index].id}</p>
        </div>

        <div className='button-group'>
          <button className='btn pink' onClick={prevStudent}>⇦ 上一筆</button>
          <button className='btn blue' onClick={nextStudent}>下一筆 ⇨</button>
        </div>
      </div>
    </div>

    <Container>
      <Card>

        <Title>🌼React 卡片練習🌼</Title>

        <Subtitle>點擊按鈕切換學生資料</Subtitle>

        <Content>
          <p>👩‍🎓 學生姓名 : {students[index].name}</p>
          <p>🆔 學號 : {students[index].id}</p>
        </Content>

        <ButtonGroup>
          <PreButton bg="#ff8fab" onClick={prevStudent}>⇦ 上一筆</PreButton>
          <NextButton bg="#7cc6fe" onClick={nextStudent}>下一筆 ⇨</NextButton>
        </ButtonGroup>
      </Card>
    </Container>

    <Container>
      <Card>

        <Title>🌼React 卡片練習🌼</Title>

        <Subtitle>點擊按鈕切換學生資料</Subtitle>

        <Content>
          <p>👩‍🎓 學生姓名 : {students[index].name}</p>
          <p>🆔 學號 : {students[index].id}</p>
        </Content>

        <ButtonGroup>
          <PreButton bg="#ff8fab" onClick={prevStudent}>⇦ 上一筆</PreButton>
          <NextButton bg="#7cc6fe" onClick={nextStudent}>下一筆 ⇨</NextButton>
        </ButtonGroup>
      </Card>
    </Container>

    <div>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}>
          <Route path="service" element={<Services />}></Route>
          <Route path="history" element={<History />}></Route>
          <Route path="location" element={<Location />}></Route>
        </Route>
        <Route path="/events" element={<Events />}></Route>
        <Route path="/Products" element={<Products />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/components" element={<Components />}>
          <Route path="nest" element={<Nest/>}></Route>
        </Route>
        <Route path="*" element={<Error404 />}></Route>
        <Route path="service" element={<Navigate replace to="/about/service" />}></Route>
        <Route path='nest' element={<Navigate replace to="/components/nest" />}></Route>
      </Routes>
    </div>

    <div className="App">
      <form onSubmit={submit}>
        <input ref={txtTitle} type="text" required /><br/>
        <input ref={hexColor} type="color"  required /><br/>
        <input type="submit" title="送出" />
      </form>
    </div>

    <div className="App">
      <form onSubmit={submit1}>

        請輸入帳號：<input value={title} 
        onChange={event => setTitle(event.target.value)} 
        type="text" placeholder="帳號" required /><br/>

        請輸入密碼：<input value={pw} 
        onChange={event => setPW(event.target.value)} 
        type="password" name="password" placeholder="密碼" /><br/>

        <input value={color} 
        onChange={event => setColor(event.target.value)} 
        type="color" required /><br/>
        <input type="submit" title="送出" /><br/>

      </form>
    </div>

    <div className="App">
      <MyComponent />
    </div>

    <div className="App">
      <MyComponent1 />
    </div>

    <div className="App">
        <MyComponent3 />  
    </div>

    <div className="App">
        <MyComponent4 />  
    </div>

    <div className="App">
        <MyComponent5 />  
    </div>

    <div className="App">
        <MyComponent6 />
    </div>

    <div className="App">
        <Counter />
    </div>

    <div>
      <Space size="middle">
        <Button type="primary">Primary Button</Button>
        <Button>Default</Button>
        <Button type="dashed">Dashed Button</Button>
        <Button type="link">Link Button</Button>
      </Space>
    </div>

    <div className="App">
    <div>
      <h1>{t("hello")}</h1>
      <h2>{t("link")}</h2>
    </div>
    <div>
    <button onClick={() => i18n.changeLanguage('en')} type="button">
      英文
    </button>
    <button onClick={() => i18n.changeLanguage('zh')} type="button">
      中文
    </button>
    <button onClick={() => i18n.changeLanguage('es')} type="button">
      西班牙文
    </button>
    </div>
    </div>
    
    <div className="App">
      <h2>SVG QRcode</h2>
      <QRCodeSVG value="https://reactjs.org/" />
    </div>
    <h2>IITMLab SVG QRcode</h2>
    <QRCodeSVG
      value={"https://iiatmlab.tw"}
      size={128}
      bgColor={"#ffffff"}
      fgColor={"#828f1e"}
      level={"Q"}
      includeMargin={false}
      imageSettings={{
      src: "data:image/jpeg;base64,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",
        x: 73,
        y: 74,
        height: 30,
        width: 30,
        excavate: true,
      }}
    />

    <div className="App">
        <Player1 />
    </div>
    
     <div className="App">
      {/* <SimpleForm></SimpleForm> */}
      <br></br>
      <FormikForm></FormikForm>
      {/* <FormikFormWithValidate></FormikFormWithValidate> */}
      {/* <FormikFormWithYUP></FormikFormWithYUP> */}
    </div>

    <div className="App">
      <br></br>
      <FormikFormWithYup></FormikFormWithYup>
    </div>  

    <div className="App">
      <FormikFormWithValidate></FormikFormWithValidate>
    </div>

    <div className="App">
      <FormikFormWithYUP></FormikFormWithYUP>
    </div>


      <a
        className="App-link"
        href="https://reactjs.org"
        target="_blank"
        rel="noopener noreferrer"
      >
        Learn React
      </a>

      </header>
    </div>
    );
  }

