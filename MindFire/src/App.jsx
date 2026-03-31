/* eslint-disable no-unused-vars */
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import ContextProvider from './context/Context';
import Number from './components/Number';

const App = () => {
  // const [data, setData] = useState([]);
  // function fetchData() {
  //   //  fetch("https://jsonplaceholder.typicode.com/users")
  //   //    .then((res) => res.json())
  //   //    .then((data) => setData(data));
  //   axios.get("https://jsonplaceholder.typicode.com/users")
  //     .then((res) => {
  //       setData(res.data);
  //     })
  //      .catch((err) => {
  //       console.error("Error:", err);
  //     });  
  // }
  // useEffect(() => {
  //  fetchData()
  // }, []);
  return (
    <div className="bg-green-200">
      {/* <h1>Users</h1>
      {data.map((user) => (
        <div key={user.id} className='mt-10'>
          <strong>{user.name}</strong> <br />
          {user.email}
        </div>
      ))} */}
      <ContextProvider>
        <Number/>
      </ContextProvider>
    </div>
  );
}

export default App