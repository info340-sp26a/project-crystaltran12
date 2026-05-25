import { NavLink } from "react-router";

export function RecentPosts(props) {
    let posts = props.posts;

    let postCards = posts.map(function(post) {
        return (
            <div key={post.id} className="post">
                <img src={"../"+post.src} alt={post.caption} className={post.class} />
                <p>{post.title}</p>
            </div>
        );
    });

    return (
        <section>
            <h2 className="bold"><NavLink to="/explore">Recent Posts</NavLink></h2>
            <div className="posts">
                {postCards}
            </div>
        </section>
    );
}