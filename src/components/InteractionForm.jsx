import { useState } from "react";
import { Accordion } from "react-bootstrap";

export function InteractionForm(props) {
    const { comments, postObj, addComment } = props;

    const [inputtedText, setInputtedText] = useState('');

    const handleChange = (event) => {
        const value = event.target.value;
        setInputtedText(value);
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        addComment(postObj, inputtedText)
        setInputtedText('');
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="flex-Vertical">
                <button>Comment</button>
                <textarea type="comment" placeholder="Write a comment" onChange={handleChange} value={inputtedText}/>
            </form>
            <Accordion className="comments">
                <div className="flex-Horizontal">
                    <h3 className="bold">Comments</h3>
                    <Accordion.Header><img src="../img/favicon-full.png"/></Accordion.Header>
                </div>
                <Accordion.Body>{comments}</Accordion.Body>
            </Accordion>
        </>
    )
}