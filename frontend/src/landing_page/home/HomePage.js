import React from "react";
import Hero from "./Hero";
import Awards from "./Awards";

import Education from "./Education";
import Stats from "./Stats";
import Pricing from "./PricingPage";
import OpenAccount from "../OpenAccount";



// import Pricing from "./Pricing";

function HomePage(){
    return (
        <>
        
        <Hero/>
        <Awards/>
        <Stats/>
        <Pricing/>
        <Education/>
        <OpenAccount/>
       
        </>
    )
}
export default HomePage