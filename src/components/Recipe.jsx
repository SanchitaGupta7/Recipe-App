import { useParams } from 'react-router'
import { useSelector } from 'react-redux'
import {  useDispatch } from 'react-redux'
import {deleteRecipe} from '../features/recipe/recipeSlice'
import { useNavigate } from 'react-router-dom'

function Recipe() {
  const recipes=useSelector((state)=>state.recipes);
  const id=useParams().id;
  const dispatch = useDispatch();
  const navigate=useNavigate();
  const handleDelete=(id)=>{
    dispatch(deleteRecipe(id));
    navigate('/');
  }
  return (
    <div className='mb-10 min-h-[73.5vh]'>
      {recipes.map((recipe)=>{
        if(recipe.id===id){
          return (
            <div key={`${recipe.id}`}>
            <div className='m-4 my-10 bg-blue-300 rounded-xl'>
              <div className='text-2xl text-white bg-orange-400 pb-1.5 px-3 rounded-tl-xl inline '>{recipe.name}</div>
              <div className='mt-6 px-3 pb-4'>{recipe.content}</div>
            </div>
            <button onClick={()=>handleDelete(recipe.id)} className='hover:cursor-pointer hover:opacity-85'><div className='text-xl text-white bg-red-500 rounded-xl p-2 ml-4 inline'>Unsave Recipe</div></button>
            </div>
          )
        }
      })}
    </div>
  )
}

export default Recipe