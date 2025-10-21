import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='bg-gray-200 h-16  border-b border-gray-400 w-full flex justify-between '>
        <Link to="/"><div className='text-4xl px-4 leading-16 text-orange-400'>Recipes</div></Link>
        <Link className="hover:cursor-pointer hover:opacity-85 h-12 px-4 my-2 mx-4 text-xl leading-12 rounded-xl text-white bg-green-600" to='/browse'>Browse Recipes</Link>
    </div>
  )
}

export default Header
