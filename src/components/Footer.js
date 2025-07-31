import React from "react";
import './global.css'

const Footer = () =>{
    return(
        <div className="footer-wrapper">
        <h4>@{new Date().getFullYear()}GymTracker. Track your progress, achieve your goals.</h4>
        </div>
    )
}

export default Footer;