import type { State } from "../App";

export default function RecipeList({state}: {state: State}) {
    console.log(state.userID);
    return <div className="recipe-list page">
        <h1>This is the recipe list</h1>
    </div>
}