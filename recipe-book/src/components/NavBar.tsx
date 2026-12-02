import { Outlet } from "react-router";
import "./NavBar.css"
// import GoToButton from "./GoToButton";
import { Link } from "react-router"
import type { State } from "../App";

export default function NavBar({state}: {state: State}) {
    return <>
        <div className="nav-bar">
            <Link to={"/"} className="nav-button">Home Page</Link>
            <Link to={"/recipes/"} className="nav-button">View Recipes</Link>
            <Link to={"/recipes/create"} className="nav-button">Create Recipe</Link>
            <p></p>
            {state.userID == "-1" ? <Link to={"/login"} className="nav-button">Login</Link> : <a href="/account" id="username"><br />{state.username}</a>}
        </div>
        <Outlet />
    </>
}