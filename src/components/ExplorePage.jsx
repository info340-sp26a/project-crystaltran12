import { PostInteract } from "./PostInteract.jsx"
import { TrendingPosts } from "./TrendingPosts.jsx"
import NavBar from "./Navbar.jsx"
export function ExplorePage(props) {
    const { currentUser } = props;
    return (
        <>
        <NavBar title="Explore"/>
        <TrendingPosts currentUser={currentUser}/>
        <PostInteract currentUser={currentUser}/>
        </>
        
    )
}