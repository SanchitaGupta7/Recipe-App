import { useEffect, useState } from "react";
import {  useDispatch } from 'react-redux'
import {addRecipe} from '../features/recipe/recipeSlice';

function Recipes() {
  const [tracker,setTracker]=useState(true);
  const dispatch = useDispatch();
  const [name,setName]=useState("");
  const [content,setContent]=useState("");
  const [id,setId]=useState("");
  const url="https://www.themealdb.com/api/json/v1/1/random.php";
  useEffect(()=>{
        setName("Fetching recipe...");
        setContent("");
        async function getRecipe(){
        let response=await fetch(url);
        response.json().then((res)=>{
          setName(res.meals[0].strMeal);
          setContent(res.meals[0].strInstructions);
          setId(res.meals[0].idMeal);
    });}
    getRecipe();
    },[tracker]);
  return (
    <div className="min-h-[83vh]">
      <div className="bg-blue-300 w-[97.5%] h-fit my-4 rounded-xl mx-auto">
        <div className="bg-orange-400 text-2xl px-3 inline rounded-tl-xl">{name}</div>
        <div className="m-3 pb-3">{content}</div>
      </div>
      <button className="bg-green-600 hover:cursor-pointer hover:opacity-85 p-2 text-xl mx-4 rounded-xl mb-4 text-white" onClick={()=>{dispatch(addRecipe({name,content,id}));setTracker(!tracker);}}>Save Recipe</button>
      <button className="bg-green-600 hover:cursor-pointer hover:opacity-85 p-2 text-xl mx-4 rounded-xl mb-4 text-white" onClick={()=>setTracker(!tracker)}>Next Recipe</button>
    </div>
  )
}

export default Recipes
