import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';

function Home() {
  const recipes=useSelector((state)=>state.recipes);
  return (
    <div className='my-7 min-h-[77vh]'>
      {recipes.map((recipe)=>{
        return (<Link key={`${recipe.id}`} to={`/recipe/${recipe.id}`}>
        <div className='bg-blue-300 w-[97.5%] rounded-xl mb-5 mx-auto h-30'>
          <div className=' text-xl font-bold px-3 py-2'>{recipe.name}</div>
          <div className='px-3 pb-2 h-18 w-full overflow-hidden overflow-ellipsis'>{recipe.content}</div>
        </div>
        </Link>)
})}
    </div>
  )
}

export default Home
