import React from "react";
import "./IssuanceBanner.css";

export default function IssuanceBanner() {
return (
<section className="issuance-section">
<div className="issuance-container">
<div className="issuance-content">
<h2 className="issuance-title">
Արժեթղթերի թողարկումներ և տեղաբաշխումներ
</h2>
<p className="issuance-subtitle">
Ճանաչողությունը գործընկերների շրջանակներում և ընթացիկ տեղաբաշխումներից.
</p>
<a href="#past-transactions" className="issuance-btn">
Դիտել գործարքները
</a>
</div>

    <div className="issuance-image-wrapper">
      <img
        src="https://ameriabank.am/Portals/0/Images/investment/investment-history.png"
        alt="Արժեթղթերի թողարկումներ և տեղաբաշխումներ"
        className="issuance-image"
      />
    </div>
  </div>
</section>
);
}