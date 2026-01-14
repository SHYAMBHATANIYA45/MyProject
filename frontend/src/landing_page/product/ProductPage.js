import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductPage() {
    return (  
        <>
      
        <Hero/>
        <LeftSection
        imageURL="./assests/kite.png"
        productName="Kite"
        imageDiscription=" Our ultra-fast flagship trading platform with streaming market        data,advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo="Try Demo"
        learnMore ="Learn More"
        googlePlay ="/assests/googlePlayBadge.svg"
        appStore = "/assests/appStoreBadge.svg"
        />
        <RightSection/>
        
 <LeftSection
        imageURL="./assests/varsity.png"
        productName="verasity"
        imageDiscription=" Our ultra-fast flagship trading platform with streaming market        data,advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo="Try Demo"
        learnMore ="Learn More"
        googlePlay ="/assests/googlePlayBadge.svg"
        appStore = "/assests/appStoreBadge.svg"
        />

 <RightSection/>
        


        <Universe/>

        </>
    );
}

export default ProductPage ;