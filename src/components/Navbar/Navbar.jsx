import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'
const Navbar = ({setShowLogin}) => {
  const [menu, setMenu] = useState("home")
  const [showMenu, setShowMenu] = useState(false)
  const {getTotalCartAmount}=useContext(StoreContext)

  return (
    <div className='navbar'>

      {/* Logo */}
      <div className='navbar-left'>
       <Link to='/'> <img src={assets.logo} className='logo' alt="logo" /></Link>
      </div>

      {/* Menu */}
      <ul className={`navbar-menu ${showMenu ? "show" : ""}`}>
        <li className="close-btn" onClick={() => setShowMenu(false)}>✕</li>
        <Link to='/' onClick={() => {setMenu("home"); setShowMenu(false)}} className={menu==="home" ? "active" : ""}>home</Link>
        <a href='#explore-menu' onClick={() => {setMenu("menu"); setShowMenu(false)}} className={menu==="menu" ? "active" : ""}>menu</a>
        <a href='#app-download' onClick={() => {setMenu("mobile-app"); setShowMenu(false)}} className={menu==="mobile-app" ? "active" : ""}>mobile-app</a>
        <a href='#footer' onClick={() => {setMenu("contact-us"); setShowMenu(false)}} className={menu==="contact-us" ? "active" : ""}>contact us</a>
      </ul>

      {/* Right section */}
      <div className='navbar-right'>
        <img src={assets.search_icon} alt="search" />
        <div className="navbar-search-icon">
          <Link to="/cart"><img src={assets.basket_icon} alt="cart" /></Link>
          <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        <button onClick={()=>setShowLogin(true)}>sign in</button>

        {/* Hamburger for mobile */}
        <div className="hamburger" onClick={() => setShowMenu(!showMenu)}>☰</div>
      </div>
    </div>
  )
}

export default Navbar
