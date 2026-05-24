import { useState } from 'react';

import DEFAULT_USERS from '../data/users.json';
import INITIAL_POSTS from '../data/posts.json';
import INITIAL_COMMENTS from '../data/comments.json';

export function PostInteract(props) {
    const [commentStateArray, setCommentStateArray] = useState(INITIAL_COMMENTS);

    const userPostsArr = DEFAULT_USERS.map((userObj) => {
        let postElemArr = INITIAL_POSTS.map((postObj) => {
            if(postObj.username == userObj.username) {
                const commentElemArr = INITIAL_COMMENTS.map((commentObj) => {
                    if(commentObj.postID == postObj.id) {
                        return(
                            <div className="flex-Horizontal" key={commentObj.timestamp}>
                                <p className="bold">{"@"+commentObj.username}</p>
                                <p>{": "+commentObj.text}</p>
                            </div>
                        )
                    }
                })
                return(
                    <div className="post" key={postObj.id}>
                        <PostContent title={postObj.title} caption={postObj.caption} post={postObj.post}/>
                        <InteractionForm comments={commentElemArr}/>
                    </div>
                )
            }
        })
        return (
            <section>
                <PostHeader name={userObj.name} username={userObj.username} profile={userObj.profile} />
                <div className="posts">
                    {postElemArr}
                </div>
            </section>
        )
    })

    return (
        <>
            {userPostsArr}
        </>
    )
}

function PostHeader(props) {
    const {name, username, profile} = props;
    return(
        <div className="pannel">
            <img src={"./img/"+profile+".png"} alt={"Profile picture of "+name} className="small-profile"/>
            <div className="username">
                <h2>{name}</h2>
                <a href="profile.html">{"@"+username}</a>
            </div>
        </div>
    )
}

function PostContent(props) {
    const {title, caption, post} = props
    return (
        <>
            <h2 className="bold">{title}</h2>
            <p>{caption}</p>
            <img src={"./img/"+post+".png"} alt={"pixel art of "+title}/>
            
        </>
    )
}


function InteractionForm(props) {
    const { comments } = props;
    const handleClick = (event) => {
        event.preventDefault();
        console.log("Clicked Post");
    }
    return (
        <>
            <div className="pannel">
                <p className="bold">5</p>
                <button>Like</button>
                <button>Comment</button>
            </div>
            <form>
                <input type="comment" placeholder="Write a comment"/>
            </form>
            <div class="comments">
                <h3 class="bold">Comments</h3>
                {comments}
            </div>
        </>
    )
}