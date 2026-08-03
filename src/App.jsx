import { Routes, Route } from 'react-router'
import Home from './pages/home'
import ProductDetails from './pages/productDetails'
import './App.css'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products/:id" element={<ProductDetails />} />
    </Routes>
  )
}

export default App
