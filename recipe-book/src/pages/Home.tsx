import { Link } from "react-router";

const LightBlue = {
    backgroundColour: "#82b4e3",
    textColour: "#ffffff",
    linkColour: "#2a5a5a",
    secondaryColour: "#91c0d8",
    secondaryTextColour: "#ffffff",
    tokenBackgroundColour: "#67aacb",
    tokenTextColour: "#ffffff"
}

export default function Home() {
    return <>
        <h1>This is the home page</h1>
        <Link to="/recipes/test">Test Recipe</Link>
    </>
}