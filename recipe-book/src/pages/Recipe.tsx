import { useParams } from "react-router";
import { db } from "../funcs";
import { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";
import type { State } from "../App";

type Ingredient = {
    amount: string,
    id: string,
    name: string,
    modifiers?: string[]
}


export default function Recipe({state}: {state: State}) {
    const {recipeID} = useParams();
    const [ingredients, setIngredients] = useState<Ingredient[]>([]);
    const [steps, setSteps] = useState<string[]>([]);

    const fixStep = (step: string): string => {
        let newStep = step;

        ingredients.forEach((ingredient) => {
            newStep = newStep.replace(`_${ingredient.id}`, `${ingredient.name} (${ingredient.amount})`)
        })

        return newStep;
        //TODO Make each step a checkbox and add ?1=true&2=true etc. to URL to store them
        //TODO Add other bits to URL
    }

    useEffect(() => {
        return onValue(ref(db, `recipes/${recipeID}`), (snapshot) => {
            const recipeData: {ingredients: Ingredient[], steps: string[]} = snapshot.val();
            setIngredients(recipeData.ingredients);
            setSteps(recipeData.steps);
        });
    });

    return <>
        <h1>This is the recipe for recipe {recipeID}.</h1>
        <p>Ingredients:</p>
        <ul>
            {ingredients.map((ingredient) => <li key={ingredient.id}>{ingredient.name} {ingredient.amount}</li>)}
        </ul>
        <p>Steps:</p>
        <ol>
            {steps.map((step, index) => <li key={index}><input type="checkbox" value="">{fixStep(step)}</input></li>)}
        </ol>
    </>
}