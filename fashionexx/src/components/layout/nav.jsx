import React from "react";
import "./nav.css";

const Nav = () => {
  return (
    <nav>
      <div className="navdiv1">
        <div className="logo"></div>
        <div className="logotextdi">
          <h6 className="egy">EGYPT</h6>
          <h6 className="fashionweek">FASHION WEEK</h6>
        </div>
      </div>
        <div className="nav-wrapper">
            <div className="nav-dot">
                    <div className="nav-menu">
                    <a className="navtext" href="#home">HOME</a>
                    <a className="navtext" href="#work">DESIGNERS</a>
                    <a className="navtext" href="#about">SCHEDULE</a>
                    <a className="navtext" href="#contact">TICKETS</a>
                    <a className="navtext" href="#contact">ABOUT</a>
                    </div>
            </div>
        </div>
        <div className="lan"> </div>
    </nav>

  );
};

export default Nav;