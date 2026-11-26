import { Routes, Route } from 'react-router-dom'
import { Layout } from './Layout'
import { Home } from './Home'
import { Products } from './Products'
import { Productsdetails } from './Productsdetails'
import { Addcartitems } from './Addcartitems'
import { Login } from './Login'
function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Layout  />}>
        <Route index element={<Home  />} />
        <Route  path='/category/:Categoryname'  element={<Products />}/>
        <Route  path='/products/:id'  element={<Productsdetails  />} />
        <Route path='/products/cartitem'  element={<Addcartitems  />} />
      </Route>
            <Route  path='/login'  element={<Login  />} />
    </Routes>
        </>
  )
}

export default App
