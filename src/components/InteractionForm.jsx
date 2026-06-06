import { useState } from "react";
import { useNavigate } from "react-router";
import { Accordion, Modal } from "react-bootstrap";
import badWords from "profane-words";

export function InteractionForm(props) {
    const { comments, postObj, addComment, currentUser } = props;

    const [inputtedText, setInputtedText] = useState('');
    const [likeState, setLikeState] = useState(0);
    const [showWarning, setShowWarning] = useState(false);
    const [showLoginWarning, setShowLoginWarning] = useState(false);

    const navigate = useNavigate();

    const handleChange = (event) => {
        const value = event.target.value;
        setInputtedText(value);
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        const containsBadWord = badWords.some((word) => {
            return inputtedText.toLowerCase().includes(word)
        });


        if (containsBadWord) {
            setShowWarning(true);
        } else if (currentUser === '') {
            setShowLoginWarning(true);
        } else {
            addComment(postObj, inputtedText)            
        }

  
        setInputtedText('');
    }

    const handleClick = (event) => {
        if (currentUser === '') {
            setShowLoginWarning(true)
        } else{
            setLikeState(likeState + 1);
        }
    }

    const handleWarningClose = (event) => {
        setShowWarning(false);
    }

    const handleLoginWarningClose = (event) => {
        setShowLoginWarning(false);
    }

    const handleLoginClick = (event) => {
        setShowLoginWarning(false);
        navigate("/login");
    }

    return (
        <>
            <div className="comment-flex-Horizontal post-artifact">

                <form onSubmit={handleSubmit} className="flex-Vertical">
                    <button>Comment</button>
                    <textarea placeholder="Write a comment" onChange={handleChange} value={inputtedText}/>
                </form>
                <button onClick={handleClick} className="like"><img src="../img/like.png"/>{likeState}</button>              
            </div>

            <Modal show={showLoginWarning} backdrop="static" keyboard={false}>
                <Modal.Header >
                    <Modal.Title>Warning: Action Cannot Complete</Modal.Title>
                    <button onClick={handleLoginWarningClose}>X</button>
                </Modal.Header>
                <Modal.Body>
                    Please login or sign up to like and comment on posts
                </Modal.Body>
                <Modal.Footer>
                    <button onClick={handleLoginClick}>Login</button>
                </Modal.Footer>
            </Modal>      

            <Modal show={showWarning} backdrop="static" keyboard={false}>
                <Modal.Header >
                    <Modal.Title>Warning: Message Cannot Send</Modal.Title>
                    <button onClick={handleWarningClose}>X</button>
                </Modal.Header>
                <Modal.Body>
                    Your comment does not support community guidlines
                </Modal.Body>
            </Modal>
            
            <Accordion className="post-artifact">
                <div className="flex-Horizontal">
                    <h3 className="bold">Comments</h3>
                    <Accordion.Header><img src="../img/favicon-full.png"/></Accordion.Header>
                </div>
                <Accordion.Body>{comments}</Accordion.Body>
            </Accordion>
        </>
    )
}