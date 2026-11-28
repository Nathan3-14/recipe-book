import { BrowserRouter, Route, Routes } from 'react-router';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import RecipeList from './pages/RecipeList';
import CreateRecipe from './pages/CreateRecipe';
import Recipe from './pages/Recipe';

export default function App() {
    return <BrowserRouter>
        <Routes>
            <Route path="/*" element={<NavBar />}>
                <Route index element={<Home />} />
                <Route path="recipes/*">
                    <Route index element={<RecipeList />} />
                    <Route path="create" element={<CreateRecipe />} />
                    <Route path=":recipeID" element={<Recipe />} />
                </Route>
            </Route>
        </Routes>
    </BrowserRouter>
}
