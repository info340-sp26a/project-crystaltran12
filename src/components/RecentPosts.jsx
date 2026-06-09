import { NavLink } from "react-router";
import { useState, useEffect } from "react";
import { getDatabase, ref, onValue, push as firebasePush } from "firebase/database";
import { PostContent } from "./PostInteract.jsx";
import { InteractionForm } from "./InteractionForm.jsx";
import { ReportComment } from "./ReportComment.jsx";

function RecentPosts(props) {
    const limit = props.limit;
    let posts = [...props.posts].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    if (limit) posts = posts.slice(0, limit);
    const currentUser = props.currentUser;
    const [commentStateArray, setCommentStateArray] = useState([]);

    useEffect(() => {
        const db = getDatabase();
        const commentRef = ref(db, "comments");

        onValue(commentRef, (snapshot) => {
            const data = snapshot.val();
            if (!data) return;
            const dataKeys = Object.keys(data);
            const dataArray = dataKeys.map((key) => {
                return { firebaseKey: key, ...data[key] };
            });
            setCommentStateArray(dataArray);
        });
    }, []);

    function addComment(postObj, text) {
        const newComment = {
            postID: postObj.firebaseKey,
            username: currentUser,
            timestamp: Date.now(),
            text: text
        };
        const db = getDatabase();
        const commentRef = ref(db, "comments");
        firebasePush(commentRef, newComment);
    }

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
            key: post.firebaseKey || post.id || String(index)
        };

        let tagElemArr = [<p className="tag" key="none">None</p>];
        if (postObj.tag !== "") {
            tagElemArr = postObj.tag.split(",").map(function(tag) {
                return <p className="tag" key={tag}>{tag}</p>;
            });
        }

        const commentElemArr = commentStateArray.filter(function(commentObj) {
            return commentObj.postID == postObj.firebaseKey;
        }).map(function(commentObj) {
            return (
                <div className="comment-flex-Horizontal" key={commentObj.firebaseKey}>
                    <p className="bold"><NavLink to={"/profile/" + commentObj.username}>{"@" + commentObj.username}</NavLink></p>
                    <p className="word-wrap">{": " + commentObj.text}</p>
                    <ReportComment comment={commentObj} reporter={currentUser} />
                </div>
            );
        });

        return (
            <div className="post" key={postObj.firebaseKey}>
                <PostContent post={postObj} tags={tagElemArr} currentUser={currentUser} />
                <InteractionForm comments={commentElemArr} postObj={postObj} addComment={addComment} currentUser={currentUser} />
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
