import { PostInteract } from "./PostInteract.jsx"
import NavBar from "./Navbar.jsx"
export function ExplorePage(props) {
    const { currentUser } = props;
    return (
        <>
        <NavBar title="Explore" currentUser={currentUser}/>
        <PostInteract currentUser={currentUser}/>
        </>
        
    )
}