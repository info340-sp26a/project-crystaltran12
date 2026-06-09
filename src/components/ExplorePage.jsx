import { PostInteract } from "./PostInteract.jsx"
import NavBar from "./Navbar.jsx"
export function ExplorePage(props) {
    const { currentUser } = props;
    return (
        <main>
        <NavBar title="Explore" currentUser={currentUser}/>
        <PostInteract currentUser={currentUser}/>
        </main>
        
    )
}