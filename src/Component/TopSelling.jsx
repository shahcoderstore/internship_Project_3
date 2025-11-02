import React from 'react'
import img1 from "../../src/assets/Rectangle 1.png"
import img2 from "../../src/assets/Rectangle 2.jpg"
import img3 from "../../src/assets/Rectangle 3.png"
import "../StylesCSS/TopSelling.css"
function TopSelling() {
  return (
    <section className='section-topselling'>
        <p>Top Selling</p>
        <h1>
            Top Destinations
        </h1>
        <div className="topselling-con">
            <div className="topselling-sec">
                <img src={img1} alt="" srcset="" />
                <div className="topselling-down">
                    <div className="topselling-down-top">
                        <span>Rome, Italty</span>
                        <span>$5,42k</span>
                    </div>
                    <div className="topselling-down-bottom">
                        <span>10 Days Trip</span>
                    </div>
                </div>
            </div>
            <div className="topselling-sec">
                <img src={img2} alt="" srcset="" />
                <div className="topselling-down">
                    <div className="topselling-down-top">
                        <span>London, UK</span>
                        <span>$4.2k</span>
                    </div>
                    <div className="topselling-down-bottom">
                        <span>12 Days Trip</span>
                    </div>
                </div>
            </div>
            <div className="topselling-sec">
                <img src={img3} alt="" srcset="" />
                <div className="topselling-down">
                    <div className="topselling-down-top">
                        <span>Full Europe</span>
                        <span>$15k</span>
                    </div>
                    <div className="topselling-down-bottom">
                        <span>28 Days Trip</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default TopSelling