import React from "react";
import { Link } from "react-router";
function Hero() {
    return ( 
      <>
      <div className="container">
      <div className="row text-center mt-5 pt-5">
     
        <h3 >Technology</h3>
        <h5 className="mt-4 text-muted fs-5">  Sleek, modern, and intuitive trading platforms  </h5>
        <h5 className="mt-2  text-muted fs-5">  Check out our  <Link  style={{textDecoration:"none"}}>investment offerings  <i class="fa-solid fa-arrow-right-long px-1 pt-1"></i></Link></h5>
      </div>
      

      </div>
      </>
     );
}

export default Hero;