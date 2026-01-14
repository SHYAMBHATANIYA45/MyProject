import React from "react";
function Awards() {
    return (<div>
        <div className="container p-3 mb-5 ">
            <div className="row">
                <div className="col-6">
                    <img src="assests/largestBroker.svg" style={{width:"430px"}} /> </div>

                <div className="col-6 mt-5 mb-5 " >
                    <h3>Largest stocks Broker of India</h3>
                    <p className="mb-4">2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in: </p>

                   <div className="row">
                    <div className="col-6 p-0">
                        <ul>
                            <li>
                                <p>Future and option</p>
                            </li>
                             <li>
                                <p>Commodity Derivatives</p>
                            </li>
                             <li>
                                <p>Currency Derivatives</p>
                            </li>
                        </ul>
                    </div>
                    <div className="col-6">
                         <ul>
                            <li>
                                <p>Stocks and IPO</p>
                            </li>
                             <li>
                                <p>Direct mutual funds</p>
                            </li>
                             <li>
                                <p>Bonds and Grow</p>
                            </li>
                        </ul>
                    </div>
                   </div>
                <img src="assests\pressLogos.png" style={{width:"95%"}}/>

                </div>
            </div>
        </div>
    </div>)
}

export default Awards;