import Navbar from "./navbar.jsx";
import { RecentPosts } from "./RecentPosts.jsx";
import { CommunityGallery } from "./CommunityGallery.jsx";
import DEFAULT_POSTS from "../data/posts.json";

function HeroBanner() {
    return (
        <>
            <Navbar title="PixelShare" />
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
            <RecentPosts posts={DEFAULT_POSTS} />
            <CommunityGallery />
        </>
    );
}

export default HeroBanner;
