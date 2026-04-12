import React from "react";
import logoimg from "../assets/images/logo.png";
import { Link, NavLink } from "react-router";
import MyNavLink from "./MyNavLink";

const Navber = () => {


  return (
    <nav>



<div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <img src={logoimg} alt="logo"
    className="h-16 w-16" />
  </div>
  
   <ul className="flex justify-between gap-4 font-semibold">
  <li>
    <MyNavLink to={"/"}>
    Home
    
    </MyNavLink>
   
  </li>
  <li>
    <MyNavLink to={"/apps"}
    >Apps</MyNavLink>
  </li>
  <li>
    <MyNavLink to={"/installapps"}
    >Installation</MyNavLink>
  </li>
</ul>
  <div className="navbar-end">
    <a className="btn bg-purple-500">Contribute</a>
  </div>
</div>
   
</nav>
  );
};

export default Navber;