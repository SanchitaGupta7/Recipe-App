import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {Home,Layout,Recipe,Recipes} from './components/index.js'
import {createBrowserRouter, createRoutesFromElements, RouterProvider,Route} from 'react-router-dom'
import { Provider } from 'react-redux'
import {store} from './app/store.js'

const router=createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route path='' element={<Home/>}/>
      <Route path='browse' element={<Recipes/>}/>
      <Route path='recipe/:id' element={<Recipe/>}/>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
      <RouterProvider router={router}/>
    </Provider>
)
