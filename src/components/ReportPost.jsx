import { useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { getDatabase, ref, set as firebaseSet, push as firebasePush, onValue } from 'firebase/database';

export function ReportPost(props) {
    const { post, reporter } = props;

    const [showReport, setShowReport] = useState(false);
    const [reportType, setReportType] = useState('');
    const [inputtedText, setInputtedText] = useState('');

    const handleClick = (event) => {
        setShowReport(true);
    }

    const handleClose = (event) => {
        setShowReport(false);
    }
    
    const handleSubmit = (event) => {
        event.preventDefault();
        makeReport(post, reportType, inputtedText);
        setInputtedText('');
        setReportType('');
        setShowReport(false);
    }

    const handleReportChange = (event) => {
        setReportType(event.target.value);
    }

    const handleTextChange = (event) => {
        const value = event.target.value;
        setInputtedText(value);
    }

    function makeReport(post, type, text) {
        const newReport = {
            object: "post",
            postID: post.key,
            postTitle: post.title,
            postCap: post.caption,
            poster: post.username,
            reporter: reporter,
            type: type,
            description: text,
            timestamp: Date.now()
        }

        const db = getDatabase();
        const reportRef = ref(db, "reports");
        firebasePush(reportRef, newReport);
    }

    return(
        <>
            <button className="report-button" onClick={handleClick}>Report</button>
            <Modal show={showReport} backdrop="static" keyboard={false}>
                <Modal.Header >
                    <Modal.Title>Report This Post</Modal.Title>
                    <button onClick={handleClose}>X</button>
                </Modal.Header>
                <Modal.Body>
                    <div>
                        <p className="bold">Report Type:</p>
                        <select id="reportSelect" value={reportType} onChange={handleReportChange}>
                            <option value="">Select</option>
                            <option value="harasment">Harassment</option>
                            <option value="bullying">Bullying</option>
                            <option value="violence">Violence</option>
                            <option value="spam">Spam</option>
                            <option value="scam">Scam</option>
                            <option value="other">Other</option>
                        </select>                        
                    </div>

                    <form onSubmit={handleSubmit} className="flex-Vertical">
                        <p className="bold">Description:</p>
                        <textarea placeholder="Write a description" onChange={handleTextChange} value={inputtedText}/>
                        <button>Submit</button>
                    </form>
                </Modal.Body>
            </Modal>        
        </>

    )
}