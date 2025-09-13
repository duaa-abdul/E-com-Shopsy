import React from 'react'
import logo from "../assets/shopsy-logo.png";


const Navbar = ({setToken}) => {
  return (
    <div className='flex items-center py-2 px-[4%] justify-between'>
      <img className="w-16 sm:w-20 md:w-24 cursor-pointer" src={logo} alt="logo" />
      <button   onClick={() => {
    localStorage.removeItem("token");
    setToken("");
  }} className='bg-black text-white py-3 px-2 sm:px-7 rounded-full sm:text-2 cursor-pointer'>Logout</button>
    </div>
  )
}

export default Navbar
