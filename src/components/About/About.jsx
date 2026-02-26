import React from 'react';
import './About.css';
import {
  FaArrowRight, FaStar, FaRegHeart, FaRegEye, FaShoppingCart
} from "react-icons/fa";
import about1 from './images/about1.png';
import about2 from './images/about2.png';
import about3 from './images/about3.png';
import about5 from './images/about5.png';
import about6 from './images/about6.png';
import about7 from './images/about7.png';
import about8 from './images/about8.png';
import about9 from './images/about9.png';
import about10 from './images/about10.png';
import about11 from './images/about11.png';
import about12 from './images/about12.png';
import about13 from './images/about13.png';
import about14 from './images/about14.png';
import about15 from './images/about15.png';

const About = () => {
  return (
    <div className="about-container">
      <div className="container">
        <div className="about__header">
          <div className="header-left">
            <h2 className="title">Best Deals</h2>
            <div className="timer-wrapper">
              <span>Deals ends in</span>
              <div className="timer-box">16d : 21h : 57m : 23s</div>
            </div>
          </div>
          <a href="#" className="browse-link">Browse All Product <FaArrowRight /></a>
        </div>
        <div className="main-grid">
          <div className="big-card">
            <div className="badges">
              <span className="badge-off">32% OFF</span>
              <span className="badge-hot">HOT</span>
            </div>
            <div className="big-card__img"><img src={about1} alt="Product 1" /></div>
            <div className="big-card__info">
              <div className="stars"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /> <span>(52,677)</span></div>
              <h3>Xbox Series S - 512GB SSD Console with Wireless Controller</h3>
              <p className="price-row"><span className="old-price">$865.99</span> <span className="new-price">$442.12</span></p>
              <p className="desc">Games built using the Xbox Series X|S development kit showcase unparalleled load times.</p>
              <div className="actions">
                <button className="icon-btn"><FaRegHeart /></button>
                <button className="add-cart-btn"><FaShoppingCart /> ADD TO CARD</button>
                <button className="icon-btn"><FaRegEye /></button>
              </div>
            </div>
          </div>
          <div className="mini-grid">
            <div className="mini-card">
              <div className="mini-img-box">
                <span className="mini-tag sold">SOLD OUT</span>
                <img src={about2} alt="" />
                <div className="hover-actions">
                  <button className="h-btn"><FaRegHeart /></button>
                  <button className="h-btn orange"><FaShoppingCart /></button>
                  <button className="h-btn"><FaRegEye /></button>
                </div>
              </div>
              <div className="mini-info"><h4>Bose Sport Earbuds - Wireless</h4><p className="mini-price">$2,300</p></div>
            </div>

            <div className="mini-card">
              <div className="mini-img-box"><img src={about3} alt="" /></div>
              <div className="mini-info"><h4>Simple Mobile 4G LTE Smartphone</h4><p className="mini-price">$220</p></div>
            </div>

            <div className="mini-card">
              <div className="mini-img-box"><span className="mini-tag off">19% OFF</span><img src={about7} alt="" /></div>
              <div className="mini-info"><h4>4K UHD LED Smart TV</h4><p className="mini-price"><span className="old">$865</span> $1,50</p></div>
            </div>

            <div className="mini-card">
              <div className="mini-img-box"><img src={about5} alt="" /></div>
              <div className="mini-info"><h4>Sony DSCHX8 High Zoom Camera</h4><p className="mini-price">$1,200</p></div>
            </div>

            <div className="mini-card">
              <div className="mini-img-box"><img src={about6} alt="" /></div>
              <div className="mini-info"><h4>Dell Optiplex 7000 All-in-One</h4><p className="mini-price">$299</p></div>
            </div>

            <div className="mini-card">
              <div className="mini-img-box"><img src={about7} alt="" /></div>
              <div className="mini-info"><h4>Portable Washing Machine, 11lbs</h4><p className="mini-price"><span className="old">$865</span> $70</p></div>
            </div>

            <div className="mini-card">
              <div className="mini-img-box"><span className="mini-tag hot">HOT</span><img src={about8} alt="" /></div>
              <div className="mini-info"><h4>2-Barrel Carburetor Engine</h4><p className="mini-price">$160</p></div>
            </div>

            <div className="mini-card">
              <div className="mini-img-box"><span className="mini-tag off">32% OFF</span><img src={about9} alt="" /></div>
              <div className="mini-info"><h4>JBL FLIP 4 Waterproof Speaker</h4><p className="mini-price"><span className="old">$360</span> $250</p></div>
            </div>
          </div>
        </div>
        <div className="categories-section">
          <h2 className="section-title-center">Shop with Categories</h2>
          <div className="categories-grid">
            <div className="category-item"><img src={about10} alt="" /><p>Computer & Laptop</p></div>
            <div className="category-item"><img src={about11} alt="" /><p>SmartPhone</p></div>
            <div className="category-item"><img src={about12} alt="" /><p>Headphones</p></div>
            <div className="category-item"><img src={about13} alt="" /><p>Accessories</p></div>
            <div className="category-item"><img src={about14} alt="" /><p>Camera & Photo</p></div>
            <div className="category-item"><img src={about15} alt="" /><p>TV & Homes</p></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;