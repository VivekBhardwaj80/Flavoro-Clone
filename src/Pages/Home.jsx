import React from 'react'
import Navbar from '../Components/Navbar'
import Menu from '../Components/Category/Menu'
import FoodItems from '../Components/Food_Items/FoodItems'
import CartBox from '../Components/CreateCart/CartBox'

const Home = () => {
  return (
    <div className='bg-black-200' style={{padding:"15px"}}>
    <Navbar/>
    <Menu />
    <FoodItems />
    <CartBox />

    </div>
  )
}

export default Home