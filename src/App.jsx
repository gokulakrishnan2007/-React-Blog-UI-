import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Template from './component/Template'
import All from './component/All'
import FullStack from './component/FullStack'
import DataScience from './component/DataScience'
import CyberSecurity from './component/CyberSecurity'
import Ai from './component/Ai'
import Error from './component/Error'
import"./App.css"
import BlogCard from './component/BlogCard'
import Blog from './component/Blog'
const App = () => {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Template />,
      children: [
        { path:'/', element: <All /> },
        { path: 'fullstack', element: <FullStack /> },
        { path: 'datascience', element: <DataScience /> },
        { path: 'cybersecurity', element: <CyberSecurity /> },
        { path: 'ai', element: <Ai /> },
        { path: '/*', element: <Error />}
      ]
    },
    {path:'/blog/:id',element:<Blog/>},
  ])

  return <RouterProvider router={router} />
}

export default App