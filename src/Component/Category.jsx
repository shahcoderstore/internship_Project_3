import React from 'react'
import mice from "../../src/assets/image 25.png";
import plane from "../../src/assets/plane.png";
import supply from "../../src/assets/power-supply 1.png";
import dish from "../../src/assets/satellite-dish.png";
import "../StylesCSS/Category.css"
function Category() {
    return (
        <section className='category-section'>
            <p>CATEGORY</p>
            <h1>We Offer Best Services</h1>

            <div className="category-services-con">
                <div className="category_service">

                    <img src={dish} alt="" srcset="" />
                    <h4>Calculated Weather </h4>
                    <p>Built Wicket longer admire do barton vanity itself do in it.</p>
                </div>
                <div className="category_service">

                    <img src={plane} alt="" srcset="" />
                    <h4>Best Flights</h4>
                    <p>Engrossed listening. Park gate sell they west hard for the.</p>
                </div>
                <div className="category_service">

                    <img src={mice} alt="" srcset="" />
                    <h4>Local Events</h4>
                    <p>Barton vanity itself do in it. Preferd to men it engrossed listening. </p>
                </div>
                <div className="category_service">

                    <img src={supply} alt="" srcset="" />
                    <h4>Customization</h4>
                    <p>We deliver outsourced
                        aviation services for
                        military customers</p>
                </div>
            </div>

        </section>
    )
}

export default Category