import { NavLink } from "react-router";

export function CommunityGallery(props) {
    const posts = props.posts || [];
    const galleryItems = posts.map((post) => {
        return (
            <div key={post.firebaseKey} className="gallery-item">
                <img src={post.src} alt={post.caption} />
                <div className="gallery-caption">
                    <p className="bold">{post.title}</p>
                    <NavLink to={"/profile/"+post.username}>{"@"+post.username}</NavLink>
                </div>
            </div>
        );
    });

    return (
        <section>
            <h2 className="bold">Community Gallery</h2>
            <div className="gallery">
                {galleryItems}
            </div>
        </section>
    );
}
