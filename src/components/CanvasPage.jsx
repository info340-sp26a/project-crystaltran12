import { Canvas } from "./Canvas.jsx"

export function CanvasPage(props) {
    return (
        <div>
        	<Canvas rows={11} cols={11} size={30}/>
        </div>
    )
}