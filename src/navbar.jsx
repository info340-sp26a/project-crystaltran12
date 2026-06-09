import { NavLink } from 'react-router';

function Navbar({title}) {
    return (
        <header>
            <div className="flex-Vertical">
                <h1>{title}</h1>
                <form>
                    <label htmlFor="search" className="bold">Search: </label>
                    <input type="text" placeholder="User and art search" />
                </form>
            </div>
            <nav>
                <NavLink to="/home">Home</NavLink>
                <NavLink to="/profile">Profile</NavLink>
                <NavLink to="/explore">Explore</NavLink>
                <NavLink to="/canvas">Create</NavLink>
                <NavLink to="/login">Log In</NavLink>
            </nav>
        </header>
    );
}

export default Navbar;