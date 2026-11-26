import React from "react";
import "./Header.css";

export default function Header() {
return (
<header className="ameria-header">
{/* Ամենավերևի օժանդակ շերտ */}
<div className="top-bar">
<div className="header-container top-bar-inner">
<nav className="segment-nav">
<a href="#individuals">ԱՆՀԱՏՆԵՐԻՆ</a>
<a href="#business">ԲԻԶՆԵՍԻՆ</a>
<a href="#investment" className="active">
ՆԵՐԴՐՈՒՄԱՅԻՆ
</a>
</nav>

      <div className="top-utilities">
        <a href="#my-invest" className="utility-link">
          My Invest
        </a>
        <a href="#about" className="utility-link">
          Բանկի մասին
        </a>
        <a href="tel:+37410561111" className="utility-link phone">
          +374 10 56 11 11
        </a>
        <button type="button" className="icon-btn" aria-label="Մասնաճյուղեր">
          📍
        </button>
        <button type="button" className="icon-btn" aria-label="Որոնում">
          🔍
        </button>
        <button type="button" className="lang-btn">
          ՀԱՅ ▾
        </button>
      </div>
    </div>
  </div>

  {/* Հիմնական նավիգացիոն շերտ */}
  <div className="main-bar">
    <div className="header-container main-bar-inner">
      <a href="/" className="logo">
        <img
          src="https://ameriabank.am/Portals/0/Logo/Ameriabank%20green.svg?ver=2020-06-23-132200-427"
          alt="Ameriabank"
          className="logo-img"
        />
      </a>

      <nav className="main-nav">
        <a href="#capital-markets">Կապիտալի շուկաներ</a>
        <a href="#ma">Ձեռքբերումներ և միաձուլումներ</a>
        <a href="#corporate-finance">Կորպորատիվ ֆինանսներ</a>
        <a href="#brokerage">Բրոքերային ծառայություններ</a>
        <a href="#more">Ավելին</a>
      </nav>

      <a href="#online-banking" className="online-banking-btn">
        Օնլայն բանկինգ <span>›</span>
      </a>
    </div>
  </div>
</header>
);
}