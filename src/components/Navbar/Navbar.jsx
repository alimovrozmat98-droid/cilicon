import React, { useState } from 'react'
import './Navbar.css'
import { AiOutlineDown } from "react-icons/ai";
import { IoLocationOutline, IoGitCompareOutline, IoHelpCircleOutline } from "react-icons/io5";
import { FaPhoneAlt, FaRegListAlt } from "react-icons/fa";
import { BiSupport } from "react-icons/bi";

const Navbar = () => {
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="custom-container">
                <div className="navbar__wrapper">
                    <div className="navbar__left">
                        <div className="navbar__category" onClick={() => setIsCategoryOpen(!isCategoryOpen)}>
                            <div className="category-content">
                                <FaRegListAlt className="category-icon" />
                                <h4 className='navbar__title'>All Category</h4>
                                <AiOutlineDown className={`arrow ${isCategoryOpen ? 'open' : ''}`} />
                            </div>

                            {isCategoryOpen && (
                                <ul className="category-menu">
                                    <li>Electronics</li>
                                    <li>Home Appliances</li>
                                    <li>Smart Phones</li>
                                    <li>Computers & Accessories</li>
                                </ul>
                            )}
                        </div>
                        <div className="navbar__links">
                            <div className="navbar__link-item">
                                <IoLocationOutline className="nav-icon" />
                                <a className='navbar__link' href="#">Track Order</a>
                            </div>
                            <div className="navbar__link-item">
                                <IoGitCompareOutline className="nav-icon" />
                                <a className='navbar__link' href="#">Compare</a>
                            </div>
                            <div className="navbar__link-item">
                                <BiSupport className="nav-icon" />
                                <a className='navbar__link' href="#">Customer Support</a>
                            </div>
                            <div className="navbar__link-item">
                                <IoHelpCircleOutline className="nav-icon" />
                                <a className='navbar__link' href="#">Need Help</a>
                            </div>
                        </div>
                    </div>

                    <div className="navbar__right">
                        <div className="navbar__contact">
                            <FaPhoneAlt className="phone-icon" />
                            <a className='navbar__link phone-number' href="tel:+1-202-555-0104">+1-202-555-0104</a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar