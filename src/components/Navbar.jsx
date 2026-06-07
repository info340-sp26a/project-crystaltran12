import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { Dropdown } from 'react-bootstrap';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';

import DEFAULT_USERS from '../data/users.json';
import INITIAL_POSTS from '../data/posts.json';

function Navbar({title}) {
    const [searchState, setSearchState] = useState('');
    const [currentUser, setCurrentUser] = useState(null);
    const navigate = useNavigate();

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

    const userSearchButtons = DEFAULT_USERS.filter((search) => {
        if(searchState === "") {
            return search;
        }
        return search.username.toLowerCase().includes(searchState.toLowerCase());
    }).map((userObj) => {
        return (
            <Dropdown.Item className="flex-Horizontal" key={userObj.username} name={"/profile/"+userObj.username} onClick={handleClick}>
                <p className='bold'>user</p>
                : @{userObj.username}
            </Dropdown.Item>
        )
    })

    const postSearchButtons = INITIAL_POSTS.filter((search) => {
        if(searchState === "") {
            return search;
        }
        return search.title.toLowerCase().includes(searchState.toLowerCase());
    }).map((postObj) => {
        return (
            <Dropdown.Item className="flex-Horizontal" key={postObj.id} name={"/post/"+postObj.id} onClick={handleClick}>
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
