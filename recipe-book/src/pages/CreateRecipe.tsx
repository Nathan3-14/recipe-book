import type { State } from "../App";
import { commit, type Ingredient, type Step } from "../funcs";
import { useState } from "react";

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

    const [steps, setSteps] = useState<Step[]>([]);
    const setStepNumber = (targetStepNumber: number, newStepNumber: number) => {
        let newSteps: Step[] = [];
        steps.forEach((oldStep) => { ///TODO ensure all references are correct, dont use index, Maybe rewrite entirely?
            if (oldStep.stepNumber == targetStepNumber) {newSteps.push({stepNumber: newStepNumber, stepText: oldStep.stepText})}
            else {
                if (oldStep.stepNumber <= newStepNumber && oldStep.stepNumber >= targetStepNumber) {
                    newSteps.push({stepNumber: oldStep.stepNumber-1, stepText: oldStep.stepText})
                } else {
                    newSteps.push(oldStep)
                }
            }
        });

        console.log(`stepnumber says`);
        console.log(newSteps);
        setSteps(newSteps);
    }
    const setStepText = (targetStepNumber: number, newStepText: string) => {
        let newSteps: Step[] = [];
        steps.forEach((oldStep, index) => {
            if (index == targetStepNumber) {newSteps.push({stepNumber: oldStep.stepNumber, stepText: newStepText})}
            else {newSteps.push(oldStep)}
        });

        console.log(`steptext says`);
        console.log(newSteps);
        setSteps(newSteps);
    }

    return <div className="create-recipe page">
        <h1>This is CreateRecipe</h1>
        
        <div id="steps-container">
            {steps.sort((a, b) => {return a.stepNumber - b.stepNumber}).map((step, index) => {
                return <div key={index}>
                    <input type="number" value={step.stepNumber} onChange={(e) => {setStepNumber(step.stepNumber, +e.target.value)}} />
                    <input type="text" value={step.stepText} onChange={(e) => setStepText(step.stepNumber, e.target.value)}/>
                </div>
            })}
        </div>

        <button onClick={() => {setSteps([...steps, {stepNumber: steps.length, stepText: "..."}])}}>New Step</button>
        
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