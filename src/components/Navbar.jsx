import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { getDatabase, ref, set as firebaseSet, push as firebasePush, onValue } from 'firebase/database';
import { Dropdown } from 'react-bootstrap';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';

import DEFAULT_USERS from '../data/users.json';
import INITIAL_POSTS from '../data/posts.json';

function Navbar({title}) {
    const [usersArr, setUsersArr] = useState([]);
    const [postsArr, setPostsArr] = useState([]);
    const [searchState, setSearchState] = useState('');
    const [currentUser, setCurrentUser] = useState(null);
    const navigate = useNavigate();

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
        onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
        });
    }, []);

    const handleChange = (event) => {
        const value = event.target.value;
        setSearchState(value);
    }

    const handleClick = (event) => {
        const path = event.currentTarget.name;
        navigate(path);
    }

    const handleLogout = () => {
        const auth = getAuth();
        signOut(auth).then(() => navigate("/home"));
    }

    const userSearchButtons = usersArr.filter((search) => {
        if(searchState === "") {
            return search;
        }
        return search.username.toLowerCase().includes(searchState.toLowerCase());
    }).map((userObj) => {
        return (
            <Dropdown.Item className="flex-Horizontal" key={userObj.uid} name={"/profile/"+userObj.username} onClick={handleClick}>
                <p className='bold'>user</p>
                : @{userObj.username}
            </Dropdown.Item>
        )
    })

    const postSearchButtons = postsArr.filter((search) => {
        if(searchState === "") {
            return search;
        }
        return search.title.toLowerCase().includes(searchState.toLowerCase());
    }).map((postObj) => {
        return (
            <Dropdown.Item className="flex-Horizontal" key={postObj.key} name={"/post/"+postObj.key} onClick={handleClick}>
                <p className='bold'>post</p>
                : {postObj.title}
            </Dropdown.Item>
        )
    })

    let authLink = <NavLink to="/login">Log In</NavLink>;
    if (currentUser) {
        authLink = <button onClick={handleLogout}>Log Out</button>;
    }

    return (
        <header>
                <h1>{title}</h1>
                <form>
                    
                    <Dropdown autoClose={true}>
                        <Dropdown.Toggle>
                            <label htmlFor="search" className="bold">Search: </label>
                            <input type="text" value={searchState} onChange={handleChange} placeholder="User and art search" />
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="flex-Vertical">
                            {userSearchButtons}
                            {postSearchButtons}
                        </Dropdown.Menu>
                    </Dropdown>
                </form>
            <nav>
                <NavLink to="/home">Home</NavLink>
                <NavLink to={currentUser ? "/profile/" + currentUser.displayName : "/profile/janedoe"}>Profile</NavLink>
                <NavLink to="/explore">Explore</NavLink>
                <NavLink to="/canvas">Create</NavLink>
                {authLink}
            </nav>
        </header>
    );
}

export default Navbar;
