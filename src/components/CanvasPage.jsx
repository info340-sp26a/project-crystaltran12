import { Canvas } from "./Canvas.jsx"
import Navbar from "./Navbar.jsx"

export function CanvasPage(props) {
    return (
        <>
            <Navbar title="Canvas"/>
            <div>
                <Canvas rows={10} cols={10} size={30} bgcolor={"white"} drawcolor={"#483135"}/>
            </div>
        </>
    )
}