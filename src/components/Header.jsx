import React from 'react'
import { NavLink } from 'react-router'

function Header() {
  return (
    <div className='flex justify-between px-10 items-center bg-gray-300'>
        {/*logo*/}
        <img width="80px" className="rounded-[50%]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyO6xbrRK-3aCkUGrfMKvBwMmWdW8uYNKd-g&s"></img>
        {/**/}
          <form>
            <input type="text" width="500px" height placeholder="Search products..." className='bg-white'></input>
        </form>
        <nav>
            <ul className='flex gap-10 text-3xl'>
                <li>
                    <NavLink to="/" className={({ isActive }) => isActive ? "text-yellow-500 bg-gray-200" : ""}>Home</NavLink>
                </li>
                <li>
                    <NavLink to="/products" className={({ isActive }) => isActive ? "text-yellow-500 bg-gray-200" : ""}>Products</NavLink>
                </li>

                <li>
                    <NavLink to="/contact" className={({ isActive }) => isActive ? "text-yellow-500 bg-gray-200" : ""}>Contact Us</NavLink>
                </li>
            </ul>
        </nav>
    </div>
  )
}

export default Header