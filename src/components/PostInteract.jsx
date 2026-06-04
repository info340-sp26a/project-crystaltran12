import { useState, useEffect } from 'react';
import { NavLink } from 'react-router';
import { Accordion } from "react-bootstrap";
import { getDatabase, ref, set as firebaseSet, push as firebasePush, onValue } from 'firebase/database';

import { InteractionForm } from './InteractionForm.jsx';

import DEFAULT_USERS from '../data/users.json';
import INITIAL_POSTS from '../data/posts.json';

export function PostInteract(props) {

    const [commentStateArray, setCommentStateArray] = useState([]);
    const [tagFilterState, setTagFilterState] = useState('');
    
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

    const displayedData = INITIAL_POSTS.filter((post) => {
    if (tagFilterState === "") {
        return post;
    }
    return post.tag.includes(tagFilterState);
    })

    const tagOptions = new Set();
    for (const postObj of INITIAL_POSTS) {
        for (const tag of postObj.tag) {
            tagOptions.add(tag);
        }
    }

    const postElemArr = displayedData.map((postObj) => {
        const commentElemArr = commentStateArray.filter((commentObj) => {
            return commentObj.postID == postObj.id
        }).map((commentObj) => {
            return(
                <div className="comment-flex-Horizontal" key={commentObj.timestamp}>
                    <p className="bold"><NavLink to={"/profile/"+commentObj.username}>{"@"+commentObj.username}</NavLink></p>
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
        <>
            <TagFilterForm tagFilterState={tagFilterState} setTagFilterState={setTagFilterState} tagOptions={tagOptions}/>
            <div className="posts">
                {postElemArr}
            </div>        
        </>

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

function TagFilterForm(props) {
    const { tagFilterState, setTagFilterState, tagOptions} = props;


    const handleFilterChange = (event) => {
        const whichChange = event.target.value;
        setTagFilterState(whichChange);
    }

    const optionElems = [...tagOptions].map((tag) => {
        return <option key={tag} value={tag}>{tag}</option>
    })

    const handleClick = (event) => {
        event.preventDefault();
        applyFilter(tagFilterState);
    }

    return (
        <div className="flex-Horizontal">
            <p className="bold">Fliter Tags:</p>
            <select id="tagSelect" value={tagFilterState} onChange={handleFilterChange}>
                <option value="">Select</option>
                {optionElems}
            </select>
        </div>
    )
}