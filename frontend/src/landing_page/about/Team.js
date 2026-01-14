import React from "react";
import { Link } from "react-router";
import HomePage from "../home/HomePage";
function Team() {
    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col text-center mt-5 text-muted  pt-5 text-dark" >
                    <h3>People</h3>
                </div>
            </div>

            <div className="row">
                <div className="col my-5 py-5" style={{ marginLeft: "190px" }}>
                    <img src="./assests/nithinKamath.jpg" className="rounded-circle w-75"></img>
                    <div className="text-center mt-3" style={{ marginRight: "100px" }}>
                        <h5 className="text-muted">Nithin Kamath</h5>
                        <p> Founder, CEO</p>
                    </div>
                </div>

                <div className="col my-5 py-5 " style={{ margin: "50px", marginRight: "160px" }}>
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

                    <p>
                        He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

                    <p>
                        Playing basketball is his zen.       </p>

                    <p>
                        Connect on
                        <Link to="/" style={{ textDecoration: "none" }}> Homepage</Link>
                        <Link to="#" style={{ textDecoration: "none" }}> / TradingQnA </Link>
                        / Twitter
                    </p>
                </div>
            </div>

            {/* //row1 */}
            <div className="row m-4 p-5 text-center" style={{ paddingLeft: "50px" }}>
                <div className="col">
                    <img src="assests/nithinKamath.jpg " className="rounded-circle w-75"></img>
                    <div className="text-center mt-3">
                        <h5 className="text-muted">Nithin Kamath</h5>
                        <p> Founder, CEO</p>
                    </div>
                </div>

                <div className="col">
                    <img src="assests/nithinKamath.jpg " className="rounded-circle w-75"></img>

                    <div className="text-center mt-3" >
                        <h5 className="text-muted">Nithin Kamath</h5>
                        <p> Founder, CEO</p>
                    </div>

                </div>
                <div className="col"><img src="assests/nithinKamath.jpg " className="rounded-circle w-75"></img>

                    <div className="text-center mt-3" >
                        <h5 className="text-muted">Nithin Kamath</h5>
                        <p> Founder, CEO</p>
                    </div>

                </div>

            </div>

            {/* // row2 */}
            <div className="row m-4 p-5 text-center">
                <div className="col">
                    <img src="assests/nithinKamath.jpg " className="rounded-circle w-75 "></img>

                    <div className="text-center mt-3" >
                        <h5 className="text-muted">Nithin Kamath</h5>
                        <p> Founder, CEO</p>
                    </div>
                    
                    Nikhil is an astute and experienced investor, and he heads financial planning at Zerodha. An avid reader, he always appreciates a good game of chess

                </div>
                <div className="col">
                    <img src="assests/nithinKamath.jpg " className="rounded-circle   w-75 "></img>

                    <div className="text-center mt-3" >
                        <h5 className="text-muted">Nithin Kamath</h5>
                        <p> Founder, CEO</p>
                    </div>

                </div>
                <div className="col">
                    <img src="assests/nithinKamath.jpg " className="rounded-circle   w-75"></img>

                    <div className="text-center mt-3">
                        <h5 className="text-muted">Nithin Kamath</h5>
                        <p> Founder, CEO</p>
                    </div>

                </div>

            </div>

        </div>

    );
}

export default Team;
