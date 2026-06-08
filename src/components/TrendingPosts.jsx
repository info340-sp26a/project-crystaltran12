import { useState, useEffect } from 'react';
import { getDatabase, ref, onValue } from 'firebase/database';
import { PostContent } from './PostInteract.jsx';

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

    const topPosts = sortedPosts.slice(0, 5);
    const postElements = [];
    for (const post of topPosts) {
        let likeCount = 0;
        if (likes[post.firebaseKey]) {
            likeCount = likes[post.firebaseKey].count;
        }

        let tagElems = [<p className="tag" key="none">None</p>];
        if (post.tag !== "") {
            tagElems = post.tag.split(",").map((tag) => {
                return (<p className="tag" key={tag}>{tag}</p>);
            });
        }

        postElements.push(
            <div key={post.firebaseKey} className="post">
                <PostContent post={post} tags={tagElems} />
                <p className="bold">{likeCount} likes</p>
            </div>
        );
    }

        return (
            <section>
            <h2 className="bold">Trending</h2>
            <div className="gallery">
                {postElements}
            </div>
            </section>
        )
}