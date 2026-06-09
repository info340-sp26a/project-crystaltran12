import { PostInteract } from "./PostInteract.jsx"
import NavBar from "./Navbar.jsx"
export function ExplorePage(props) {
    const { currentUser } = props;
    return (
        <main>
        <NavBar title="Explore"/>
        <PostInteract currentUser={currentUser}/>
        </main>
        
    )
}