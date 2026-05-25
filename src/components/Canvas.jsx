import React, { useState } from "react";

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
		return PixelGrid(rows, cols);
	});

	const [color, setColor] = useState(props.color);
	const [click, setIsMouseDown] = useState(false);





	
	function colorChange(event) {
    	setColor(event.target.value);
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





	return (
		<div style={{ userSelect: "none" }} 
			onMouseLeave={handleMouseUp} 
			onMouseUp={handleMouseUp}
		>

		<div style={{ marginBottom: "10px" }}>
        	<input
         		type="color"
        		value={color}
				onChange={function (event) {
           		colorChange(event);
         	 }}/>
     	</div>
		
		<div style={{
			display: "grid",
			gridTemplateColumns: "repeat(" + cols + ", " + size + "px)"
		}}>


		{grid.map(function (row, r) {

			return row.map(function (color, c) {

				return (
					<div key={String(r) + "-" + String(c)}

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

	Array.from({ length: rows }).forEach(function (_, r) {
		let pixelRow = [];

			Array.from({ length: cols }).forEach(function (_, c) {
				pixelRow.push(color);
			});

		pixelGrid.push(pixelRow);
	});

  return pixelGrid;
}