import React, { useMemo, useState } from 'react'

function UseMemo() {
  const [number, setNumber] = useState(0);
  const [counter, setCounter] = useState(0);


  function cubeNum(num) {
    console.log("Calculation done!")
    return Math.pow(num, 3);
  }

  const result = useMemo(() => cubeNum(number),[number])
  return (
    <>
      <input
        type="number"
        value={number}
        onChange={(e) => {
          setNumber(e.target.value);
        }}
      />

      {/* state change ho raha hai to re render then cubenum is calculated and result is come. */}
      <h1>Cube of the number: {result}</h1>
      <button
        onClick={() => {
          setCounter(counter + 1);
        }}
      >
        Counter++
      </button>
      <h1>Counter: {counter}</h1>

      {/* on increase of counter the cube function also called to stop this we use useMemo */}
    </>
  );
}

export default UseMemo
