import React from 'react'
import { Outlet } from 'react-router'
import {Header,Footer} from './index'

function Layout() {
  return (
    <div>
      <Header/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default Layout
