import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import UjTermek from './pages/UjTermek'
import Navbar from './components/Navbar'  
import SingleProduct from './pages/SingleProduct'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/uj-termek" element={<UjTermek />} />
      <Route path="/tipus/:id" element={<SingleProduct />} />
    </Routes>
    </>
  )
}

export default App
