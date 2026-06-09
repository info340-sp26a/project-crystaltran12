import { NavLink } from "react-router";

function RecentPosts(props) {
    let posts = [...props.posts];
    posts.sort((postA, postB) => (postB.timestamp || 0) - (postA.timestamp || 0));
    posts = posts.slice(0, 5);

    let postCards = posts.map(function(post) {
        return (
            <div key={post.firebaseKey} className="post">
                <img src={post.src} alt={post.caption} className={post.class} />
                <p className="bold" style={{textAlign: "center", fontSize: "1.2rem"}}><NavLink to={"/post/" + post.key} style={{textDecoration: "none", color: "#A3466E"}}>{post.title}</NavLink></p>
            </div>
        );
    });

    return (
        <section>
            <div className="flex-Horizontal">
                <h2 className="bold"><NavLink to="/explore">Recent Posts</NavLink></h2>
                <img src="../img/favicon-full.png" style={{width: "24px"}} />
            </div>
            <div className="posts">
                {postCards}
            </div>
        </section>
    );
}

export default RecentPosts;
