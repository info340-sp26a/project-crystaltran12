import React, { useState } from "react";
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { getDatabase, ref as firebaseRef, push as firebasePush } from 'firebase/database';
import { getApp } from 'firebase/app';
import { getAuth } from "firebase/auth";
import { CanvasExport } from './CanvasExport.jsx';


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





	function colorChange(event) {
    	setColor(event.target.value);
  	}

	function clearCanvas(event) {
		setGrid(PixelGrid(rows, cols, props.bgcolor));
	}

	function paint(r, c) {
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

		exportImage().toBlob(
			async function (image) {
			const user = getAuth().currentUser;

			const username = user.displayName;
			const timestamp = Date.now();
			const key = username+"_"+timestamp;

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
				"tag": tag || "",
				"timestamp": timestamp
			}



			const db = getDatabase();

			const allPostsRef = firebaseRef(db, "posts")
			firebasePush(allPostsRef, newPost);
			clearCanvas();


		}, "image/png");
		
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
					onChange={function (event) {
						colorChange(event);
					}}>

				</input>

				<button className="hero-btn"
					onClick={function () {
						undo();
					}}>

					Undo
				</button>

				<button className="hero-btn"
					onClick={function () {
						exportImage();
					}}>

					Export PNG
				</button>

				<button className="hero-btn"
					onClick={function () {
						clearCanvas();
					}}>

					Clear Canvas
				</button>

				<button className="hero-btn"
					onClick={function () {
						uploadImage();
					}}>

					Post Artwork
				</button>

				
			</div>






		<div style={{
			display: "grid",
			gridTemplateColumns: "repeat(" + cols + ", " + size + "px)"
		}}>

		{grid.map(function (row, r) {

			return row.map(function (color, c) {

				return (
					<div key={r + "-" + c}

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
			});
		})}

		</div>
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