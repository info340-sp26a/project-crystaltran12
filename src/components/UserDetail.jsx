import { useState } from 'react';
import { useParams, NavLink } from "react-router";
import _ from "lodash";
import { Accordion } from "react-bootstrap";
import RecentPosts from './RecentPosts.jsx';

import DEFAULT_USERS from '../data/users.json';
import DEFAULT_POSTS from '../data/posts.json';

export function UserDetail(props) {
    const urlParams = useParams();
    const userNameString = urlParams.userNameString;

    let user = _.find(DEFAULT_USERS, {username: userNameString});

    if(!user) return <h2>No user specified</h2>
    
    let posts = DEFAULT_POSTS.filter((postObj) => {
        return postObj.username == user.username
    })

    return (
        <>
            <ProfileHeader user={user} />
            <AboutMe user={user} />
            <RecentPosts posts={posts} />
        </>
    )
}

function ProfileHeader(props) {
    let user = props.user;

    return (
        <div className="cover-section">
            <img src={"../"+user.coverPhoto} alt="Cover photo of UW cherry blossoms" className="cover-photo" />
            <div className="profile-head">
                <div className="flex-Horizontal">
                    <img src={"../"+user.profilePic} alt="Profile picture of user" className="small-profile" /> 
                    <div className="username">
                        <h2>{user.name}</h2>
                        <p>{user.username} <button>Follow</button></p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function AboutMe(props) {
    let user = props.user
    const [editing, setEditing] = useState(false);
    const [bio, setBio] = useState(user.bio);

    return (
        <section className="about-me">
            <Accordion>
                <div className="flex-Horizontal">
                    <h2 className="bold">About Me</h2>
                    <button className="btn-btn" onClick={() => setEditing(!editing)}>
                        {editing ? "Save" : "Edit"}
                    </button>
                    <Accordion.Header><img src="../img/favicon-full.png"/></Accordion.Header>
                </div>
                <Accordion.Body>
                    {editing ? (
                        <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} />
                    ) : (
                        <p>{bio}</p>
                    )}
                    <p>{user.location}</p>
                    <p>Joined {user.joined}</p>  
                </Accordion.Body>
            </Accordion>
        </section>
    );
}




// function RecentPosts(props) {
//     let posts = props.posts

//     let postCards = posts.map(function(post) {
//         return (
//             <div key={post.id} className="post">
//                 <img src={"../"+post.src} alt={post.caption} className={post.class} />
//                 <p>{post.title}</p>
//             </div>
//         );
//     });

//     return (
//         <section>
//             <Accordion>
//                 <div className="flex-Horizontal">
//                    <h2 className="bold"><NavLink to="/explore">Recent Posts</NavLink></h2>
//                    <Accordion.Header><img src="../img/favicon-full.png"/></Accordion.Header>
//                 </div>
//                 <Accordion.Body className="posts">
//                     {postCards}
//                 </Accordion.Body>                
//             </Accordion>
//         </section>
//     );
// }
