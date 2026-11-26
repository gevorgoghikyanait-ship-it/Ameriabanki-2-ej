import React from "react";
import "./Services.css";

export default function Services() {
return (
<section className="services-section">
<div className="services-container">
{/* Առաջին քարտ */}
<div className="service-card">
<div className="service-card-content">
<h2 className="service-title">Կապիտալի շուկաներ</h2>
<p className="service-description">
Մեր բարձրակարգ նվիրված թիմի կողմից իրականացվող՝ ձեր բազմաթիվ
ֆինանսավորման և հաճախ հրատապ փոխարժեքի մեր մոտ իրականացվող
հնարավորություններից ձեր ստացվող տեղեկատվության հետ
տեղեկացեք՝ արդյո՞ք ձեր բիզնեսը պատրաստ է ծավալվել նոր
մակարդակներում ֆինանսավորման մեր ծառայությունների միջոցով:
</p>
<a href="#capital-markets-more" className="service-btn">
Իմանալ ավելին
</a>
</div>

      <div className="service-illustration">
        {/* Փազլի վեկտորային պատկեր */}
        <svg
          width="140"
          height="140"
          viewBox="0 0 140 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Վերևի ձախ փազլ */}
          <path
            d="M25 32H55V42C58 42 61 44 61 47.5C61 51 58 53 55 53V65H25V32Z"
            fill="#D4DCE4"
          />
          {/* Ներքևի ձախ փազլ */}
          <path
            d="M25 69H55V102H43C43 99 41 96 37.5 96C34 96 32 99 32 102H25V69Z"
            fill="#C4CFD9"
          />
          {/* Վերևի աջ փազլ */}
          <path
            d="M59 32H92V65H80C80 62 78 59 74.5 59C71 59 69 62 69 65H59V53C62 53 65 51 65 47.5C65 44 62 42 59 42V32Z"
            fill="#CBD5DF"
          />
          {/* Ներքևի աջ կանաչ շեշտադրումով փազլ */}
          <path
            d="M68 74H98V104H68V92C65 92 62 90 62 86.5C62 83 65 81 68 81V74Z"
            fill="#B8C5D1"
          />
          <path
            d="M90 96L106 84V104H90V96Z"
            fill="#6AB92E"
          />
        </svg>
      </div>
    </div>

    {/* Երկրորդ քարտ */}
    <div className="service-card">
      <div className="service-card-content">
        <h2 className="service-title">Ձեռքբերումներ և միաձուլումներ</h2>
        <p className="service-description">
          Մենք կօգնենք բարձրակարգ կառավարել ձեռքբերման և միաձուլման
          գործընթացները, նվազագույնի կհասցնենք ռիսկերը և դրանցից քաղելու
          քեզ օգուտները:
        </p>
        <a href="#ma-more" className="service-btn">
          Իմանալ ավելին
        </a>
      </div>

      <div className="service-illustration">
        {/* Դիագրամի վեկտորային պատկեր */}
        <svg
          width="140"
          height="140"
          viewBox="0 0 140 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="72" cy="70" r="46" fill="#D5DDE5" />
          <path
            d="M72 24C97.4 24 118 44.6 118 70H72V24Z"
            fill="#C2CCD6"
          />
          <rect x="46" y="72" width="10" height="22" rx="2" fill="#FFFFFF" />
          <rect x="62" y="60" width="10" height="34" rx="2" fill="#FFFFFF" />
          <rect x="78" y="48" width="10" height="46" rx="2" fill="#FFFFFF" />
          <path
            d="M44 64L64 46L76 52L94 34"
            stroke="#8F9CA8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M86 34H94V42"
            stroke="#8F9CA8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  </div>
</section>
);
}