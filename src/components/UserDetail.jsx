import { useEffect, useState } from 'react';
import { useParams, NavLink } from "react-router";
import _ from "lodash";
import { getDatabase, update, ref, onValue} from "firebase/database" ;
import { getAuth, onAuthStateChanged } from "firebase/auth";
import RecentPosts from './RecentPosts.jsx';

import DEFAULT_USERS from '../data/users.json';
import DEFAULT_POSTS from '../data/posts.json';

export function UserDetail(props) {
    const urlParams = useParams();
    const userNameString = urlParams.userNameString;
    const [currentUser, setCurrentUser] = useState(null);
    const [usersArr, setUsersArr] = useState([]);
    const [postsArr, setPostsArr] = useState([]);

    useEffect(() => {
        const db = getDatabase();
        const postRef = ref(db, "posts");

        onValue(postRef, (snapshot) => {
            const data = snapshot.val();
            const dataKeys = Object.keys(data);
            const dataArray = dataKeys.map((key) => {
                return { firebaseKey: key, ...data[key]}
            })
            setPostsArr(dataArray);
        })
    }, [])

    useEffect(() => {
        const db = getDatabase();
        const userRef = ref(db, "users");

        onValue(userRef, (snapshot) => {
            const data = snapshot.val();
            const dataKeys = Object.keys(data);
            const dataArray = dataKeys.map((key) => {
                return { firebaseKey: key, ...data[key]}
            })
            setUsersArr(dataArray);
        })
    }, [])

    useEffect(() => {
        const auth = getAuth();
        return onAuthStateChanged(auth, setCurrentUser);
    }, []);

    const isCurrentUser = currentUser && currentUser.displayName == userNameString;

    let user = _.find(usersArr, {username: userNameString});

    if(!user) {
        const joinDate = new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });
        return (
            <>
                <div className="cover-section">
                    <div style={{height: "200px", backgroundColor: "rgb(244, 214, 237)"}} />
                </div>
                <AboutMe user={{bio: "No bio yet.", location: "Seattle, WA", joined: joinDate}} isCurrentUser={isCurrentUser} username={userNameString} />
            </>
        )
    }

    let posts = postsArr.filter((postObj) => {
        return postObj.username == user.username
    })

    return (
        <>
            <ProfileHeader user={user} isCurrentUser={isCurrentUser} />
            <AboutMe user={user} isCurrentUser={isCurrentUser} username={userNameString} />
            <RecentPosts posts={posts} />
        </>
    )
}

function ProfileHeader(props) {
    const user = props.user;
    const isCurrentUser = props.isCurrentUser;
    return (
        <div className="cover-section">
            <img src={"../img/cover.jpg"} alt="Cover photo of UW cherry blossoms" className="cover-photo" />
            <div className="profile-head">
                <div className="flex-Horizontal">
                    <img src={user.avatar} alt="Profile picture of user" className="small-profile" />
                    <div className="username">
                        <h2>{user.name}</h2>
                        <p>{user.username}</p>
                    </div>
                    {!isCurrentUser && <button style={{marginLeft: "auto"}}>Follow</button>}
                </div>
            </div>
        </div>
    );
}

function AboutMe(props) {
    let user = props.user
    const isCurrentUser = props.isCurrentUser;
    const username = props.username;
    const [editing, setEditing] = useState(false);
    const [bio, setBio] = useState(user.bio);
    const [location, setLocation] = useState(user.location);

    useEffect(() => {
        const db = getDatabase();
        onValue(ref(db, "profiles/" + username), (snapshot) => {
            const data = snapshot.val();
            if (!data) return;
            setBio(data.bio);
            setLocation(data.location);
        });
    }, [username]);

    const handleSave = () => {
        const db = getDatabase();
        const displayName = getAuth().currentUser.displayName;

        update(ref(db, "profiles/" + displayName), {bio, location});
        setEditing(false);
    }

    return (
        <section className="about-me">
            <div className="flex-Horizontal">
                <h2 className="bold">About Me</h2>
                <img src="../img/favicon-full.png" style={{width: "24px"}} />
                {isCurrentUser && <button className="edit-btn" style={{marginLeft: "auto"}} onClick={() => editing ? handleSave() : setEditing(true)}>
                    {editing ? "Save" : "Edit"}
                </button>}
            </div>
            {editing ? (
                <>
                    <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} />
                    <input value={location} onChange={(e) => setLocation(e.target.value)} />
                </>
            ) : (
                <>
                    <p style={{marginBottom: 0}}>{bio}</p>
                    <p style={{marginTop: 0}}>{location}</p>
                </>
            )}
            <p>Joined {new Date(user.joined).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
        </section>
    );
}
