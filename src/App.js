import Home from "./pages/home";
import { useState } from "react";
import {data} from './data/products';
import Header from "./components/header";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Cart from './pages/cart';
import Payment, {pay} from './pages/payment';
import Admin from './pages/admin';
import AddProduct, {add} from './components/addProduct';
import EditProduct, {loadObj,edit} from './components/editProduct';

function App() {
  let [products,setProducts] = useState(data);
  let [myCart,setMyCart] = useState([]);
  let router = createBrowserRouter([
    {
      path:'/',
      element:<Header/>,
      children:[
        {
          index:true,
          element:<Home products={products} myCart={myCart} setMyCart={setMyCart}/>
        },
        {
          path:'cart',
          element:<Cart myCart={myCart} setMyCart={setMyCart}/>
        },
        {
          path:'payment',
          element:<Payment myCart={myCart}/>,
          action: pay
        },
        {
          path:'admin',
          element:<Admin />,
          children:[
            {
              path:'addProduct',
              element:<AddProduct products={products}/>,
              action:async ({request})=>{return add({request,products,setProducts})}
            },
            {
              path:'editProduct/:id?',
              element:<EditProduct products={products}/>,
              loader:({params})=>{return params? loadObj({params,products}):null},
              action:async ({request})=>{return edit({request,products,setProducts})}
            }
          ]
        }
      ]
    }
  ])
  return (
    <div className="App">
      <RouterProvider router={router}></RouterProvider>
    </div>
  );
}

export default App;