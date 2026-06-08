import HeroBanner from './HeroBanner.jsx'
import Navbar from './Navbar.jsx'
import RecentPosts from './RecentPosts.jsx'
import { CommunityGallery } from './CommunityGallery.jsx'
import DEFAULT_POSTS from '../data/posts.json'

export function HomePage(props) {
    return (
        <>
            <Navbar title="PixelBoard"/>
            <HeroBanner/>
            <RecentPosts posts={DEFAULT_POSTS} />
            <CommunityGallery />
        </>
    )
}