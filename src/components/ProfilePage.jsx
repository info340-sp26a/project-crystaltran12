import Navbar from "./Navbar";
import { Outlet } from "react-router";

export default function NavBar(props) {
    return (
        <main>
            <Navbar title="Profile"/>
            <Outlet/>
        </main>
    )
}