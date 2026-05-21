
const userInfo = [{name:"Jane Doe", username:"janedoe", profile:"profile_pic", posts:[{title:"Dino", caption:"My first pixel art", post:"dino-pixel"}, {title:"Falling Dino", caption:"My second pixel art", post:"dino-pixel"}, {title:"UpsideDown Dino", caption:"My third pixel art", post:"dino-pixel"}, {title:"Laying Dino", caption:"My fourth pixel art", post:"dino-pixel"}]},
{name:"Angela", username:"nguyenka", profile:"profile_pic", posts: [{title:"Lucky block", caption:"An extremely lucky block", post:"lucky-block"}]},
{name:"Max", username:"mbange", profile:"smiley", posts: [{username:"mbange", title:"Smiley!!", caption:"The epitome of happiness", post:"smiley"}]}]

export function PostInteract(props) {
    const userPostsArr = userInfo.map((userPostObj) => {
        let postElemArr = userPostObj.posts.map((postObj) => {
            return <PostContent title={postObj.title} caption={postObj.caption} post={postObj.post}/>
        })
        return (
            <section>
                <PostHeader name={userPostObj.name} username={userPostObj.username} profile={userPostObj.profile} />
                <div className="posts">
                    {postElemArr}
                </div>
            </section>
        )
    })

    return (
        <>
            {userPostsArr}
        </>
    )
}

function PostHeader(props) {
    const {name, username, profile} = props;
    return(
        <div className="pannel">
            <img src={"../draft-1/img/"+profile+".png"} alt={"Profile picture of "+name} className="small-profile"/>
            <div className="username">
                <h2>{}</h2>
                <a href="profile.html">{"@"+username}</a>
            </div>
        </div>
    )
}

function PostContent(props) {
    const {title, caption, post} = props
    return (
        <div className="posts">
            <div className="post">
                <h2 className="bold">{title}</h2>
                <p>{caption}</p>
                <img src={"../draft-1/img/"+post+".png"} alt={"pixel art of "+title}/>
                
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