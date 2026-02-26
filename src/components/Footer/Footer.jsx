import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__grid">
                    <div className="footer__col">
                        <div className="footer__logo">
                            <span className="logo-icon">C</span>
                            <span className="logo-text">CLICON</span>
                        </div>
                        <div className="footer__contact">
                            <p className="contact-label">Customer Supports:</p>
                            <h4 className="contact-phone">(629) 555-0129</h4>
                            <p className="contact-address">
                                4517 Washington Ave. <br />
                                Manchester, Kentucky 39495
                            </p>
                            <p className="contact-email">info@kinbo.com</p>
                        </div>
                    </div>
                    <div className="footer__col">
                        <h4 className="footer__title">TOP CATEGORY</h4>
                        <ul className="footer__list">
                            <li>Computer & Laptop</li>
                            <li>SmartPhone</li>
                            <li>Headphone</li>
                            <li className="active-link"><span></span> Accessories</li>
                            <li>Camera & Photo</li>
                            <li>TV & Homes</li>
                            <li className="browse-all">Browse All Product <span className="arrow">→</span></li>
                        </ul>
                    </div>
                    <div className="footer__col">
                        <h4 className="footer__title">QUICK LINKS</h4>
                        <ul className="footer__list">
                            <li>Shop Product</li>
                            <li>Shoping Cart</li>
                            <li>Wishlist</li>
                            <li>Compare</li>
                            <li>Track Order</li>
                            <li>Customer Help</li>
                            <li>About Us</li>
                        </ul>
                    </div>
                    <div className="footer__col">
                        <h4 className="footer__title">DOWNLOAD APP</h4>
                        <div className="app-buttons">
                            <div className="app-btn">
                                <div className="app-icon">▶</div>
                                <div className="app-text">
                                    <span>Get it now</span>
                                    <strong>Google Play</strong>
                                </div>
                            </div>
                            <div className="app-btn">
                                <div className="app-icon"></div>
                                <div className="app-text">
                                    <span>Get it now</span>
                                    <strong>App Store</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footer__col">
                        <h4 className="footer__title">POPULAR TAG</h4>
                        <div className="tags-container">
                            <div className="tag">Game</div>
                            <div className="tag">iPhone</div>
                            <div className="tag">TV</div>
                            <div className="tag">Asus Laptops</div>
                            <div className="tag">Macbook</div>
                            <div className="tag">SSD</div>
                            <div className="tag active-tag">Graphics Card</div>
                            <div className="tag">Power Bank</div>
                            <div className="tag">Smart TV</div>
                            <div className="tag">Speaker</div>
                            <div className="tag">Tablet</div>
                            <div className="tag">Microwave</div>
                            <div className="tag">Samsung</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer__bottom">
                <p>Kinbo - eCommerce Template © 2021. Design by Templatecookie</p>
            </div>
        </footer>
    );
};

export default Footer;