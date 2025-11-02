import React from 'react'
import "../StylesCSS/Aboutus.css"
import men from "../assets/men.png"
function Aboutus() {
    return (
        <section className='section-about'>
            <div className="about-left">
                <p>
                    TESTIMONIALS
                </p>
                <h1>What People Say About Us.</h1>
            </div>
            <div className="about-right">
                <img src={men} alt="" srcset="" />
                <p>“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”</p>
            </div>

        </section>
    )
}

export default Aboutus