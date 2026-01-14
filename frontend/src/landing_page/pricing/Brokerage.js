import React from "react";
function Brokerage() {
    return (
        <>
            <div className="container-fluid m-5 p-5 pt-0">
                <div className="row">
                    <h3>Charged explain</h3>
                    <div className="col">
                        <p className="fs-5">
                            Securities/Commodities transaction tax
                        </p>
                        <p>Tax by the government when transacting on the exchanges. Charged as above on both buy and sell sides when trading equity delivery. Charged only on selling side when trading intraday or on F&O.</p>
                        <p>
                            When trading at Zerodha, STT/CTT can be a lot more than the brokerage we charge. Important to keep a tab.
                        </p>

<p className="fs-5">DP (Depository participant) charges</p>
                        <p>
                            Charged by exchanges (NSE, BSE, MCX) on the value of your transactions.<br></br>

                            BSE has revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been merged into a new group X w.e.f 01.12.2017)
<br/><br/>
                            BSE has revised transaction charges in SS and ST groups to ₹1,00,000 per crore of gross turnover.
<br></br><br/>
                            BSE has revised transaction charges for group A, B and other non exclusive scrips (non-exclusive scrips from group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat rate basis w.e.f. December 1, 2022.
<br></br><br/>
                            BSE has revised transaction charges in M, MT, TS and MS groups to ₹275 per crore of gross turnover.
                        </p>
                    </div>
                    <div className="col">
                        <p className="fs-5">GST</p>
                        <p>Tax levied by the government on the services rendered. 18% of ( brokerage + SEBI charges + transaction charges)</p>

                        <p className="fs-5">SEBI</p>
                        <p>Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.</p>

                        <p className="fs-5">DP (Depository participant) charges</p>

                        <p className="">₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is charged on the trading account ledger when stocks are sold, irrespective of quantity.</p>

                        <p>

                            Female demat account holders (as first holder) will enjoy a discount of ₹0.25 per transaction on the CDSL fee.
                        </p>


                        <p>
                            Debit transactions of mutual funds & bonds get an additional discount of ₹0.25 on the CDSL fee.
                        </p>
                    </div>
                </div>
            </div>




        </>
    );
}

export default Brokerage;