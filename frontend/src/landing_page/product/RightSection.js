import React from "react";
import { Link } from "react-router";
function RightSection () {
    return ( 
        <>
        
         <div className="container">
            <div className="row">
                 <div className="col"  style={{ marginRight: "90px", marginTop: "180px" }}>

            <h3 className="mt-5 pt-5  text-dark">Console</h3>
         <p className="pt-4 fs-7 pt-3">
            The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.
            </p>
            <Link to={"/"}>Learn More <i class="fa-solid fa-arrow-right-long px-1 pt-1"></i>  </Link>
            
           
        </div>
        <div className="col mt-5 ">
            <img src="./assests/console.png" className="m-4 " width={"650px"} height={"600px"}></img>
        </div>

            </div>
         </div>

        </>
     );
}

export default RightSection ;