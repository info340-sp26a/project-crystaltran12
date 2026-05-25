import Navbar from "./Navbar";
import { Outlet } from "react-router";

export default function PetPage(props) {
    return (
        <div>
            <Navbar title="Profile"/>
            <Outlet/>
        </div>
    )
}