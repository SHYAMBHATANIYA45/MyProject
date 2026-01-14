import React from "react";
import { Link } from "react-router";
function LeftSection({ imageURL, productName, imageDiscription, tryDemo, learnMore, googlePlay, appStore }) {
    return (
        <>
            <div className="container">

                <div className="row">
                    <div className="col-6  ">
                        <img src={imageURL} className=""></img>
                    </div>
                    <div className="col-6" >
                        <h3 className="">{productName}</h3>
                        <p>{imageDiscription}</p>
                        <div >
                            <a to={"#"}>{tryDemo}<i class="fa-solid fa-arrow-right-long px-1 pt-1"></i></a>
                            <a to={"#"}  className="" style={{marginLeft:"100px"}}>{learnMore}<i class="fa-solid fa-arrow-right-long px-1 pt-1"></i></a></div>

                        <div>
                            <a href={googlePlay}><img src={googlePlay}/></a>
                            <a href={appStore} style={{marginLeft:"100px"}}> <img src={appStore} /></a>
                        </div>
                    </div>
                </div>
            </div>
        </>




    )




















    //  <>
    {/* <div className="container border-top mt-5">
      <div className="row mt-5">
        <div className="col mt-5 ">
            <img src="./assests/kite.png" className="m-4 " width={"570px"} height={"400px"}></img>
        </div>
        <div className="col mt-5 " style={{paddingLeft:"170px"}} >
            <h3 className="mt-5 pt-3 ">Kite</h3>
         <p className="pt-4 text-muted fs-7 pt-3">  
            </p>
            <div className="row text-center pt-2">
                <div className="col ">
                    <Link to={"#"}>Try demo </Link>
                   <img src="./assests/googlePlayBadge.svg" className="pt-3"></img>
                </div>
                <div className="col text-center">
                     <Link to={"#"}>Try demo </Link>
                      <img src="./assests/googlePlayBadge.svg" className="pt-3"></img>
                </div>
            </div>
        </div>

      </div>
     </div>
     </> */}

}

export default LeftSection;