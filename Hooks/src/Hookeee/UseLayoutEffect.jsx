// import { Linter } from 'eslint';
import React, { useEffect, useLayoutEffect } from 'react'

function UseLayoutEffect() {

  useEffect(() => {
    console.log('Message from useEffect');
  }, [])
  useLayoutEffect(() => {
    console.log('Message from useLayoutEffect');
  },[])
  return (
    <>
      <h2>Text Message</h2>
      {Array(40000).fill('').map((el, idx) => (
        <li key={idx}>{Math.pow(Math.random(),10) }</li>
      ))}
    </>
  )
}

export default UseLayoutEffect
