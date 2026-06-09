import React, { useState } from "react";
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { getDatabase, ref as firebaseRef, push as firebasePush } from 'firebase/database';
import { getApp } from 'firebase/app';
import { getAuth } from "firebase/auth";


export function Canvas(props) {
	const rows = props.rows;
	const cols = props.cols;
	const size = props.size;

	
	const handleMouseDown = function(r, c) {
		setIsMouseDown(true);
		paint(r, c);
	};

	const handleMouseUp = function() {
		setIsMouseDown(false);
	};

	const handleMouseEnter = function(r, c) {
		if (click) {
			paint(r, c);
		}
		
	};

	const [grid, setGrid] = useState(function() {
		return PixelGrid(rows, cols, props.bgcolor);
	});

	const [color, setColor] = useState(props.drawcolor);
	const [click, setIsMouseDown] = useState(false);
	const [undos, setUndo] = useState([]);

	const [title, setTitle] = useState("");
	const [caption, setCaption] = useState("");
	const [tag, setTag] = useState("");

	const [alertMessage, setAlertMessage] = useState("");



	function colorChange(event) {
    	setColor(event.target.value);
  	}

	function clearCanvas(event) {
		setGrid(PixelGrid(rows, cols, props.bgcolor));
	}

	function clearInputs() {
		setTitle("");
		setCaption("");
		setTag("");
	}
	function paint(r, c) {
		setAlertMessage("")
		setUndo(function(undo) {
        	return [...undo, grid];
    	});
		setGrid(function (prev) {
			return prev.map(function (row, rowSelect) {
				return row.map(function (cell, colorSelect) {
					if (rowSelect === r && colorSelect === c) {
						return color;
					} else {
						return cell; 
					}
				});
			});
		});
	}

	function undo() {
		setUndo(function(undo) {
			if (undo.length === 0) {
				return undo;
			}

			setGrid(undo[undo.length - 1]);
			
			return undo.slice(0, undo.length - 1);
		});
	}

	function isCanvasEmpty() {
		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				if (grid[r][c] !== props.bgcolor) {
					return false;
				}
			}
		}
		return true;
	}








	function exportImage() {
		const canvas = document.createElement("canvas");
			canvas.width = cols * size;
			canvas.height = rows * size;
		const ctx = canvas.getContext("2d");

		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				ctx.fillStyle = grid[r][c];
				ctx.fillRect(c * size, r * size, size, size);
			}
		}
		
		const imageFile = document.createElement("a");
		imageFile.download = "canvas.png";
		imageFile.href = canvas.toDataURL("image/png");
		imageFile.click();
		return canvas;
 	}

	const uploadImage = async function (title, caption, tag) {

		if(isCanvasEmpty()){
			setAlertMessage("Your canvas is empty, please draw something before posting!");
        	return;
		}
		else if (title === "") {
			setAlertMessage("Please fill out the title before posting!");
        	return;
		}else if(caption === ""){
			setAlertMessage("Please fill out the caption before posting!");
        	return;
		}
		
		setAlertMessage("Uploading...");
		
		exportImage().toBlob(
			async function (image) {
				try{
					const user = getAuth().currentUser;

					if (!user) {
						setAlertMessage("You must be logged in to post artwork.");
						return;
					}

					const username = user.displayName;
					const timestamp = Date.now();
					const key = username+"_"+timestamp;
					const tags = tag.replace(/\s+/g, "");

					const storage = getStorage(getApp(), "gs://info340-media.firebasestorage.app");
					const imageRef = storageRef(storage, "group-ab7/posts/"+key+".png");

					

					await uploadBytes(imageRef, image);
					const url = await getDownloadURL(imageRef);

					const newPost = {
						"username": username || "Anon",
						"key": key,
						"title": title || "Untitled",
						"caption": caption || "Caption",
						"src": url,
						"tag": tags || "",
						"timestamp": timestamp
					}

					const db = getDatabase();

					const allPostsRef = firebaseRef(db, "posts")
					firebasePush(allPostsRef, newPost);
					clearCanvas();
					clearInputs();

					setAlertMessage("Successfully posted!");
				} catch(error){
					setAlertMessage("Upload failed. Please try again or check your connection.");
				}
		}, "image/png");
		
	}



	

	function renderCell(r, c, color) {
		return (
			<div
				key={r + "-" + c}
				onMouseDown={function () {
					handleMouseDown(r, c);
				}}
				onMouseEnter={function () {
					handleMouseEnter(r, c);
				}}
				className="grid-cell"
				style={{
					width: size,
					height: size,
					backgroundColor: color
				}}
			/>
		);
	}

	function renderRow(row, r) {
		return row.map(function (color, c) {
			return renderCell(r, c, color);
		});
	}

	function renderGrid() {
		return grid.map(function (row, r) {
			return renderRow(row, r);
		});
	}









	return (
		<div style={{ userSelect: "none" }} 
			onMouseLeave={handleMouseUp} 
			onMouseUp={handleMouseUp}
		>
			<div>
				<input
					type="color"
					value={color}
					onChange={colorChange}>

				</input>

				<button className="hero-btn"
					onClick={undo}>

					Undo
				</button>

				<button className="hero-btn"
					onClick={clearCanvas}>

					Clear Canvas
				</button>

				<button className="hero-btn"
					onClick={function () {
						uploadImage(title, caption, tag);
					}}>

					Post Artwork
				</button>

				
			</div>






		<div style={{
			display: "grid",
			gridTemplateColumns: "repeat(" + cols + ", " + size + "px)"
		}}>
			{renderGrid()}
		</div>

		<label htmlFor="title-input">Title: </label>
		<input
			id="title-input"
			type="text"
			placeholder="Title"
			value={title}
			onChange={
				function handleTitleChange(event) {
					setTitle(event.target.value);
				}}
		/>
		<label htmlFor="caption-input"> Caption: </label>
		<input
			id="caption-input"
			type="text"
			placeholder="Caption"
			value={caption}
			onChange={
				function handleTitleChange(event) {
					setCaption(event.target.value);
				}}
		/>
		<label htmlFor="tags-input"> Tags: </label>
		<input
			id="tags-input"
			type="text"
			placeholder="Tags"
			value={tag}
			onChange={
				function handleTitleChange(event) {
					setTag(event.target.value);
				}}
		/>
		<p>{alertMessage}</p>

		</div>
	);
}



function PixelGrid(rows, cols, color) {
	let pixelGrid = [];

	for (let r = 0; r < rows; r++) {
 		let pixelRow = [];

		for (let c = 0; c < cols; c++) {
			pixelRow.push(color);
		}
		pixelGrid.push(pixelRow);
	}
  return pixelGrid;
}