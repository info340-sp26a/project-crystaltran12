import { useState } from 'react';
import { NavLink } from 'react-router';
import { Accordion } from "react-bootstrap";

import { InteractionForm } from './InteractionForm.jsx';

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

    const postElemArr = INITIAL_POSTS.map((postObj) => {
        const commentElemArr = commentStateArray.filter((commentObj) => {
            return commentObj.postID == postObj.id
        }).map((commentObj) => {
            return(
                <div className="comment-flex-Horizontal" key={commentObj.timestamp}>
                    <p className="bold">{"@"+commentObj.username}</p>
                    <p className="word-wrap">{": "+commentObj.text}</p>
                </div>
            )
        })
        const tagElemArr = postObj.tag.map((tag) => {
            return(<div className="tag">{tag}</div>)
        })
        return(
            <div className="post" key={postObj.id}>
                <PostContent post={postObj} tags={tagElemArr}/>
                <InteractionForm comments={commentElemArr} postObj={postObj} addComment={addComment}/>
            </div>
        )
    })

    return (
        <div className="posts">
            {postElemArr}
        </div>
    )
}

function PostContent(props) {
    const {post, tags} = props
    return (
        <div className="post-content">
            <div className="pannel">
                <h2 className="bold word-wrap">{post.title}</h2>
                <p className="word-wrap">{post.caption}</p>
                <p><NavLink to={"/profile/"+post.username}>{"@"+post.username}</NavLink></p>
            </div>
            <p className="flex-Horizontal bold">Tags: {tags}</p> 
            <img src={"../"+post.src} alt={"pixel art of "+post.title} className={post.class}/>          
        </div>
    )
}