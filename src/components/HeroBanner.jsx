import { NavLink } from "react-router";

function HeroBanner() {
    return (
        <section className="hero" aria-label="Background of cherry blossoms">
            <h2>Your Canvas Awaits</h2>
            <p>Express yourself one pixel at a time.</p>
            <p>Join a growing community of pixel artists. </p>
            <p>Build your portfolio, get feedback, and discover amazing art.</p>
            <nav>
                <NavLink to="/canvas" className="hero-btn">Start Creating</NavLink>
                <NavLink to="/login" className="hero-btn">Join Now</NavLink>
            </nav>
        </section>
    );
}

export default HeroBanner;