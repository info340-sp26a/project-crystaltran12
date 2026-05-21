import "./styles.css";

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
                <a href="index.html">Home</a>
                <a href="profile.html">Profile</a>
                <a href="post-interact.html">Explore</a>
                <a href="canvas.html">Create</a>
                <a href="login.html">Log In</a>
            </nav>
        </header>
    );
}

export default Navbar;