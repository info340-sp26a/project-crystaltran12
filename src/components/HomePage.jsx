import HeroBanner from './HeroBanner.jsx'
import Navbar from './navbar.jsx'
import { RecentPosts } from './RecentPosts.jsx'
import { CommunityGallery } from './CommunityGallery.jsx'
import DEFAULT_POSTS from '../data/posts.json'

export function HomePage(props) {
    return (
        <>
            <Navbar title="Home"/>
            <HeroBanner/>
            <RecentPosts posts={DEFAULT_POSTS} />
            <CommunityGallery />
        </>
    )
}