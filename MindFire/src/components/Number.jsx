import React, { useContext } from 'react'
import { AppContext } from '../context/Context'

const Number = () => {
  const { phone, name } =useContext(AppContext)
  return (
    <>
      <div>Number:{phone}</div>
      <div>Name:{name}</div>
    </>
  );
}

export default Number