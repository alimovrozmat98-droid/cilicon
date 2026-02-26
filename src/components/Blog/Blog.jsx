import React from 'react'
import './Blog.css'
import { FaStar, FaArrowRight } from "react-icons/fa"
import blog1 from './images/blog1.jpg'
import blog2 from './images/blog2.png'
import blog3 from './images/blog3.png'
import blog4 from './images/blog4.png'
import blog5 from './images/blog5.png'
import blog6 from './images/blog6.png'
import blog7 from './images/blog7.png'
import blog8 from './images/blog8.png'
import blog9 from './images/blog9.png'
import blog10 from './images/blog10.png'

const Blog = () => {
    return (
        <section className="blog-section">
            <div className="container">
                <div className="main-content-flex">
                    <div className="side-ad-banner">
                        <div className="ad-content">
                            <p className="ad-sub">COMPUTER & ACCESSORIES</p>
                            <h2 className="ad-title">32% Discount</h2>
                            <p className="ad-desc">For all electronics products</p>
                            <div className="ad-timer">
                                <span>Offers ends in:</span>
                                <div className="ad-badge">ENDS OF CHRISTMAS</div>
                            </div>
                            <button className="ad-btn">SHOP NOW <FaArrowRight /></button>
                        </div>
                        <div className="ad-img-box">
                            <img src={blog1} alt="Banner" />
                        </div>
                    </div>
                    <div className="products-container">
                        <div className="products-top-nav">
                            <h3 className="section-title">Featured Products</h3>
                            <div className="nav-links">
                                <span className="nav-l active">All Product</span>
                                <span className="nav-l">Smart Phone</span>
                                <span className="nav-l">Laptop</span>
                                <span className="nav-l">Headphone</span>
                                <span className="nav-l">TV</span>
                                <a href="#" className="nav-browse">Browse All Product <FaArrowRight /></a>
                            </div>
                        </div>
                        <div className="products-grid">
                            <div className="product-card">
                                <span className="tag hot">HOT</span>
                                <div className="card-img-box"><img src={blog2} alt="" /></div>
                                <div className="card-body">
                                    <div className="card-stars"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /> <span>(738)</span></div>
                                    <h4 className="card-name">TOZO T6 True Wireless Earbuds Bluetooth Headphon...</h4>
                                    <p className="card-price">$70</p>
                                </div>
                            </div>
                            <div className="product-card">
                                <div className="card-img-box"><img src={blog3} alt="" /></div>
                                <div className="card-body">
                                    <div className="card-stars"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /> <span>(536)</span></div>
                                    <h4 className="card-name">Samsung Electronics Samsung Galaxy S21 5G</h4>
                                    <p className="card-price">$2,300</p>
                                </div>
                            </div>
                            <div className="product-card">
                                <span className="tag best">BEST DEALS</span>
                                <div className="card-img-box"><img src={blog4} alt="" /></div>
                                <div className="card-body">
                                    <div className="card-stars"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /> <span>(423)</span></div>
                                    <h4 className="card-name">Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/6...</h4>
                                    <p className="card-price">$360</p>
                                </div>
                            </div>
                            <div className="product-card">
                                <div className="card-img-box"><img src={blog5} alt="" /></div>
                                <div className="card-body">
                                    <div className="card-stars"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /> <span>(816)</span></div>
                                    <h4 className="card-name">Portable Wshing Machine, 11lbs capacity Model 18NMF...</h4>
                                    <p className="card-price">$80</p>
                                </div>
                            </div>
                            <div className="product-card">
                                <div className="card-img-box"><img src={blog6} alt="" /></div>
                                <div className="card-body">
                                    <div className="card-stars"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /> <span>(647)</span></div>
                                    <h4 className="card-name">Wired Over-Ear Gaming Headphones with USB</h4>
                                    <p className="card-price">$1,500</p>
                                </div>
                            </div>
                            <div className="product-card">
                                <span className="tag off">25% OFF</span>
                                <div className="card-img-box"><img src={blog7} alt="" /></div>
                                <div className="card-body">
                                    <div className="card-stars"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /> <span>(877)</span></div>
                                    <h4 className="card-name">Polaroid 57-Inch Photo/Video Tripod with Deluxe Tripod Ca...</h4>
                                    <p className="card-price"><span className="old">$1600</span> $1,200</p>
                                </div>
                            </div>
                            <div className="product-card is-hovered">
                                <div className="card-img-box">
                                    <img src={blog8} alt="" />
                                </div>
                                <div className="card-body">
                                    <div className="card-stars"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /> <span>(426)</span></div>
                                    <h4 className="card-name">Dell Optiplex 7000x7480 All-in-One Computer Monitor</h4>
                                    <p className="card-price">$250</p>
                                </div>
                            </div>
                            <div className="product-card">
                                <span className="tag sale">SALE</span>
                                <div className="card-img-box"><img src={blog10} alt="" /></div>
                                <div className="card-body">
                                    <div className="card-stars"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /> <span>(583)</span></div>
                                    <h4 className="card-name">4K UHD LED Smart TV with Chromecast Built-in</h4>
                                    <p className="card-price">$220</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bottom-promo-row">
                    <div className="promo-box grey-bg">
                        <div className="promo-info">
                            <span className="badge-blue">INTRODUCING</span>
                            <h3>New Apple Homepod Mini</h3>
                            <p>Jam-packed with innovation, HomePod mini delivers unexpectedly.</p>
                            <button className="shop-btn">SHOP NOW <FaArrowRight /></button>
                        </div>
                        <div className="promo-img-wrapper">
                            <img src={blog9} alt="" className="img-apple" />
                        </div>
                    </div>
                    <div className="promo-box black-bg">
                        <div className="promo-info">
                            <span className="badge-yellow">INTRODUCING NEW</span>
                            <h3>Xiaomi Mi 11 Ultra 12GB+256GB</h3>
                            <p>*Data provided by internal laboratories. Industry measurement.</p>
                            <button className="shop-btn">SHOP NOW <FaArrowRight /></button>
                        </div>
                        <div className="price-bubble">$590</div>
                        <div className="promo-img-wrapper">
                            <img src={blog10} alt="" className="img-xiaomi" />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Blog