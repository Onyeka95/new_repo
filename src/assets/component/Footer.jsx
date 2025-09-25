import React from 'react';
import { NavLink } from "react-router-dom";

const Footer = () => {
    return (
        <div>
            <footer className='container bg-blue-500 h-110 flex flex-col px-15 py-15 gap-20 absolute bottom-0'>
                <div className='flex gap-180'>
                    <div className="text-white font-medium text-xl">
                     <NavLink to="/Home">Kweezly</NavLink>
                    </div>
                <div className="flex gap-25">
                    <div>
                        <ul>
                            <li className='flex flex-col gap-4 text-white'>
                                <p className='font-bold text-base'>Company</p>
                                <NavLink to="/">Home</NavLink>
                                <NavLink to="/features">Features</NavLink>
                                <NavLink to="/contact">Contact</NavLink>
                                <NavLink to="/testimonials">Testimonials</NavLink>
                                <NavLink to="/FAQs">FAQs</NavLink>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <ul>
                            <li className='flex flex-col gap-4 text-white'>
                                <p className='font-bold text-base'>Contact</p>
                                <p>+2348069036428</p>
                                <p>+2347012413113</p>
                                <p>onyekaxyz@gmail.com</p>
                            </li>
                        </ul>
                    </div>
                </div>

                </div>
                <div className='flex gap-150 justify-between text-white border-t py-4'>
                    <div>
                        <p>Copyright 2025/ All Rights Reserved</p>
                    </div>
                    <div className='underline flex gap-5'>
                        <NavLink to="/privacypolicy">Privacy Policy</NavLink>
                        <NavLink to="/terms&c">Terms and Condition</NavLink>
                    </div>

                </div>

            </footer>
        </div>
    );
}

export default Footer;
