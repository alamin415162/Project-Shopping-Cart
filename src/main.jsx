import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Cart from './cart.jsx'
import Shop from './shop.jsx'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router'

const router = createBrowserRouter([
  {path: '/' , element: <App/>,},
  {path: 'cart', element : <Cart/>,},
  {path: 'shop', element: <Shop/>,},
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router= {router}/>
  </StrictMode>,
);
