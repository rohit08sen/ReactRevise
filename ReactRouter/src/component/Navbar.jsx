import React from "react";
import logo from "../assets/Logo.jpg";
import { NavLink,useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className="navbar">
      <img src={logo} alt="Logo" style={{ height: "50px", width: "auto" }} />
      <ul>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/products">Products</NavLink>
        </li>
        <li>
          <NavLink to="/jobs">Jobs</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>
      </ul>
      <button onClick={() => navigate("/about", { replace: true })}>
        Get Started
      </button>
    </div>
  );
};

export default Navbar;
