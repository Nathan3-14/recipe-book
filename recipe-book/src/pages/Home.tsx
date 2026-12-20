import { Link } from "react-router";
import type { State } from "../App";

export default function Home({state}: {state: State}) {
    console.log(state.userID);
    return <div className="home page">
        <h1>This is the home page</h1>
        <Link to="/recipes/watersoup">Test Recipe</Link>
    </div>
}