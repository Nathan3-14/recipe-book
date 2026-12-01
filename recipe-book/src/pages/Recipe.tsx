import { useNavigate, useParams, useSearchParams } from "react-router";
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
    const navigate = useNavigate();
    if (state.userID == "-1") {navigate("/login")}

    const {recipeID} = useParams();
    const [ingredients, setIngredients] = useState<Ingredient[]>([]);
    const [steps, setSteps] = useState<string[]>([]);
    const [searchParams, setSearchParams] = useSearchParams();

    const setSearchParam = (key: string, newValue: string) => {
        searchParams.set(key, newValue);
        setSearchParams(searchParams);
    }

    const fixStep = (step: string): string => {
        let newStep = step;

        ingredients.forEach((ingredient) => {
            newStep = newStep.replace(`_${ingredient.id}`, `${ingredient.name} (${ingredient.amount})`)
        })

        return newStep;
    }

    const stepFragment = (step: string, index: number) => {        
        return <>
            <input
                type="checkbox"
                id={`step-${index}`}
                checked={searchParams.get(String(index)) == "true"}
                onChange={(e) => {setSearchParam(String(index), e.target.checked ? "true" : "false")}}
            />
            <label htmlFor={`step-${index}`} style={{textDecoration: searchParams.get(String(index)) == "true" ? "line-through 3px" : "none"}}>{index+1}. {fixStep(step)}</label>
            <br />
        </>
    }

    useEffect(() => {
        return onValue(ref(db, `recipes/${recipeID}`), (snapshot) => {
            const recipeData: {ingredients: Ingredient[], steps: string[]} = snapshot.val();
            setIngredients(recipeData.ingredients);
            setSteps(recipeData.steps);
        });
    });

    return <div className="recipe page">
        <h1>This is the recipe for recipe {recipeID}.</h1>
        <p>Ingredients:</p>
        <ul>
            {ingredients.map((ingredient) => <li key={ingredient.id}>{ingredient.name} {ingredient.amount}</li>)}
        </ul>
        <p>Steps:</p>
        {steps.map((step, index) => stepFragment(step, index))}
    </div>
}