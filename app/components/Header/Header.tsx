"use client";

import React from "react";
import "./Header.css";
import TopBar from "./Topbar";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import Image from "next/image";

const Header = () => {
  return (
    <header>
  
      <TopBar />

      <div className="navbar container">
        <div className="logo">
          <Image
              src="/elogo.png"      
              alt="Essential Logo"
              width={160}            
              height={40}
              priority              
            />
        </div>
        <div className="nav-right">
          <nav className="nav-links">
            <a href="#" className="active">HOMEPAGE</a>
            <a href="#">SHOP</a>
            <a href="#">BLOG</a>
            <a href="#">CONTACT</a>
            <a href="#">MY ACCOUNT</a>
          </nav>

          <div className="cart-icon">
            <ShoppingBagOutlinedIcon />
            <span className="cart-count">0</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
