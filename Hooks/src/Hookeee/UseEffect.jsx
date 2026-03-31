import React, { useState } from 'react'
import { useEffect } from 'react'
function UseEffect() {
  // const [count,setCount]=useState(0)
  
  // useEffect(() => {
  //   const timer=setTimeout(() => {
  //     setCount(count=>count+1)
  //   }, 2000)
  //   return () => clearTimeout(timer);
  // },[count])
  const [count, setCount] = useState(0);
  useEffect(() => { 
    setCount(count=>count+1)
  },[])
  return (
    <>
      <h1>I have rendered {count} times</h1>
    </>
  )
}

export default UseEffect
