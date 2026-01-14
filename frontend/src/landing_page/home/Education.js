import React from "react";
function Education() {
    return (
        <div className="container">
            <div className="row ">
                <div className="col-6 mb-4">
                    <img src="assests/Education.svg" />
                </div>
                <div className="col-6 mt-5 mb-4">
                    <h3 className="pt-2 pb-2">Free and open market education</h3>
                    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a href="#" style={{ textDecoration: "none" }} className="fs-5">Varsity
                        <i class="fa-solid fa-arrow-right-long px-2"></i></a>
                    <p className="mt-3">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a href="#" style={{ textDecoration: "none" }} className="fs-5">TradingQ&A
                        <i class="fa-solid fa-arrow-right-long px-2"></i></a>
                </div>
               
            </div>
        </div>


    )
}
export default Education;