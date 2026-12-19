import { useState } from 'react'
import Home from './Pages/Home'
import './App.css'
import { useRoutes } from 'react-router-dom'

const routes = [
  // {path:'', element:<></>}
  {path:'/', element:<Home/>}
]
function App() {
  const router = useRoutes(routes)

  return (
    <>
      <div className="">

      </div>
      {router}
    </>
  )
}

export default App
