import { useState } from 'react';
import { NavLink } from 'react-router';

import DEFAULT_USERS from '../data/users.json';
import INITIAL_POSTS from '../data/posts.json';
import INITIAL_COMMENTS from '../data/comments.json';

export function PostInteract(props) {

    const [commentStateArray, setCommentStateArray] = useState(INITIAL_COMMENTS);

    function addComment(postObj, text) {
        const newComment = {
            postID: postObj.id,
            username: "janedoe",
            timestamp: Date.now(),
            text: text
        }

        setCommentStateArray([...commentStateArray, newComment]);
    }

    const userPostsArr = DEFAULT_USERS.map((userObj) => {
        let postElemArr = INITIAL_POSTS.map((postObj) => {
            if(postObj.username == userObj.username) {
                const commentElemArr = commentStateArray.filter(commentObj => commentObj.postID == postObj.id).map(commentObj => {
                    return(
                        <div className="flex-Horizontal" key={commentObj.timestamp}>
                            <p className="bold">{"@" + commentObj.username}</p>
                            <p>{": " + commentObj.text}</p>
                        </div>
                    )
                })
                return(
                    <div className="post" key={postObj.id}>
                        <PostContent post={postObj}/>
                        <InteractionForm comments={commentElemArr} postObj={postObj} addComment={addComment}/>
                    </div>
                )
            }
        })
        return (
            <section key={userObj.username}>
                <PostHeader name={userObj.name} username={userObj.username} profile={userObj.profilePic} />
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
            <img src={profile} alt={"Profile picture of "+name} className="small-profile"/>
            <div className="username">
                <h2>{name}</h2>
                <NavLink to={"/profile/"+username}>{"@"+username}</NavLink>
            </div>
        </div>
    )
}

function PostContent(props) {
    const {post} = props
    return (
        <>
            <h2 className="bold">{post.title}</h2>
            <p>{post.caption}</p>
            <img src={"../"+post.src} alt={"pixel art of "+post.title} className={post.class}/>
            
        </>
    )
}


function InteractionForm(props) {
    const { comments, postObj, addComment } = props;

    const [inputtedText, setInputtedText] = useState('');

    const handleChange = (event) => {
        const value = event.target.value;
        setInputtedText(value);
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        addComment(postObj, inputtedText)
        setInputtedText('');
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="flex-Vertical">
                <button>Comment</button>
                <textarea type="comment" placeholder="Write a comment" onChange={handleChange} value={inputtedText}/>
            </form>
            <div className="comments">
                <h3 className="bold">Comments</h3>
                {comments}
            </div>
        </>
    )
}