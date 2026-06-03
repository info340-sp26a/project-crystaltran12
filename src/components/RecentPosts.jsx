import { NavLink } from "react-router";
import { Accordion } from "react-bootstrap";

function RecentPosts(props) {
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
            <Accordion>
                <div className="flex-Horizontal">
                    <h2 className="bold"><NavLink to="/explore">Recent Posts</NavLink></h2>
                    <Accordion.Header><img src="../img/favicon-full.png"/></Accordion.Header>
                </div>
                <Accordion.Body className="posts">
                    {postCards}
                </Accordion.Body>
            </Accordion>
        </section>
    );
}

export default RecentPosts;