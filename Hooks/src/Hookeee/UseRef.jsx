import React, { useEffect, useRef, useState } from 'react'

function UseRef() {
  const [value, setValue] = useState(0);
  // const [count, setCount] = useState(0);
  const count = useRef(0);
  useEffect(() => {
    count.current+=1
    // setCount(count=>count+1)
   
  })
//dom access
  // const inputElem = useRef();
  // const [text,setText]=useState('')
  // const btnClicked = () => {
  //   setText(inputElem.current.value)
  // }
  const inputEle = useRef();
  const [text, setText] = useState([]);
  const btnClicked = () => {
    setText((prev) => [...prev,inputEle.current.value]);
  }
  return (
    <>
      <button onClick={() => {
        setValue(prev=>prev-1)
      }}>-1</button>
      <h1>{value}</h1>
      <button onClick={() => {
        setValue(prev=>prev+1)
      }}>+1</button>
      <h1>Render Count: {count.current}</h1>


      {/* Access dom element */}
      <div>
        {/* <input type="text" ref={inputElem} />
        <button onClick={btnClicked}>Click Here</button>
        <h3>{text }</h3> */}
        <input type="text" ref={inputEle} />
        <button onClick={btnClicked}>Click</button>
        <h1>{ text}</h1>

      </div>
    </>
  )
}

export default UseRef
