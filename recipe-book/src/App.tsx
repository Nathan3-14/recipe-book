import { BrowserRouter, Route, Routes } from 'react-router';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import RecipeList from './pages/RecipeList';
import CreateRecipe from './pages/CreateRecipe';
import Recipe from './pages/Recipe';
import Login from './pages/User/Login';
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from './funcs';
import { onValue, ref } from 'firebase/database';
import "./App.css"
import Account from './pages/User/Account';
import Onboarding from './pages/User/Onboarding';

export type State = {
    userEmail: string,
    setUserEmail: CallableFunction,
    userID: string,
    setUserId: CallableFunction,
    username: string,
    setUsername: CallableFunction
};

export default function App() {
    const [userEmail, setUserEmail] = useState("-1");
    const [userID, setUserID] = useState("-1");
    const [username, setUsername] = useState("-1");

    const state: State = {
        userEmail: userEmail,
        setUserEmail: setUserEmail,
        userID: userID,
        setUserId: setUserID,
        username: username,
        setUsername: setUsername
    };

    useEffect(() => {
        return onAuthStateChanged(auth, (user) => {
            if (user) {
                setUserID(user.uid);
                onValue(ref(db, `${user.uid}`), (snapshot) => {
                    const userData = snapshot.val();
                    setUserEmail(userData.email);
                    setUsername(userData.username);
                })    
            }
        });    
    });

    return <BrowserRouter>
        <Routes>
            <Route path="/*" element={<NavBar state={state} />}>
                <Route index element={<Home state={state}/>} />
                <Route path="recipes/*">
                    <Route index element={<RecipeList state={state}/>} />
                    <Route path="create" element={<CreateRecipe state={state}/>} />
                    <Route path=":recipeID" element={<Recipe state={state}/>} />
                </Route>
                <Route path="login/*">
                    <Route index element={<Login state={state} />}/>
                    <Route path="onboarding" element={<Onboarding state={state} />}/>
                </Route>
                <Route path="account" element={<Account state={state} />} />
            </Route>
        </Routes>
    </BrowserRouter>
}
