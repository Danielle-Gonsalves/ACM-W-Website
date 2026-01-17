import React, { useRef } from 'react';
import { gsap } from 'gsap';
import './Navbar.css';
// Steps out of 'components', into 'assets/images'
import logoImg from "../assets/images/acmw.png"; 

const Navbar = () => {
  const pillRef = useRef(null);

  const handleNavHover = (e, isEnter) => {
    const target = e.currentTarget;
    const link = target.querySelector('a');

    if (isEnter) {
      const { offsetLeft, offsetWidth } = target;

      gsap.set(pillRef.current, { 
        left: offsetLeft, 
        width: offsetWidth 
      });

      gsap.fromTo(pillRef.current, 
        { opacity: 0, scale: 0.4 }, 
        { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out", overwrite: 'auto' }
      );

      gsap.to(link, { color: "#3b82f6", scale: 1.05, duration: 0.3, overwrite: 'auto' });
    } else {
      gsap.to(pillRef.current, { opacity: 0, scale: 0.8, duration: 0.3, overwrite: 'auto' });
      gsap.to(link, { color: "rgba(255, 255, 255, 0.7)", scale: 1, duration: 0.3, overwrite: 'auto' });
    }
  };

  return (
    <div className="nav-wrapper">
      <img src={logoImg} alt="Logo" className="nav-logo-img" />
      <nav className="navbar glass-container">
        <ul className="nav-links">
          <div className="nav-active-pill" ref={pillRef}></div>
          {/* IDs mapped to match App.jsx sections */}
          <li onMouseEnter={(e) => handleNavHover(e, true)} onMouseLeave={(e) => handleNavHover(e, false)}>
            <a href="#home">Home</a>
          </li>
          <li onMouseEnter={(e) => handleNavHover(e, true)} onMouseLeave={(e) => handleNavHover(e, false)}>
            <a href="#team">Team</a>
          </li>
          <li onMouseEnter={(e) => handleNavHover(e, true)} onMouseLeave={(e) => handleNavHover(e, false)}>
            <a href="#event">Event</a>
          </li>
          <li onMouseEnter={(e) => handleNavHover(e, true)} onMouseLeave={(e) => handleNavHover(e, false)}>
            <a href="#gallery">Gallery</a>
          </li>
          <li onMouseEnter={(e) => handleNavHover(e, true)} onMouseLeave={(e) => handleNavHover(e, false)}>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;