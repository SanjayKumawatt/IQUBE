import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import OurStory from './Pages/OurStory'
import Platform from './Pages/Platform'
import Insights from './Pages/Insights'
import ReachUs from './Pages/ReachUs'
import Legal from './Pages/Legal'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/our-story",
          element:<OurStory/>
        },
        
        {
          path:"/platform",
          element:<Platform/>
        },
        {
          path:"/insights",
          element:<Insights/>
        },
        {
          path:"/reach-us",
          element:<ReachUs/>
        },
        {
          path:"/legal",
          element:<Legal/>
        },
        
        
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App