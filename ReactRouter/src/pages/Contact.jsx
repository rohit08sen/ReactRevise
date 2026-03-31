import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';

const Contact = () => {
  const navigate = useNavigate();
 return (
   <div>
     <h1>Contact</h1>
     <div>
       <button onClick={() => navigate("info")}>Info</button>
       <br />
       <button onClick={() => navigate("form")}>Contact Form</button>
     </div>
     {/* Nested components will render here */}
     <Outlet />
   </div>
 );
}

export default Contact;