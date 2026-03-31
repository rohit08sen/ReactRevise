import React, { useCallback, useState } from 'react'
import Header from '../component/Header'

function UseCallback() {
  const [count, setCount] = useState(0)
  const newFn = useCallback(() => { },[])
  return (
    <> 
      <Header newFn={newFn} />
      {/* header is rendered when count value changes so we use use Callback ...due to referential equality.....new instance of newFn created ..to tackle this useCallback*/}
      <h1>{count}</h1>
      <button onClick={()=>setCount(count+1)}>Click Here</button>
    </>
  )
}

export default UseCallback
