import { createSlice,nanoid } from '@reduxjs/toolkit'

const initialState = {
  recipes: []
};

export const recipeSlice = createSlice({
    name:"recipe",
    initialState,
    reducers:{
        addRecipe:(state,action)=>{
            const newRecipe={
                id:action.payload.id,
                name:action.payload.name,
                content:action.payload.content
            };
            state.recipes.push(newRecipe);
        },
        deleteRecipe:(state,action)=>{
            state.recipes=state.recipes.filter((recipe)=>recipe.id!=action.payload);
        },
    }
});

export const { addRecipe, deleteRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;