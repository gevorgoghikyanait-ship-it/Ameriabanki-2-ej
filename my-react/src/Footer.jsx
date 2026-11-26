import React from "react";
import "./Footer.css";

export default function Footer() {
const columns = [
[
"Գլխավոր",
"Բանկի մասին",
"Բանկի ֆինանսական ցուցանիշները",
"Հաշվետվություններ",
"Կառավարման մարմիններ",
"Կորպորատիվ կառավարում",
"Բանկի ֆինանսական ակտիվները",
"Գնումներ",
"Ապահովագրական գործակալություն և բանկային",
"ծառայություններ",
"Մասնաճյուղեր և բանկոմատներ",
"Բաժնետոմսեր և ներդրումներ",
"Բանկի կայունության զեկույց",
"Ամերիա Օգնական",
"Հետաքրքիր է իմանալ",
],
[
"Մեր կայքին հետևելու համար",
"Նորություններ",
"Քաղաք",
"ԿԱՏ (CSR)",
"Հաշվետվությունների տրամադրման կարգ",
"Արխիվ",
"Բանկի կողմից օտարվող գույք",
"Գործընկերներ",
"Իրավական ակտեր",
"Ֆինանսական և այլ հաշվետվություններ",
"Հաշվետվությունների տրամադրման կարգ",
"Կարգավորիչի/բորսայի օգտակար հղումներ",
"Կայք",
"Հաճախ տրվող հարցեր և պատասխաններ",
"Աշխատանքային հնարավորություններ",
"Օգտակար հղումներ",
"Ֆինանսական անվտանգության և",
"խորհրդատվություն",
"Տարեկան զեկույց",
"Stop գործարքներ",
],
[
"Ապահովագրություն",
"Փոխարժեքներ",
"Կապ",
"Հետադարձ կապ",
"Եղեք մեզ հետ",
"Արագ վճարումներ",
"Աշխատանքային օրեր",
],
];

return (
<footer className="ameria-footer">
<div className="footer-container">
{/* Վերին մաս՝ լոգո, նավիգացիոն սյուներ և կոնտակտներ */}
<div className="footer-top">
<div className="footer-brand">
<a href="/" className="footer-logo-link">
<img
src="https://ameriabank.am/Portals/0/Logo/Ameriabank%20green.svg?ver=2020-06-23-132200-427"
alt="Ameriabank"
className="footer-logo-img"
/>
</a>
</div>

      <div className="footer-columns">
        {columns.map((col, colIndex) => (
          <ul key={colIndex} className="footer-col-list">
            {col.map((item, itemIndex) => (
              <li key={itemIndex}>
                <a href={`#footer-${colIndex}-${itemIndex}`}>{item}</a>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div className="footer-contacts">
        <div className="contact-item">
          <span className="contact-icon">📍</span>
          <div>
            <div className="contact-label">ԳԼԽԱՍԵՆՅԱԿ</div>
            <div className="contact-value">
              Վազգեն Սարգսյան 2, Երևան 0010, ՀՀ
            </div>
          </div>
        </div>

        <div className="contact-item">
          <span className="contact-icon">📞</span>
          <div>
            <div className="contact-label">Հեռախոսահամար</div>
            <a href="tel:+37410561111" className="contact-value">
              (+37410) 56 11 11 կամ (+37412) 561111
            </a>
          </div>
        </div>

        <div className="contact-item">
          <span className="contact-icon">✉️</span>
          <div>
            <a href="mailto:info@ameriabank.am" className="contact-value">
              info@ameriabank.am
            </a>
          </div>
        </div>
      </div>
    </div>

    {/* Սոցիալական հղումներ */}
    <div className="footer-socials">
      <a href="#facebook" aria-label="Facebook">f</a>
      <a href="#linkedin" aria-label="LinkedIn">in</a>
      <a href="#youtube" aria-label="YouTube">▶</a>
      <a href="#instagram" aria-label="Instagram">◎</a>
      <a href="#telegram" aria-label="Telegram">✈</a>
      <a href="#x" aria-label="X">𝕏</a>
      <a href="#tiktok" aria-label="TikTok">♪</a>
    </div>

    {/* Ներքևի իրավական տող */}
    <div className="footer-bottom">
      <p className="footer-legal">
        © 2007-2026 ԱՄԵՐԻԱԲԱՆԿ: ԲՈԼՈՐ ԻՐԱՎՈՒՆՔՆԵՐԸ ՊԱՇՏՊԱՆՎԱԾ ԵՆ: TERMS OF USE | PRIVACY STATEMENT
      </p>
      <p className="footer-note">
        Ամերիաբանկը վերահսկվում է ՀՀ ԿԲ կողմից
      </p>
    </div>
  </div>
</footer>
);
}