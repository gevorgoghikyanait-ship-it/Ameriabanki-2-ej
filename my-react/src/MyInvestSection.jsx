import React from "react";
import "./MyInvestSection.css";

export default function MyInvestSection() {
return (
<section className="myinvest-section">
<div className="myinvest-container">
<div className="myinvest-content">
<h2 className="myinvest-title">Կառավարեք Ձեր պորտֆելը MyInvest-ով</h2>
<p className="myinvest-description">
Դիտե՛ք Ձեր հավելյալ պարտատոմսերի պորտֆելը, ստացե՛ք վերլուծական
տեղեկատվություն, հետևե՛ք շահութաբերության փոփոխություններին ու
ստացե՛ք ակնթարթային ծանուցումներ:
</p>
<a href="#my-ameria" className="myinvest-btn">
MyAmeria
</a>
</div>

    <div className="myinvest-image-wrapper">
      <img
        src="https://ameriabank.am/Portals/0/Images/internal-pages/mobile-myinvest.png"
        alt="Կառավարեք Ձեր պորտֆելը MyInvest-ով"
        className="myinvest-image"
      />
    </div>
  </div>
</section>
);
}