import React from 'react'
import "../StylesCSS/subsceibe.css"
function Subsceibe() {
    return (
        <section className='section-subsceibe'>
            <p>Subscribe to get information, latest news and other
                interesting offers about Jadoo</p>
            <div className="subsceibe-down">
                <input type="text" placeholder='Your email' />
                <button>Subscribe</button>
            </div>
        </section>
    )
}

export default Subsceibe