function HeroBanner() {
    return (
        <section className="hero" aria-label="Background of cherry blossoms">
            <h2>Your Canvas Awaits</h2>
            <p>Express yourself one pixel at a time.</p>
            <p>Join a growing community of pixel artists. </p>
            <p>Build your portfolio, get feedback, and discover amazing art.</p>
            <div>
                <a href="/canvas" className="hero-btn">Start Creating</a>
                <a href="/login" className="hero-btn">Join Now</a>
            </div>
        </section>
    );
}

export default HeroBanner;