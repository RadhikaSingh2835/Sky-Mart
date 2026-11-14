import React from 'react'
import { createBrowserRouter } from 'react-router'
import MainLayout from '../layout/MainLayout'
import AuthLayout from '../layout/AuthLayout'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import HomePage from '../pages/HomePage'
import { RouterProvider } from 'react-router'


let router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout/>,
    children:[
      {
        path: "",
        element: <LoginPage/>
      },
      {
        path: "register",
        element: <RegisterPage/>
      }
    ]
  },
  {
    path: "/main",
    element: <MainLayout/>,
    children: [
      {
        path: "home",
        element: <HomePage/>
      }
    ]
  }
])

const AppRoutes = () => {

  return <RouterProvider router={router}/>;
}

export default AppRoutes
