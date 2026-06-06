import { PostInteract } from "./PostInteract.jsx"
import NavBar from "./Navbar.jsx"
export function ExplorePage(props) {
    const { currentUser } = props;
    return (
        <>
        <NavBar title="Explore"/>
        <PostInteract currentUser={currentUser}/>
        </>
        
    )
}