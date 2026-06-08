import { useParams } from "react-router";
import { PostInteract } from "./PostInteract.jsx"
import NavBar from "./Navbar.jsx"
export function PostIndividual({ currentUser }) {
    const { postID } = useParams();
    return (
        <>
            <NavBar title="Post"/>
            <PostInteract
                currentUser={currentUser}
                individualPostID={postID}
            />
        </>
    );
}