import { NavLink } from "react-router";
import DEFAULT_POSTS from "../data/posts.json";
import DEFAULT_USERS from "../data/users.json";

export function CommunityGallery(props) {
    const galleryItems = DEFAULT_POSTS.map((post) => {
        const user = DEFAULT_USERS.find(u => u.username === post.username);
        return (
            <div key={post.id} className="gallery-item">
                <img src={"../"+post.src} alt={post.caption} className={post.class} />
                <div className="gallery-caption">
                    <p className="bold">{post.title}</p>
                    {user && (
                        <NavLink to={"/profile/"+user.username}>{"@"+user.username}</NavLink>
                    )}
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
