// TODO: Implement TrendingPosts in explore page
// Will work by tracking likes in posts.json and incrementing
// when someone clicks on the like button in the explore
// page. (Create new NavLink for trending?)

import { useState, useEffect } from 'react';
import { getDatabase, ref, onValue } from 'firebase/database';
import NavBar from './Navbar.jsx';

export function TrendingPosts(props) {
    const { currentUser } = props;
    const [posts, setPosts] = useState([]);
    const [likes, setLikes] = useState({});

    useEffect(() => {
        const db = getDatabase();
        onValue(ref(db, "posts"), (snapshot) => {
            const data = snapshot.val();
            const postArray = [];
            for (const key in data) {
                const post = data[key];
                post.firebaseKey = key;
                postArray.push(post);
            }
            setPosts(postArray);
        })
    
        onValue(ref(db, "likes"), (snapshot) => {
            const data = snapshot.val();
            setLikes(data || {});
        })
    }, []);

    const sortedPosts = [...posts];
    sortedPosts.sort((postA, postB) => {
        let countA = 0;
        if (likes[postA.firebaseKey]) {
            countA = likes[postA.firebaseKey].count;
        }

        let countB = 0;
        if (likes[postB.firebaseKey]) {
            countB = likes[postB.firebaseKey].count;
        }

        return countB - countA;
    })

    const postElements = [];
    for (const post of sortedPosts) {
        let likeCount = 0;
        if (likes[post.firebaseKey]) {
            likeCount = likes[post.firebaseKey].count;
        }

        postElements.push(
            <p key={post.firebaseKey}>
                {post.title} - {likeCount} likes
            </p>
        );
    }

        return (
            <>
            <NavBar title="Trending" />
            {postElements}
            </>
        )
}