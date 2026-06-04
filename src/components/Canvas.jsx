import React, { useState } from "react";
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getDatabase, ref as firebaseRef, push as firebasePush } from 'firebase/database';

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






	function colorChange(event) {
    	setColor(event.target.value);
  	}

	function clearCanvas(event) {
		setGrid(PixelGrid(rows, cols, props.bgcolor));
	}

	function paint(r, c) {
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
		
		const link = document.createElement("a");
		link.download = "canvas.png";
		link.href = canvas.toDataURL("image/png");
		link.click();
		return link;
 	}


	const uploadImage = async (link) => {
		const storage = getStorage();
		const imageRef = storageRef(storage, "posts/art.png");

		await uploadBytes(imageRef, link);
		const url = await getDownloadURL(imageRef); // pass to 'url' in post function

	}
	
	const post = (username, title, caption, url) => {
		const newPost = {
			"username": username,
			"title": title,
			"caption": caption,
			"src": url
		}
		const db = getDatabase();

		const allPostsRef = firebaseRef(db, "posts")
		firebasePush(allPostsRef, newPost);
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
						uploadImage(exportImage);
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

						style={{
							width: size,
							height: size,
							backgroundColor: color,
							boxSizing: "border-box",
							border: "1px solid #eee"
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