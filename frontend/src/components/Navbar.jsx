import React, { useContext, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import logo from '../assets/frontend_assets/shopsy-logo.png'

const Navbar = () => {

    const [visible, setVisible] = useState(false);
    const{setshowSearch , getCartCount , navigate , token , setToken , setCartItems} = useContext(ShopContext);

    const logout = () =>{
        navigate('/login')
        localStorage.removeItem('token');
        setToken('')
        setCartItems({})
    }
    return (
        <div className='flex items-center justify-between py-5 font-medium '>
           <img  className="h-[80px] w-30"  src={logo} alt="" />
            <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
                <NavLink to="/" className='flex flex-col items-center gap-1'>
                    <p>HOME</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>
                <NavLink to="/collection" className='flex flex-col items-center gap-1'>
                    <p>COLLECTION</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700  hidden' />
                </NavLink>
                <NavLink to="/about" className='flex flex-col items-center gap-1'>
                    <p>ABOUT</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>
                <NavLink to="/contact" className='flex flex-col items-center gap-1'>
                    <p>CONTACT</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>
            </ul>


            <div className='flex items-center gap-6 '>
                <i onClick={()=>setshowSearch(true)} className="fas fa-search w-5 cursor-pointer"></i>

                <div className='group relative'>
               <i onClick={()=> token ? null : navigate('/login')} className='fa-solid fa-user cursor-pointer'></i>
               {/* //////////////// Drop Down ////////// */}
               {token  &&  
                <div className='hidden absolute right-0 pt-4 group-hover:block'>
                        <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded shadow-lg'>
                            <p className='cursor-pointer hover:text-black'>My Profile</p>
                            <p onClick={()=>navigate('/Order')} className='cursor-pointer hover:text-black'>Order</p>
                            <p onClick={logout} className='cursor-pointer hover:text-black'>Logout</p>
                        </div>
                    </div>}
                </div>
                <Link to='/cart' className='relative'>
                    <i className="fas fa-shopping-cart"></i>
                    <p className='absolute right-[-5px] bottom-[-5px] w-3 text-center leading-4 bg-black text-white aspect-square rounded-full text-[-8px]'>{ getCartCount ()}</p>
                </Link>
                <i onClick={() =>setVisible (true)} className="fa-solid fa-bars w-5 cursor-pointer sm:hidden"></i>
            </div>

            {/* ///////////// side bar for small screen//////////// */}

            <div className={`absolute top-0 right-0 buttom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' :' w-0 '}`}>
                <div className='flex flex-col text-gray-600'>
                    <div onClick={()=>setVisible(false)} className='flex items-center gap-4 p-3'>
                        <i className="fa-solid fa-arrows-left-right h-4 rotate-180 cursor-pointer"></i>
                        <p>Back</p>
                    </div>
                    <NavLink onClick={()=>setVisible(false)} className= 'py-2 pl-6 border' to='/'>HOME</NavLink>
                    <NavLink  onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/collection' >COLLECTION</NavLink>
                    <NavLink  onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/about'>ABOUT</NavLink>
                    <NavLink  onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='contact'>CONTACT</NavLink>
                </div>
            </div>
        </div>
    )
}

export default Navbar



