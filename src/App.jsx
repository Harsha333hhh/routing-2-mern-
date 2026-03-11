import React from "react"
import Home from "./components/Home"
import ContactUs from "./components/ContactUs"
import RootLayout from "./components/RootLayout"
import { createBrowserRouter, RouterProvider } from "react-router"
import ProductsList from "./components/ProductsList"
import Product from "./components/Product"
import SearchedProduct from "./components/SearchedProduct"

function App() {

  const routerObj = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          path: "",
          element: <Home />
        },
        {
          path: "products",
          element: <ProductsList />
        },
        {
          path: "contact",
          element: <ContactUs />
        },{
          path:"products/:id",
          element:<Product/>
        }
      ]
    }
  ])

  return (
    <RouterProvider router={routerObj} />
  )
}

export default App