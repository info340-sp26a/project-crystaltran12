import { Canvas } from "./Canvas.jsx"
import Navbar from "./Navbar.jsx"

export function CanvasPage(props) {
    return (
        <main>
            <Navbar title="Canvas" currentUser={props.currentUser} />
            <div>
                <Canvas rows={14} cols={14} size={35} bgcolor={"white"} drawcolor={"#483135"}/>
            </div>
        </main>
    )
}