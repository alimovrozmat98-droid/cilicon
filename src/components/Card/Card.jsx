import React from 'react';
import './Card.css';
import { FaStar, FaArrowRight, FaRegHeart, FaShoppingCart, FaRegEye } from "react-icons/fa";
import card1 from './images/card1.png';
import card2 from './images/card2.png';
import card3 from './images/card3.png';
import card4 from './images/card4.png';
import card5 from './images/card5.png';
import card6 from './images/card6.png';
import card7 from './images/card7.png';
import card8 from './images/card8.png';
import card9 from './images/card9.png';
import card10 from './images/card10.png';

const Card = () => {
    return (
        <section className="accessories-section">
            <div className="container">
                <div className="section-header">
                    <h3 className="section-title">Computer Accessories</h3>
                    <div className="header-nav">
                        <span className="nav-item active">All Product</span>
                        <span className="nav-item">Keyboard & Mouse</span>
                        <span className="nav-item">Headphone</span>
                        <span className="nav-item">Webcam</span>
                        <span className="nav-item">Printer</span>
                        <a href="#" className="browse-link">Browse All Product <FaArrowRight /></a>
                    </div>
                </div>
                <div className="main-grid-layout">
                    <div className="products-grid-8">
                        <ProductItem img={card1} tag="BEST DEALS" tagType="blue" name="Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/6..." price="360" rate="994" />
                        <ProductItem img={card2} name="Portable Wshing Machine, 11lbs capacity Model 18NMF..." price="80" rate="798" />
                        <ProductItem img={card3} tag="HOT" tagType="red" name="TOZO T6 True Wireless Earbuds Bluetooth Headphon..." price="70" rate="600" />
                        <ProductItem img={card4} name="Dell Optiplex 7000x7480 All-in-One Computer Monitor" price="250" rate="492" />
                        <ProductItem img={card5} name="Samsung Electronics Samsung Galaxy S21 5G" price="2,300" rate="740" />
                        <ProductItem img={card6} tag="SALE" tagType="green" name="4K UHD LED Smart TV with Chromecast Built-in" price="220" rate="556" />
                        <ProductItem img={card7} name="Wired Over-Ear Gaming Headphones with USB" price="1,500" rate="536" />
                        <ProductItem img={card8} tag="25% OFF" tagType="yellow" name="Polaroid 57-Inch Photo/Video Tripod with Deluxe Tripod Ca..." price="1,200" oldPrice="1600" rate="423" />
                    </div>
                    <aside className="sidebar-banners">
                        <div className="sidebar-yellow-box">
                            <img src={card9} alt="Xiaomi" className="side-main-img" />
                            <h4>Xiaomi True Wireless Earbuds</h4>
                            <p>Escape the noise, It’s time to hear the magic with Xiaomi Earbuds.</p>
                            <div className="price-info-row">
                                <span>Only for:</span>
                                <div className="price-tag-white">$299 USD</div>
                            </div>
                            <button className="btn-action-orange">SHOP NOW <FaArrowRight /></button>
                        </div>
                        <div className="sidebar-dark-box">
                            <span className="summer-badge">SUMMER SALES</span>
                            <h3>37% DISCOUNT</h3>
                            <p>only for <span className="text-yellow">SmartPhone</span> product.</p>
                            <button className="btn-action-blue">SHOP NOW <FaArrowRight /></button>
                        </div>
                    </aside>
                </div>
                <div className="macbook-promo-footer">
                    <div className="mac-text-side">
                        <span className="mac-badge-save">SAVE UP TO $200.00</span>
                        <h2>Macbook Pro</h2>
                        <p>Apple M1 Max Chip. 32GB Unified Memory, 1TB SSD Storage</p>
                        <button className="btn-action-orange large-btn">SHOP NOW <FaArrowRight /></button>
                    </div>
                    <div className="mac-img-side">
                        <div className="price-bubble-float">$1999</div>
                        <img src={card10} alt="Macbook Pro" />
                    </div>
                </div>

            </div>
        </section>
    );
};
const ProductItem = ({ img, tag, tagType, name, price, oldPrice, rate }) => (
    <div className="acc-single-card">
        {tag && <span className={`acc-badge ${tagType}`}>{tag}</span>}
        <div className="acc-img-box">
            <img src={img} alt={name} />
            <div className="acc-hover-layer">
                <button className="h-circle"><FaRegHeart /></button>
                <button className="h-circle"><FaShoppingCart /></button>
                <button className="h-circle orange-bg"><FaRegEye /></button>
            </div>
        </div>
        <div className="acc-card-info">
            <div className="acc-stars-row">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                <span className="acc-count">({rate})</span>
            </div>
            <h5 className="acc-name">{name}</h5>
            <div className="acc-price-row">
                {oldPrice && <span className="acc-old">${oldPrice}</span>}
                <span className="acc-new">${price}</span>
            </div>
        </div>
    </div>
);

export default Card;