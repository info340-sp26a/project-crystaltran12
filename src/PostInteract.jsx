export function PostInteract(props) {
    return (
        <>
            <PostHeader/>
            

        </>
    )
}

function PostHeader(props) {
    const {name, username} = props;
    return(
        <div className="pannel">
            <img src={"img/"+username+".png"} alt={"Profile picture of "+name} className="small-profile"/>
            <div className={username}>
                <h2>{}</h2>
                <a href="profile.html">{"@"+username}</a>
            </div>
        </div>
    )
}

function PostContent(props) {
    const {title, caption, name, username, post}
    return (
        <div className="posts">
            <div className="post">
                <h2 className="bold">{title}</h2>
                <p>{caption}</p>
                <img src={"img/"+post+".png"} alt={"pixel art of "+title} className="left-rotate"/>
                <InteractionForm/>
            </div>
        </div>
    )
}

/*
function InteractionForm(props) {
    const handleClick = (event) => {
        event.preventDefault();
        console.log("Clicked Post");
    }
    return (
        <>
            <div className="pannel">
                <p className="bold">5</p>
                <button>Like</button>
                <p className="bold">1</p>
                <button>Comment</button>
            </div>
            <form>
                <input type="comment" placeholder="Write a comment">
            </form>
            <div class="comments">
                <h3 class="bold">Comments</h3>
                <p>"Why is it sideways?"</p>
            </div>
        </>
    )
}
*/