import { NavLink } from "react-router";
import { PostContent } from "./PostInteract.jsx";

function RecentPosts(props) {
    const limit = props.limit;
    let posts = [...props.posts].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    if (limit) posts = posts.slice(0, limit);

    const postCards = posts.map(function(post, index) {
        let postSrc = post.src;
        if (postSrc && !postSrc.startsWith("data:") && !postSrc.startsWith("http")) {
            postSrc = "../" + postSrc;
        }

        const postObj = {
            ...post,
            src: postSrc,
            tag: post.tag || "",
            firebaseKey: post.firebaseKey || post.id || String(index),
        };

        let tagElemArr = [<p className="tag" key="none">None</p>];
        if (postObj.tag !== "") {
            tagElemArr = postObj.tag.split(",").map(function(tag) {
                return <p className="tag" key={tag}>{tag}</p>;
            });
        }

        return (
            <div className="post" key={postObj.firebaseKey}>
                <PostContent post={postObj} tags={tagElemArr} />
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
