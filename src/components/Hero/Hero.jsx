import React from 'react';
import './Hero.css';
import xbox from './images/xbox.png';
import googlePixel from './images/google-pixel.png';
import flipbuds from './images/flipbuds.png';
import { FaArrowRight, FaTruck, FaHeadset } from "react-icons/fa";
import { LuRotateCcw } from "react-icons/lu";
import { MdOutlineSecurity } from "react-icons/md";

const Hero = () => {
    return (
        <div className="hero-section">
            <div className="custom-container">
                <div className="hero__grid">
                    <div className="hero__main-banner">
                        <div className="banner-content">
                            <span className="subtitle">THE BEST PLACE TO PLAY</span>
                            <h1 className="title">Xbox Consoles</h1>
                            <p className="description">
                                Save up to 50% on select Xbox games. Get 3 months of PC Game Pass for $2 USD.
                            </p>
                            <button className="shop-btn">
                                SHOP NOW <FaArrowRight />
                            </button>
                        </div>
                        <div className="banner-image">
                            <img src={xbox} alt="Xbox" />
                            <div className="price-tag">$299</div>
                        </div>
                        <div className="banner-dots">
                            <span className="dot active"></span>
                            <span className="dot"></span>
                            <span className="dot"></span>
                        </div>
                    </div>
                    <div className="hero__side-banners">
                        <div className="side-banner dark">
                            <div className="side-content">
                                <span className="promo-text">SUMMER SALES</span>
                                <h3>New Google Pixel 6 Pro</h3>
                                <button className="shop-btn">
                                    SHOP NOW <FaArrowRight />
                                </button>
                            </div>
                            <div className="side-image">
                                <img src={googlePixel} alt="Google Pixel" />
                                <span className="discount-badge">29% OFF</span>
                            </div>
                        </div>
                        <div className="side-banner light">
                            <div className="side-image">
                                <img src={flipbuds} alt="FlipBuds" />
                            </div>
                            <div className="side-content">
                                <h3>Xiaomi FlipBuds Pro</h3>
                                <span className="price">$299 USD</span>
                                <button className="shop-btn">
                                    SHOP NOW <FaArrowRight />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hero__features">
                    <div className="feature-item">
                        <FaTruck size={32} />
                        <div className="feature-text">
                            <h5>FASTED DELIVERY</h5>
                            <p>Delivery in 24/H</p>
                        </div>
                    </div>
                    <div className="feature-item">
                        <LuRotateCcw size={32} />
                        <div className="feature-text">
                            <h5>24 HOURS RETURN</h5>
                            <p>100% money-back guarantee</p>
                        </div>
                    </div>
                    <div className="feature-item">
                        <MdOutlineSecurity size={32} />
                        <div className="feature-text">
                            <h5>SECURE PAYMENT</h5>
                            <p>Your money is safe</p>
                        </div>
                    </div>
                    <div className="feature-item">
                        <FaHeadset size={32} />
                        <div className="feature-text">
                            <h5>SUPPORT 24/7</h5>
                            <p>Live contact/message</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;