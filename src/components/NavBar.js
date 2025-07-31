import "./navBar.css";
import React from "react";
import { Link } from "react-router-dom";
import {
  FaDumbbell,
  FaCog,
  FaHome,
  FaCalendarAlt,
  FaHistory,
  FaPalette,
} from "react-icons/fa";

const NavBar = () => {

  return (
    <header>
      <div className="navbar">
        <div className="logo-wrapper">
          <FaDumbbell />
          <h4>Tracker</h4>
        </div>
        <div className="session-wrapper">
          <div className="wrapper">
            <FaHome />
            <h4>Dashboard</h4>
          </div>
          <div className="wrapper">
            <FaCalendarAlt />
            <h4>Workout</h4>
          </div>
          <div className="wrapper">
            <FaHistory />
            <h4>History</h4>
          </div>
          <div className="wrapper">
            <FaCog />
            <h4>Settings</h4>
          </div>
        </div>
        <div className="theme-wrapper">
          <FaPalette />
        </div>
      </div>
    </header>
  );
};

export default NavBar;
