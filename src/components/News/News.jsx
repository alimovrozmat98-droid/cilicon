import React from 'react';
import './News.css';
import news1 from './images/news1.png';
import news2 from './images/news2.png';
import news3 from './images/news3.png';
import news4 from './images/news4.png';
import news5 from './images/news5.png';
import news6 from './images/news6.png';
import news7 from './images/news7.png';
import news8 from './images/news8.png';
import news9 from './images/news9.png';
import news10 from './images/news10.png';
import news11 from './images/news11.png';
import news12 from './images/news12.png';
import news13 from './images/news13.png';
import news14 from './images/news14.png';
import news15 from './images/news15.png';

const News = () => {
    return (
        <div className="news-main-section">
            <div className="container">
                <div className="products-grid-top">
                    <div className="product-column">
                        <h4 className="column-header">FLASH SALE TODAY</h4>
                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news1} alt="Bose" /></div>
                            <div className="mini-item-info">
                                <p>Bose Sport Earbuds - Wireless Earphones</p>
                                <span>$1,500</span>
                            </div>
                        </div>

                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news2} alt="Mobile" /></div>
                            <div className="mini-item-info">
                                <p>Simple Mobile 4G LTE Prepaid Smartphone</p>
                                <span>$1,500</span>
                            </div>
                        </div>

                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news3} alt="TV" /></div>
                            <div className="mini-item-info">
                                <p>4K UHD LED Smart TV with Chromecast</p>
                                <span>$1,500</span>
                            </div>
                        </div>
                    </div>

                    <div className="product-column">
                        <h4 className="column-header">BEST SELLERS</h4>

                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news4} alt="Samsung" /></div>
                            <div className="mini-item-info">
                                <p>Samsung Electronics Samsung Galaxy S21 5G</p>
                                <span>$1,500</span>
                            </div>
                        </div>

                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news5} alt="Camera" /></div>
                            <div className="mini-item-info">
                                <p>Simple Mobile 5G LTE Galaxy 12 Mini 512GB</p>
                                <span>$1,500</span>
                            </div>
                        </div>

                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news6} alt="Sony" /></div>
                            <div className="mini-item-info">
                                <p>Sony DSCHX8 High Zoom Point & Shoot Camera</p>
                                <span>$1,500</span>
                            </div>
                        </div>
                    </div>

                    <div className="product-column">
                        <h4 className="column-header">TOP RATED</h4>

                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news7} alt="Washing" /></div>
                            <div className="mini-item-info">
                                <p>Portable Washing Machine, 11lbs capacity</p>
                                <span>$1,500</span>
                            </div>
                        </div>

                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news8} alt="Drone" /></div>
                            <div className="mini-item-info">
                                <p>Sony DSCHX8 High Zoom Point & Shoot Camera</p>
                                <span>$1,500</span>
                            </div>
                        </div>

                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news9} alt="Dell" /></div>
                            <div className="mini-item-info">
                                <p>Dell Optiplex 7000x7480 All-in-One Monitor</p>
                                <span>$1,500</span>
                            </div>
                        </div>
                    </div>
                    <div className="product-column">
                        <h4 className="column-header">NEW ARRIVAL</h4>

                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news10} alt="Earbuds" /></div>
                            <div className="mini-item-info">
                                <p>TOZO T6 True Wireless Earbuds Bluetooth</p>
                                <span>$1,500</span>
                            </div>
                        </div>

                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news11} alt="JBL" /></div>
                            <div className="mini-item-info">
                                <p>JBL FLIP 4 - Waterproof Portable Bluetooth</p>
                                <span>$1,500</span>
                            </div>
                        </div>

                        <div className="mini-item">
                            <div className="mini-item-img"><img src={news12} alt="Cam" /></div>
                            <div className="mini-item-info">
                                <p>Wyze Cam Pan v2 1080p Pan/Tilt/Zoom Wi-Fi</p>
                                <span>$1,500</span>
                            </div>
                        </div>
                    </div>
                </div>
                <h2 className="latest-news-title">Latest News</h2>
                <div className="latest-news-grid">
                    <div className="news-big-card">
                        <div className="news-img-holder"><img src={news13} alt="Watch" /></div>
                        <div className="news-content">
                            <div className="news-meta">
                                <span>Kristin</span> <span>19Dec, 2013</span> <span>453</span>
                            </div>
                            <h3>Cras nisl dolor, accumsan et metus sit amet, vulputate condimentum dolor.</h3>
                            <p>Maecenas scelerisque, arcu quis tempus egestas, ligula diam molestie lectus.</p>
                            <button className="read-more">READ MORE <span>→</span></button>
                        </div>
                    </div>
                    <div className="news-big-card">
                        <div className="news-img-holder"><img src={news14} alt="Circuit" /></div>
                        <div className="news-content">
                            <div className="news-meta">
                                <span>Robert</span> <span>28 Nov, 2015</span> <span>738</span>
                            </div>
                            <h3>Curabitur pulvinar aliquam lectus, non blandit erat mattis vitae.</h3>
                            <p>Mauris scelerisque odio id rutrum volutpat. Pellentesque urna odio.</p>
                            <button className="read-more">READ MORE <span>→</span></button>
                        </div>
                    </div>
                    <div className="news-big-card">
                        <div className="news-img-holder"><img src={news15} alt="Phone" /></div>
                        <div className="news-content">
                            <div className="news-meta">
                                <span>Arlene</span> <span>9 May, 2014</span> <span>826</span>
                            </div>
                            <h3>Curabitur massa orci, consectetur et blandit ac, auctor et tellus.</h3>
                            <p>Pellentesque vestibulum lorem vel gravida aliquam. Morbi porta.</p>
                            <button className="read-more">READ MORE <span>→</span></button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default News;