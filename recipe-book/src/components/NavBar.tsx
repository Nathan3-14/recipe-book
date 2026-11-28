import { Outlet } from "react-router";
import "./NavBar.css"
// import GoToButton from "./GoToButton";
import { Link } from "react-router"

export default function NavBar() {
    return <>
        <div className="nav-bar">
            <Link to={"/"}>Home Page</Link>
            <Link to={"/recipes/"}>View Recipes</Link>
            <Link to={"/recipes/create"}>Create Recipe</Link>
        </div>
        <Outlet />
    </>
}