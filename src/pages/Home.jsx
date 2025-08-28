import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Category from '../components/Category'
import Promotion from '../components/Promotion'
import HomeProduct from '../components/HomeProduct'
import Menu from '../components/Menu'

const Home = ({showMenu,setShowMenu}) => {
  return (
    <div className='w-full flex flex-col '>
        {!showMenu && <Navbar showMenu={showMenu} setShowMenu={setShowMenu} />}
        {showMenu && <Menu setShowMenu={setShowMenu} showMenu={showMenu} />}
        <Hero/>
        <Category/>
        <Promotion/>
        <HomeProduct/>
    </div>
  )
}

export default Home