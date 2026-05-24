import { NavLink } from 'react-router';

function Navbar({title}) {
    return (
        <header>
            <div className="flex-Verticle">
                <h1>{title}</h1>
                <form>
                    <label htmlFor="search" className="bold">Search: </label>
                    <input type="text" placeholder="User and art search" />
                </form>
            </div>    
            <nav>
                <NavLink to="/home" className="bold">Home</NavLink>
                <NavLink to="/profile" className="bold">Profile</NavLink>
                <NavLink to="/explore" className="bold">Explore</NavLink>
                <NavLink to="/canvas" className="bold">Create</NavLink>
                <NavLink to="/login" className="bold">Log In</NavLink>
            </nav>
        </header>
    );
}

export default Navbar;