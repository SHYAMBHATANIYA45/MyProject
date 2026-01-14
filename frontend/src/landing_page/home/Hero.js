import React from "react"
function Hero(){
   return( 
   <div className="container  mb-5">
      <div className="row p-5 m-2" >
         <img src="assests/homeHero.png"></img>
       <div className="text-center mt-5"> <h3 className="">Invest in everything</h3>
         <p className="">Online platform to invest in stocks,derivatives,mutual fund,and more</p>
         <button style={{width:"230px"}} className="rounded btn btn-lg btn-primary text-white fs-6 mb-1" >SignUp Now</button>
      </div>
      </div>
       
   </div>
   
   )
}
export default Hero;
