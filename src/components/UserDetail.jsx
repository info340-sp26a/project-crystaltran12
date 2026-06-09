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
    const [firebaseUser, setFirebaseUser] = useState(null);
    const [firebasePosts, setFirebasePosts] = useState([]); 

    useEffect(() => {
        const auth = getAuth();
        return onAuthStateChanged(auth, setCurrentUser);
    }, []);

    useEffect(() => {
        const db = getDatabase();
        const usersRef = ref(db, "users");
        onValue(usersRef, (snapshot) => {
            const data = snapshot.val();
            if (!data) return;
            const found = Object.values(data).find((users) => users.username == userNameString);
            if (found) setFirebaseUser(found);
        });
    }, [userNameString]);

    useEffect(() => {
        const db = getDatabase();
        const postsRef = ref(db, "posts");

        onValue(postsRef, (snapshot) => {
            const data = snapshot.val();
            if (!data) return;
            const dataKeys = Object.keys(data);
            const dataArray = dataKeys.map((key) => {
                return { firebaseKey: key, ...data[key] };
            });
            const userPosts = dataArray.filter(function(post) {
                return post.username == userNameString;
            }).sort(function(a, b) {
                return (b.timestamp || 0) - (a.timestamp || 0);
            }).slice(0, 6);
            setFirebasePosts(userPosts);
        });
    }, [userNameString]);

    const isCurrentUser = currentUser && currentUser.displayName == userNameString;

    let user = _.find(DEFAULT_USERS, {username: userNameString});

    if (!user) {
        if (!firebaseUser) return <div>Loading...</div>;
        return (
            <>
                <ProfileHeader key={userNameString} user={firebaseUser} isCurrentUser={isCurrentUser} />
                <AboutMe user={firebaseUser} isCurrentUser={isCurrentUser} username={userNameString} />
                <RecentPosts posts={firebasePosts} currentUser={currentUser?.displayName} />
            </>
        )
    }

    return (
        <>
            <ProfileHeader key={userNameString} user={user} isCurrentUser={isCurrentUser} />
            <AboutMe user={user} isCurrentUser={isCurrentUser} username={userNameString} />
            <RecentPosts posts={firebasePosts} currentUser={currentUser?.displayName} />
        </>
    )
}

function ProfileHeader(props) {
    const user = props.user;
    const isCurrentUser = props.isCurrentUser;
    const [profilePic, setProfilePic] = useState(user.avatar || user.profilePic);
    const [showEditMenu, setShowEditMenu] = useState(false);
    const [userPosts, setUserPosts] = useState([]);

    useEffect(() => {
    setProfilePic(user.avatar || user.profilePic);
    }, [user.avatar, user.profilePic]);

    useEffect(() => {
        const db = getDatabase();
        const postsRef = ref(db, "posts");
        onValue(postsRef, (snapshot) => {
            const data = snapshot.val();
            if (!data) return;
            const dataKeys = Object.keys(data);
            const dataArray = dataKeys.map((key) => {
                return { firebaseKey: key, ...data[key] };
            });
            const found = dataArray.filter(function(post) {
                return post.username == user.username;
            });
            setUserPosts(found);
        });
    }, [user.username]);

    function handlePickArt(src) {
        setProfilePic(src);
        setShowEditMenu(false);
        const uid = getAuth().currentUser?.uid;
        if (uid) update(ref(getDatabase(), "users/" + uid), {avatar: src, coverPhoto: src});
    }

    return (
        <div className="cover-section">
            <div style={{
                width: "100%",
                height: "500px",
                backgroundImage: `url(${user.coverPhoto && (user.coverPhoto.startsWith("http") || user.coverPhoto.startsWith("data:")) ? user.coverPhoto : "../" + (user.coverPhoto || "img/cover.jpg")})`,
                backgroundRepeat: "repeat-x",
                backgroundSize: "auto 100%",
                backgroundPosition: "-40px",
                borderRadius: "20px"
            }} />
            <div className="profile-head">
                <div className="flex-Horizontal">
                    <img src={profilePic} alt="Profile picture of user" className="small-profile" />
                    <div className="username">
                        <h2>{user.name}</h2>
                        <p>{user.username}</p>
                    </div>
                    {isCurrentUser && (
                        <div style={{marginLeft: "auto"}}>
                            <button className="edit-btn" onClick={() => setShowEditMenu(!showEditMenu)}>
                                {showEditMenu ? "Close" : "Edit Profile Picture"}
                            </button>
                            {showEditMenu && (
                                <div className="flex-Horizontal" style={{position: "absolute", background: "white", borderRadius: "10px", padding: "0.5rem", flexWrap: "wrap", maxWidth: "400px"}}>
                                    {userPosts.length === 0 && <p>No posts yet!</p>}
                                    {userPosts.map(function(post) {
                                        return (
                                            <img
                                                key={post.firebaseKey}
                                                src={post.src}
                                                alt={post.title}
                                                onClick={() => handlePickArt(post.src)}
                                                style={{width: "80px", height: "80px", objectFit: "cover", cursor: "pointer", margin: "4px", borderRadius: "8px"}}
                                            />
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}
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
        const usersRef = ref(db, "users");
        onValue(usersRef, (snapshot) => {
            const data = snapshot.val();
            if (!data) return;
            const found = Object.values(data).find((u) => u.username == username);
            if (found) {
                setBio(found.bio);
                setLocation(found.location);
            }
        });
    }, [username]);

    const handleSave = () => {
        const db = getDatabase();
        const uid = getAuth().currentUser.uid;
        update(ref(db, "users/" + uid), {bio, location});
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
