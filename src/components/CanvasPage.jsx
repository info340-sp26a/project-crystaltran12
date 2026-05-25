import { Canvas } from "./Canvas.jsx"
import Navbar from "./Navbar.jsx"

export function CanvasPage(props) {
    return (
        <>
            <Navbar title="Canvas"/>
            <div>
                <Canvas rows={11} cols={11} size={30} color={"#483135"}/>
            </div>
        </>
    )
}