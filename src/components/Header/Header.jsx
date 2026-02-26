import React, { useState } from 'react';
import './Header.css';
import { FaTwitter, FaFacebook, FaPinterest, FaYoutube, FaShoppingCart, FaRegHeart, FaChevronDown } from "react-icons/fa";
import { IoLogoWhatsapp, IoPerson, IoSearchOutline } from "react-icons/io5";
import { RiInstagramFill } from "react-icons/ri";
import logo from './images/logo.png';

const Header = () => {
    return (
        <header className="header">
            <div className="header__top">
                <div className="custom-container">
                    <div className="header__top-content">
                        <p className="welcome-text">Welcome to Clicon online eCommerce store.</p>
                        <div className="header__top-actions">
                            <div className="social-links">
                                <span>Follow us:</span>
                                <FaTwitter /> <FaFacebook /> <FaPinterest /> <IoLogoWhatsapp /> <FaYoutube /> <RiInstagramFill />
                            </div>
                            <div className="dropdowns">
                                <CustomDropdown options={['EN', 'RU', 'UZ']} defaultValue="EN" />
                                <div className="divider"></div>
                                <CustomDropdown options={['USD', 'RUB', 'UZS']} defaultValue="USD" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="header__main">
                <div className="custom-container">
                    <div className="header__main-content">
                        <div className="logo">
                            <img src={logo} alt="Logo" />
                        </div>
                        <div className="search-bar">
                            <div className="search-wrapper">
                                <input type="search" placeholder="Search for anything..." className="search-input" />
                                <div className="search-filter">
                                    <select className="category-select">
                                        <option>All Category</option>
                                        <option>Electronics</option>
                                        <option>Gadgets</option>
                                    </select>
                                </div>
                                <button className="search-button">
                                    <IoSearchOutline size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="user-actions">
                            <div className="action-item">
                                <FaRegHeart size={26} />
                            </div>
                            <div className="action-item">
                                <FaShoppingCart size={26} />
                            </div>
                            <IoPerson size={26} className="user-icon" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};
const CustomDropdown = ({ options, defaultValue }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(defaultValue);

    return (
        <div className="custom-dropdown" onClick={() => setIsOpen(!isOpen)}>
            <span>{selected}</span>
            <FaChevronDown size={10} className={isOpen ? 'rotate' : ''} />
            {isOpen && (
                <ul className="dropdown-menu">
                    {options.map(opt => (
                        <li key={opt} onClick={() => setSelected(opt)}>{opt}</li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Header;