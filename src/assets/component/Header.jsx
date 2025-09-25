import React from "react";
import { NavLink } from "react-router-dom";

function Header(){
    return(
        <header className= 'flex justify-evenly items-center h-18 '>
            <div className='text-[rgb(107,70,255)] font-medium text-[40px]'>
                <NavLink to="/">Kweezly</NavLink>
            </div>
            <div>
                <nav className= 'container flex gap-15'>
                    <NavLink className="text-[rgb(107,70,255)]" to="/">Home</NavLink>
                    <NavLink to="/Pricing">Pricing</NavLink>
                    <NavLink to="/Features">Features</NavLink>
                    <NavLink to="/Contact">Contact</NavLink>
                </nav>
            </div>
            <div className="flex justify-between items-center gap-5">
                <NavLink to='/Login'>Login</NavLink>
                <button className="text-white bg-blue-600 rounded-3xl w-32 h-12">
                    <NavLink to="/Pricing">Get Started</NavLink>
                </button>
            </div>

        </header>
    )
}

export default Header;
