import React from "react";
import "./AdvisoryCards.css";

export default function AdvisoryCards() {
return (
<section className="advisory-section">
<div className="advisory-container">
{/* Առաջին քարտ՝ Կորպորատիվ ֆինանսներ */}
<div className="advisory-card">
<div className="advisory-card-content">
<h2 className="advisory-title">Կորպորատիվ ֆինանսներ</h2>
<p className="advisory-description">
Մեր տրամադրության տակ ենք ֆինանսական գործիքների լայն և փորձված
գործիքների և ծառայությունների, ուղղված ոչ միայն մանրածախային
գործարքների, այլ նաև կապիտալի ներգրավման, նախագծերի կառուցման և
կապիտալի ներգրավման հիման վրա խորհրդատվության տրամադրմանը:
</p>
<a href="#corporate-finance-more" className="advisory-btn">
Իմանալ ավելին
</a>
</div>

      <div className="advisory-illustration">
        {/* Փաստաթղթի և գրիչի վեկտորային պատկեր */}
        <svg
          width="140"
          height="140"
          viewBox="0 0 140 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="72" cy="70" r="46" fill="#DCE2E8" />
          <rect
            x="44"
            y="34"
            width="48"
            height="62"
            rx="6"
            fill="#FFFFFF"
            stroke="#C3CDD7"
            strokeWidth="2"
          />
          <line
            x1="54"
            y1="50"
            x2="82"
            y2="50"
            stroke="#CFD7E0"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="54"
            y1="62"
            x2="78"
            y2="62"
            stroke="#CFD7E0"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="54"
            y1="74"
            x2="70"
            y2="74"
            stroke="#CFD7E0"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M72 88L96 64L104 72L80 96L70 98L72 88Z"
            fill="#6AB92E"
          />
        </svg>
      </div>
    </div>

    {/* Երկրորդ քարտ՝ Բրոքերային ծառայություններ */}
    <div className="advisory-card">
      <div className="advisory-card-content">
        <h2 className="advisory-title">Բրոքերային ծառայություններ</h2>
        <p className="advisory-description">
          Ուղղում ենք ստացվող մուտքային ներդրումային և ֆինանսավորման ծառայությունները.
          Ամերիաբանկի բրոքերային ծառայություններն ապահովում են արագ և հուսալի
          մուտք դեպի միջազգային և տեղական ֆինանսական շուկաներ՝ հնարավորություն
          տալով իրականացնել գործարքներ մի շարք ակտիվներով և արժույթներով՝
          կապիտալիզացնելով քո ֆինանսական և ներդրումային կարողությունները:
        </p>
        <a href="#brokerage-more" className="advisory-btn">
          Իմանալ ավելին
        </a>
      </div>

      <div className="advisory-illustration">
        {/* Բլոկային դասավորության վեկտորային պատկեր */}
        <svg
          width="140"
          height="140"
          viewBox="0 0 140 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="72" cy="70" r="46" fill="#DCE2E8" />
          <rect x="44" y="42" width="24" height="20" rx="3" fill="#FFFFFF" />
          <rect x="74" y="42" width="24" height="20" rx="3" fill="#C4CFD9" />
          <rect x="44" y="68" width="24" height="28" rx="3" fill="#C4CFD9" />
          <rect x="74" y="68" width="24" height="12" rx="3" fill="#FFFFFF" />
          <rect x="74" y="84" width="24" height="12" rx="3" fill="#6AB92E" />
        </svg>
      </div>
    </div>
  </div>
</section>
);
}