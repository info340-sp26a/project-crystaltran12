import { useState, useEffect } from 'react';
import { NavLink } from 'react-router';
import { Accordion } from "react-bootstrap";
import { getDatabase, ref, set as firebaseSet, push as firebasePush, onValue } from 'firebase/database';

import { InteractionForm } from './InteractionForm.jsx';

import DEFAULT_USERS from '../data/users.json';
import INITIAL_POSTS from '../data/posts.json';

export function PostInteract(props) {

    const [commentStateArray, setCommentStateArray] = useState([]);
    
    useEffect(() => {
        const db = getDatabase();
        const commentRef = ref(db, "comments");

        onValue(commentRef, (snapshot) => {
            const data = snapshot.val();
            const dataKeys = Object.keys(data);
            const dataArray = dataKeys.map((key) => {
                const transformed = data[key];
                return transformed;
            })

            setCommentStateArray(dataArray);
        })
    }, [])
    
    function addComment(postObj, text) {
        const newComment = {
            postID: postObj.id,
            username: "janedoe",
            timestamp: Date.now(),
            text: text
        }

        const db = getDatabase();
        const commentRef = ref(db, "comments");
        firebasePush(commentRef, newComment);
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
            return(<p className="tag" key={tag}>{tag}</p>)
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
            <div className="flex-Horizontal bold">Tags: {tags}</div> 
            <img src={"../"+post.src} alt={"pixel art of "+post.title} className={post.class}/>          
        </div>
    )
}