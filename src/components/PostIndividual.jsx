import { useParams } from "react-router";
import { PostInteract } from "./PostInteract.jsx"
import NavBar from "./Navbar.jsx"

export function PostIndividual(props) {
    const { currentUser } = props;
    const postID = useParams().postID;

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