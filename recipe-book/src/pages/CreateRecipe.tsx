import type { State } from "../App";
import { commit, type Ingredient } from "../funcs";

export default function CreateRecipe({state}: {state: State}) {
    const createRecipe = (recipeID: string, recipeName: string, ingredients: Ingredient[], steps: string[]) => {
        commit(
            `${state.userID}/recipes/${recipeID}`,
            {
                ingredients: ingredients,
                steps: steps,
                name: recipeName
            }
        );
    };

    return <div className="create-recipe page">
        <h1>This is CreateRecipe</h1>
        <button onClick={() => createRecipe(
            "rocketpasta",
            "Rocket Pasta",
            [
                {"name": "Rocket", "id": "rocket", "amount": "2 handfulls"},
                {"name": "Garlic", "id": "garlic", "amount": "2 Cloves"},
                {"name": "Red Pepper", "id": "pepper", "amount": "50g"},
                {"name": "Shell Pasta", "id": "pasta", "amount": "100g"},
                {"name": "Soft Cheese", "id": "cheese", "amount": "1 heaped teaspoon"}
            ],
            [
                "Cook _pasta according to package instructions",
                "Dice the _garlic and _pepper",
                "Chiffonade the _rocket",
                "Add some oil to a frying pan over medium heat",
                "Add _pepper and fry for a bit",
                "Add _garlic and _rocket",
                "Cook for ~2mins",
                "Turn down heat, add _cheese and some pasta water",
                "Stir into a sauce",
                "Drain and add the pasta",
                "Enjoy!"
            ]
        )}>Create Recipe</button>
    </div>
}