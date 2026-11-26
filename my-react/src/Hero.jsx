import React from "react";
import "./Hero.css";

export default function Hero() {
return (
<section className="hero-section">
<div className="hero-container">
<div className="hero-content">
<span className="hero-hashtag">#ԲԱՆԿԱՅԻՆՆԵՐԴՐՈՒՄԱՅԻՆ</span>
<h1 className="hero-title">Դեպի նոր շուկաներ</h1>
<p className="hero-subtitle">Իրականացրու քո մեծ նախագծերը</p>
</div>

    <div className="hero-image-wrapper">
      <img
        src="https://ameriabank.am/Portals/0/Images/investment/investment-banner.png"
        alt="Դեպի նոր շուկաներ"
        className="hero-image"
      />
    </div>
  </div>
</section>
);
}