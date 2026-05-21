import React from 'react';

export function Canvas(props){
	return(
		<div>
		{props.pixelGrid.map(
		function(pixelGrid){
			return <PixelRow key={pixelGrid.index} pixelArray={pixelGrid.pixelGrid} size={pixelGrid.size}/>;
		}
	)}
	</div>
	);
}

export function PixelRow(props){
	return(
		<div>
				{
				
				props.pixelArray.map(
					function(pixel){
						console.log(<Pixel key={pixel.key} pixelData={pixel} size={pixel.size}/>);
						return <Pixel key={pixel.key} pixelData={pixel} size={pixel.size}/>;
					}
				)
				}
				{/*
				<Pixel />
				<Pixel />
				<Pixel />*/
				}
		</div>
	);
}

// Pixel arguments are Size and Color
export function Pixel(props){
	const color = props.pixelData.color;
	const size = props.size;

	const handleClick = function(event){
		if (color == "black"){
			color == "white";
		}else{
			color == "black";
		}
	}
		
	return(
		<div className='d-inline-block' height={size+"px"} width={size+"px"} background-color={color}/>
		//<div className='d-inline-block' display={"block"} height={"20px"} width={"20px"} background-color={"blue"}></div>
	);
	
}