import type { State } from "../App";
import { commit, type Ingredient, type NewIngredient, type Step } from "../funcs";
import { useState } from "react";
import { ArrowUpIcon, ArrowDownIcon, AddIcon, BinIcon } from "../assets/Icons";
import ShortUniqueId from "short-unique-id"
import "./CreateRecipe.css"

export default function CreateRecipe({state}: {state: State}) {
    const uid = new ShortUniqueId({length: 5});

    const createRecipe = (recipeID: string, recipeName: string, ingredients: Ingredient[], steps: string[]) => {
        if (recipeID == "1") {
            return
        }
        commit(
            `${state.userID}/recipes/${recipeID}`,
            {
                ingredients: ingredients,
                steps: steps,
                name: recipeName
            }
        );
    };
    createRecipe("1", "1", [], [])

    const [steps, setSteps] = useState<Step[]>([]);
    const swapSteps = (stepNumberA: number, stepNumberB: number) => {
        if (stepNumberB < 0) {return}
        if (stepNumberB >= steps.length) {return}
        
        let newSteps: Step[] = [];
        steps.forEach((step) => {
            if (step.stepNumber == stepNumberA) {
                newSteps.push({stepNumber: stepNumberB, stepText: step.stepText});
            } else if (step.stepNumber == stepNumberB) {
                newSteps.push({stepNumber: stepNumberA, stepText: step.stepText});
            } else {
                newSteps.push(step);
            }
        });
        setSteps(newSteps);
    };
    const setStepText = (stepNumber: number, newStepText: string) => {
        let newSteps: Step[] = [];
        steps.forEach((step) => {
            if (step.stepNumber == stepNumber) {
                newSteps.push({stepNumber: step.stepNumber, stepText: newStepText})
            } else {
                newSteps.push(step);
            }
        });
        setSteps(newSteps);
    };
    const removeStep = (stepNumber: number) => {
        let newSteps: Step[] = [];
        steps.forEach((step) => {
            if (step.stepNumber != stepNumber) {
                newSteps.push({stepNumber: step.stepNumber > stepNumber ? step.stepNumber - 1 : step.stepNumber, stepText: step.stepText})
            }
        });
        setSteps(newSteps);
    };

    const [ingredients, setIngredients] = useState<Ingredient[]>([]);
    const setIngredient = (ingredientID: string, newValues: NewIngredient) => {
        let newIngredients: Ingredient[] = [];
        ingredients.forEach((ingredient) => {
            if (ingredient.id == ingredientID) {
                let newIngredient: Ingredient = {amount: "-1kg", id: "-1", name: "-1", modifiers: []};
                if (newValues.amount) {newIngredient.amount = newValues.amount}
                if (newValues.id) {newIngredient.id = newValues.id}
                if (newValues.name) {newIngredient.name = newValues.name}
                if (newValues.modifiers) {newIngredient.modifiers = newValues.modifiers}
                newIngredients.push(newIngredient);
            } else {
                newIngredients.push(ingredient);
            }
        });
        setIngredients(newIngredients);
    };
    const setIngredientAmount = (ingredientID: string, newAmount: string) => {setIngredient(ingredientID, {amount: newAmount})};
    const setIngredientID = (ingredientID: string, newID: string) => {setIngredient(ingredientID, {id: newID})};
    const setIngredientName = (ingredientID: string, newName: string) => {setIngredient(ingredientID, {name: newName})};
    const setIngredientModifiers = (ingredientID: string, newModifiers: string[]) => {setIngredient(ingredientID, {modifiers: newModifiers})};

    return <div className="create-recipe page">
        <h1>This is CreateRecipe</h1>
        
        <button onClick={() => {}}>Create Recipe</button>

        <h3>Ingredients</h3>
        <ul id="ingredients-container">
            {ingredients.map((ingredient) => {
                return <li>
                    <input type="text" value={ingredient.name} onChange={(e) => {setIngredientName(ingredient.id, e.target.value)}}/>
                     ({ingredient.id})
                    <input type="text" value={ingredient.amount} onChange={(e) => {setIngredientAmount(ingredient.id, e.target.value)}}/>
                </li>
            })}
        </ul>
        <button onClick={() => {
            setIngredients([...ingredients, {"id": uid.rnd(), "name": "A", "amount": "1kg", "modifiers": []}]);
        }}><AddIcon colour="#8E9162"/></button>

        <h3>Steps</h3>
        <ol id="steps-container">
            {steps.sort((a, b) => {return a.stepNumber - b.stepNumber}).map((step) => {
                return <li key={step.stepNumber}>
                    <input className="step-text-input" type="text" value={step.stepText} onChange={(e) => setStepText(step.stepNumber, e.target.value)}/>
                    <div className="button-container">
                        <button className="icon-button" onClick={() => {swapSteps(step.stepNumber, step.stepNumber-1)}}><ArrowUpIcon colour="#8E9162"/></button>
                        <button className="icon-button" onClick={() => {swapSteps(step.stepNumber, step.stepNumber+1)}}><ArrowDownIcon colour="#8E9162"/></button>
                        <button className="icon-button" id="delete-button" onClick={() => {removeStep(step.stepNumber)}}><BinIcon colour="#f47373"/></button>
                    </div>
                </li>
            })}
        </ol>
        <button onClick={() => {setSteps([...steps, {stepNumber: steps.length, stepText: "..."}])}}><AddIcon colour="#8E9162"/></button>

        
        {/* <button onClick={() => createRecipe(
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
        )}>Create Recipe</button> */}
    </div>
}