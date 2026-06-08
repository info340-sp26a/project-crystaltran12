import { useState, useEffect } from 'react';
import { NavLink } from 'react-router';
import { Accordion, Modal } from "react-bootstrap";
import { getDatabase, ref, set as firebaseSet, push as firebasePush, onValue } from 'firebase/database';

import { InteractionForm } from './InteractionForm.jsx';
import { TagFilterForm } from './TagFilterForm.jsx';
import { ReportComment } from "./ReportComment";

import DEFAULT_USERS from '../data/users.json';
import INITIAL_POSTS from '../data/posts.json';

export function PostInteract(props) {
    const { currentUser, individualPost } = props;
    const [commentStateArray, setCommentStateArray] = useState([]);
    const [tagFilterState, setTagFilterState] = useState('');
    const [postStateArray, setPostStateArray] = useState([]);

    // const test = "hi"
    // console.log(test);

    // console.log(test + "," + "bi")
    
    useEffect(() => {
        const db = getDatabase();
        const postRef = ref(db, "posts");

        onValue(postRef, (snapshot) => {
            const data = snapshot.val();
            const dataKeys = Object.keys(data);
            const dataArray = dataKeys.map((key) => {
                return { firebaseKey: key, ...data[key]}
            })
            // console.log(dataArray);
            setPostStateArray(dataArray);
        })
    }, [])

    useEffect(() => {
        const db = getDatabase();
        const commentRef = ref(db, "comments");

        onValue(commentRef, (snapshot) => {
            const data = snapshot.val();
            const dataKeys = Object.keys(data);
            const dataArray = dataKeys.map((key) => {
                return { firebaseKey: key, ...data[key]}
            })

            setCommentStateArray(dataArray);
        })
    }, [])
    
    function addComment(postObj, text) {
        const newComment = {
            postID: postObj.key,
            username: currentUser,
            timestamp: Date.now(),
            text: text
        }

        const db = getDatabase();
        const commentRef = ref(db, "comments");
        firebasePush(commentRef, newComment);
    }

    const displayedData = postStateArray.filter((post) => {
        if (individualPost) {
            return post.key === individualPost;
        }

        if (tagFilterState === "") {
            return post;
        } else if (post.tag !== "") {
            return post.tag.split(",").includes(tagFilterState); 
        }
    })

    const tagOptions = new Set();
    for (const postObj of postStateArray) {
        if(postObj.tag !== ""){
            for (const tag of postObj.tag.split(",")) {
                tagOptions.add(tag);
            }            
        }
    }

    const postElemArr = displayedData.map((postObj) => {
        const commentElemArr = commentStateArray.filter((commentObj) => {
            return commentObj.postID == postObj.key
        }).map((commentObj) => {
            return(
                <div className="comment-flex-Horizontal" key={commentObj.firebaseKey}>
                    <p className="bold"><NavLink to={"/profile/"+commentObj.username}>{"@"+commentObj.username}</NavLink></p>
                    <p className="word-wrap">{": "+commentObj.text}</p>
                    <ReportComment comment={commentObj} reporter={currentUser}/>
                </div>
            )
        })
        let tagElemArr = [<p className="tag" key="none">None</p>]
        if (postObj.tag !== "") {
            tagElemArr = postObj.tag.split(",").map((tag) => {
                return(<p className="tag" key={tag}>{tag}</p>)
            })
        }

        return(
            <div className="post" key={postObj.key}>
                <PostContent post={postObj} tags={tagElemArr}/>
                <InteractionForm comments={commentElemArr} postObj={postObj} addComment={addComment} currentUser={currentUser} individualPost={individualPost}/>
            </div>
        )
    })

    let tagFilterForm = null;
    if (!individualPost) {
        tagFilterForm = (<TagFilterForm tagFilterState={tagFilterState} setTagFilterState={setTagFilterState} tagOptions={tagOptions}/>);
    }

    return (
        <>
            {tagFilterForm}
            <div className="posts">
                {postElemArr}
            </div>
        </>

    )
}

export function PostContent(props) {
    const {post, tags} = props
    return (
        <div className="post-content">
            <div className="pannel">
                <h2 className="bold word-wrap"><NavLink to={"/post/" + post.key}>{post.title}</NavLink></h2>
                <p className="word-wrap">{post.caption}</p>
                <p><NavLink to={"/profile/"+post.username}>{"@"+post.username}</NavLink></p>
            </div>
            <div className="flex-Horizontal bold">Tags: {tags}</div> 
            <img src={post.src} alt={"pixel art of "+post.title} className={post.class}/>          
        </div>
    )
}