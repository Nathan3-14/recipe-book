import { initializeApp } from 'firebase/app';
import { firebaseConfig } from './s__firebaseConfig'
import { getDatabase, ref, set } from 'firebase/database';
import { getAuth } from 'firebase/auth';

export const firebase = initializeApp(firebaseConfig);
export const db = getDatabase(firebase);
export const auth = getAuth();


export const commit = async (path: string, data: any) => {
    const newDocumentRef = ref(db, path);
    set(newDocumentRef, data).catch((error) => {
        console.error(`An error occurred while commiting to ${path}: ${error}`)
    })
};

export type Ingredient = {
    amount: string,
    id: string,
    name: string,
    modifiers?: string[]
}
export type NewIngredient = {
    amount?: string,
    id?: string,
    name?: string,
    modifiers?: string[]
}

export type Step = {
    stepNumber: number,
    stepText: string
}
