import { useState, useEffect } from 'react'
import { getDatabase, ref, onValue } from 'firebase/database'
import HeroBanner from './HeroBanner.jsx'
import Navbar from './Navbar.jsx'
import RecentPosts from './RecentPosts.jsx'
import { CommunityGallery } from './CommunityGallery.jsx'
import { TrendingPosts } from './TrendingPosts.jsx'

export function HomePage(props) {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const db = getDatabase();
        const unsubscribe = onValue(ref(db, "posts"), (snapshot) => {
            const data = snapshot.val();
            const postArray = [];
            for (const key in data) {
                const post = data[key];
                post.firebaseKey = key;
                postArray.push(post);
            }
            setPosts(postArray);
        });
        return unsubscribe;
    }, []);

    return (
        <main>
            <Navbar title="PixelBoard" currentUser={props.currentUser} />
            <HeroBanner/>
            <TrendingPosts />
            <RecentPosts posts={posts} limit={5} />
            <CommunityGallery posts={posts} />
        </main>
    )
}
