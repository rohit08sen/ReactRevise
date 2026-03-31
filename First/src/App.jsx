import { useRef, useState } from "react";
import FirstComponent from "./components/FirstComponent";


function App() {
  
  let x = "Rohit";
  let array = ["u1", "u2", "u3", "u2"];
  // let data = "boy";
  // let cnt = 0;
  const [cnt,setCnt]=useState(0)
  // const btnClick = () => {
  //   console.log("Clicked")
  //   setCnt(cnt+1)
  // }

  const [data,setData]=useState([])
  const inputRef = useRef(null);
  return (
    <>
      {
        /* <div>
        {x}
        {array.map((user) => {
          return <h2>{user}</h2>;
        })}
      </div>

      //conditional rendering*/
        // <div>{data === "boy" ? <h1>Boy</h1> : <h1>Girl</h1>}</div>
        /* eventhandling

      <div>
        <button onClick={btnClick}>Click Me  </button>
      </div>
      <FirstComponent data={cnt}  fn={setCnt} /> */
      }

      <div>
        <input ref={inputRef} type="text" />
        <button
          onClick={() => {
           setData([...data,inputRef.current.value])
          }}
        >
          Submit
        </button>
        {data.map((item, index) => {
          return <h2 key={index}>{item}</h2>
        })}

        {/* useRef(null) creates a reference to a DOM element.

          inputRef.current points to the actual <input> HTML element.

          And .value is how you access the text inside an <input>. 
        */}
        {/* 
          🧠 What is useRef?
              useRef is a React Hook that gives you a mutable reference object — basically a little container (.current) that:

              ✅ Doesn’t cause a re-render when changed

              ✅ Keeps its value across re-renders
        */}
      </div>
    </>
  );
}

export default App
