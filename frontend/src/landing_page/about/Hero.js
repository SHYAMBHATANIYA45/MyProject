import React from "react";
import { Link } from "react-router";
function Hero() {
    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col text-center m-5 text-muted  pt-5 text-dark" >
                    <h4 className="mt-4">We pioneered the discount broking model in India.</h4>
                    <h4>Now, we are breaking ground with our technology.</h4>
                </div>
            </div>
          
            <div className="row border-top">
                <div className="col" style={{ margin: "70px", marginLeft: "170px" }}>
                    <p>We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.</p>

                    <p>Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.</p>

                    <p>
                        Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.
                    </p>
                    <p>
                        Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.
                    </p>
                </div>

                <div className="col " style={{ margin: "70px", marginRight: "170px" }}>
                    <p>In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.</p>

                    <p>
                        <Link to={"https://rainmatter.com/"} style={{ textDecoration: "none" }}>Rainmatter,</Link> our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.
                    </p>

                    <p>
                        And yet, we are always up to something new every day. Catch up on the latest updates on our blog or see what the media is saying about us or learn more about our business and product philosophies.
                    </p>
                </div>
            </div>





        </div>
    );
}

export default Hero;