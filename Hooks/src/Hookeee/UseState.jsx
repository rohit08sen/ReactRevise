import React, { useState } from 'react'

function UseState() {
  // const [color, setColor] = useState("Red")
  // const change = () => {
  //   if (color === "Red") {
  //     setColor("Blue");
  //   } else {
  //     setColor("Red")
  //   }
  // }

  /* muliti state variable*/
  

  const [car, setCar] = useState({
    brand: "Ferrari",
    model: "Rome",
    year: "2023",
    color:"red"
  })

  const change = () => {
    setCar((prev) => {
      return {...prev,color:"blue"}
    })
  }

  const [count, setCount] = useState(0)
  const increase = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  }
  return (
    <>
      {/* <h1>My color is {color}</h1>
      <button onClick={change}>{color==="Red"?"Blue":"Red" }</button> */}
      <h1>My { car.brand}</h1>
      <h2>It is a {car.color} {car.model} From {car.year}</h2>
      <button onClick={change}>Blue</button>

      <h1>Count :{count}</h1>
      <button onClick={increase}>Increment By 4</button>
    </>
  );
}

export default UseState
