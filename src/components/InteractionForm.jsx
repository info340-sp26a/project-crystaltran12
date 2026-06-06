import { useState } from "react";
import { Accordion, Modal } from "react-bootstrap";
import badWords from "profane-words";

export function InteractionForm(props) {
    const { comments, postObj, addComment } = props;

    const [inputtedText, setInputtedText] = useState('');
    const [likeState, setLikeState] = useState(0);
    const [showWarning, setShowWarning] = useState(false);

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
        } else {
            addComment(postObj, inputtedText)            
        }

  
        setInputtedText('');
    }

    const handleClick = (event) => {
        setLikeState(likeState + 1);
    }

    const handleClose = (event) => {
        setShowWarning(false);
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

            <Modal show={showWarning} backdrop="static" keyboard={false}>
                <Modal.Header >
                    <Modal.Title>Warning: Message Cannot Send</Modal.Title>
                    <button onClick={handleClose}>X</button>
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