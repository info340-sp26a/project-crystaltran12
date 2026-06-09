import { NavLink } from "react-router";
import { Carousel } from "react-bootstrap";

export function CommunityGallery(props) {
    const posts = props.posts || [];

    if (posts.length === 0) return null;

    const slides = [...posts].sort(() => Math.random() - 0.5).map((post) => (
        <Carousel.Item key={post.firebaseKey}>
            <img src={post.src} alt={post.caption} className="gallery-carousel-img" />
            <div className="gallery-carousel-caption">
                <p className="bold">{post.title}</p>
                <NavLink to={"/profile/" + post.username}>{"@" + post.username}</NavLink>
            </div>
        </Carousel.Item>
    ));

    return (
        <section>
            <h2 className="bold">Community Gallery</h2>
            <Carousel interval={3000} fade indicators={false} className="gallery-carousel">
                {slides}
            </Carousel>
        </section>
    );
}
