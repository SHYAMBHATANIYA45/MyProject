 import React from "react";
 import { Link } from "react-router";
 function Navbar() {
  return( 
    
<nav className="navbar navbar-expand-lg  border-bottom">
  <div className="container-fluid">
    <Link className="navbar-brand text-primary py-2 pb-2" to={"/"}>
        <img src="assests/logo.svg" className="w-25 ps-5"></img>
    </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
     
    </div>
     <ul class="navbar-nav me-auto mb-2 mb-lg-0 py-2 pe-4">
        <li className="nav-item ps-2 pe-3">
            
        
          <Link className="nav-link  text-center" aria-disabled="true" to={"/signup"}>SignUp</Link>
        </li>
        <li className="nav-item ps-2 pe-3">
          <Link className="nav-link ps-2" to={"/about"}>About</Link>
        </li>
        <li className="nav-item ps-2 pe-3">
          <Link className="nav-link" aria-disabled="true" to ={"/product"}>Product</Link>
        </li>
         <li className="nav-item ps-2 pe-3">
          <Link className="nav-link" aria-disabled="true" to={"/pricing"}>Pricing</Link>
        </li>
         <li className="nav-item ps-2 pe-3">
          <Link className="nav-link" aria-disabled="true" to={"/support"}>Support</Link>
        </li>
         
         <li className="nav-item ps-2 pe-3  ">
          <Link className="nav-link" aria-disabled="true" to={"/"}><i className="fa-solid fa-bars pe-3"></i></Link>
        </li>
      </ul>
       
  </div>
</nav>


  )
 }
 
 export default Navbar;