
import React from "react";
import developerPng from "./images/dev-png.png";

const Contact = () => {
  return (
    <div className="contactUs-main-container">
      <div className="contactUs-left-para">
        <h3>Let's get in touch</h3>
        <i className="fa fa-envelope"></i>
        <a className="mail-links" href="mailto:pritirajbhar672@gmai.com">
          Email:
          pritirajbharl672@gmai.com
                 </a>

        <i className="fa fa-linkedin"></i>
        <a className="mail-links" href="https://www.linkedin.com/in/kashiekzmi/">
          Linkedin User Name: Priti Rajbhar
        </a>

        <i className="fa fa-github"></i>
        <a className="mail-links" href="https://github.com/KaShiekzmi">
         Github: Priti Rajbhar
        </a>

        <i className="fa fa-instagram"></i>
        <a className="mail-links" href="https://www.instagram.com/nandujais_3114">
          Instagram:@pritirajbhar_96
        </a>

        <i className="fa fa-phone"></i>
        <a className="mail-links" href="tel:+923019583959">
          Mobile Number:+91 9336435184
        </a>
      </div>
      <div className="contactUs-pic">
        <img src={developerPng} alt="Profile"/>
      </div>
    </div>
  );
};

export default Contact;
