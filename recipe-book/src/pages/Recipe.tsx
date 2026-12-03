import { useNavigate, useParams, useSearchParams } from "react-router";
import { db, type Ingredient } from "../funcs";
import { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";
import type { State } from "../App";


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
        const recipeRef = ref(db, `${state.userID}/recipes/${recipeID}`);

        return onValue(recipeRef, (snapshot) => {
            const recipeData: {ingredients: Ingredient[], steps: string[]} = snapshot.val();
            setSteps(recipeData.steps);
            setIngredients(recipeData.ingredients);
        });
    }, [recipeID, state.userID]);

    return <div className="recipe page">
        <h1>This is the recipe for recipe {recipeID}.</h1>
        <p>Ingredients:</p>
        <ul>
            {ingredients.map((ingredient) => <li key={ingredient.id}>{ingredient.name} - {ingredient.amount}</li>)}
        </ul>
        <p>Steps:</p>
        {steps.map((step, index) => stepFragment(step, index))}
    </div>
}