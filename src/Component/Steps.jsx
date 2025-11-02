import React from 'react'
import img from "../assets/Rectangle 17.jpg";
import "../StylesCSS/Steps.css"
function Steps() {
    return (
        <section className='steps-section'>
            <div className="steps-left">
                <p>Easy and Fast</p>
                <h1>Book Your Next Trip
                    In 3 Easy Steps</h1>
                <div className="steps-left-sec">
                    <p>Choose Destination</p>
                    <span>Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit. Urna, tortor tempus. </span>
                </div>
                <div className="steps-left-sec">
                    <p>Make Payment</p>
                    <span>Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit. Urna, tortor tempus. </span>
                </div>
                <div className="steps-left-sec">
                    <p>Reach Airport on Selected Date</p>
                    <span>Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit. Urna, tortor tempus. </span>
                </div>
            </div>
            <div className="steps-right">
                <img src={img} alt="" srcset="" />
                <p>Trip To Greece</p>
                <p>14-29 June|  by Robbin joseph</p>
                <p>24 people going</p>
             

            </div>
        </section>
    )
}

export default Steps