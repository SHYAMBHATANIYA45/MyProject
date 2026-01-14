import React from "react";
function Hero() {
    return ( 
        <>
        <div className="container">

                     <div className="text-center text-muted m-4 p-5">
            <h3 >Charges</h3>
            <h5 className="mt-3">List of all Charges and taxes</h5>
        </div>  
                

               <div className="row">
                    <div className="col m-5 p-3">
                        <img src="./assests/pricing0.svg"></img>
                        <div className="text-center ">
                            <h3>Free equity delivery</h3>
                            <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                        </div>
                    </div>
                    <div className="col m-5 p-3">
                        <img src="./assests/pricing0.svg" ></img>

                        <div className="text-center">

                            <h3>Free equity delivery</h3>
                            <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                        </div>

                    </div>
                    <div className="col m-5 p-3">
                        <img src="./assests/pricing0.svg" ></img>

                        <div className="text-center">

                            <h3>Free equity delivery</h3>
                            <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                        </div>

                    </div>

                </div>
        </div>
      

        </>
     );
}

export default Hero;