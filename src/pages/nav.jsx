import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import Doctor from '../assets/image/doctor.png';
import '../assets/css/nav.css';
import { FaUser, FaPhoneAlt, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const navigate = useNavigate();
  const navbarRef = useRef(null);

  const navLinks = [
    { name: 'Home', path: '/', id: 1 },
    { name: 'Booking', path: '/booking', id: 2 },
    { name: 'Blog', path: '/blog', id: 3 },
    { name: 'Contact', path: '/contact', id: 4 }
  ];

  // Close menu on outside click or scroll
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target) && menuOpen) {
        setMenuOpen(false);
      }
    };
    const handleScroll = () => {
      if (menuOpen) setMenuOpen(false);
    };
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('scroll', handleScroll);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('scroll', handleScroll);
    };
  }, [menuOpen]);

  // Only emergency button works
  const handleEmergencyClick = () => {
    navigate('/contact');
    setMenuOpen(false);
  };

  // Framer Motion animation variants
  const menuVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: {
      opacity: 1,
      x: '0%',
      transition: { type: 'spring', stiffness: 100, damping: 20, staggerChildren: 0.1 },
    },
    exit: { opacity: 0, x: '100%', transition: { type: 'spring', stiffness: 100, damping: 20 } },
  };

  const menuItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <>
      <motion.nav
        className="navbar"
        ref={navbarRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        {/* Left: Brand */}
        <div className="nav-left">
          <motion.div className="nav-brand" whileHover={{ scale: 1.05 }}>
            <NavLink to="/" className="brand-link">
              <motion.img
                src={Doctor}
                alt="Company Logo"
                className="nav-logo"
                whileHover={{ rotate: -10 }}
              />
              <motion.span
                className="brand-name"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                Health Care
              </motion.span>
            </NavLink>
          </motion.div>
        </div>

        {/* Desktop Nav Links */}
        <div className="nav-center">
          {navLinks.map((link) => (
            <motion.div
              key={link.id}
              className="nav-link-wrapper"
              onMouseEnter={() => setHoveredLink(link.id)}
              onMouseLeave={() => setHoveredLink(null)}
              whileHover={{ scale: 1.05 }}
            >
              <NavLink
                to={link.path}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </NavLink>
              <AnimatePresence>
                {(hoveredLink === link.id ||
                  window.location.pathname === link.path) && (
                  <motion.div
                    className="link-underline"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    exit={{ width: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Right: Buttons */}
        <div className="nav-right">
          {/* Sign In Button — visible but does nothing */}
          <motion.button
            className="nav-btn signin"
            whileHover={{
              scale: 1.05,
              boxShadow: '0 5px 15px rgba(58, 134, 255, 0.3)',
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {}} // no functionality
          >
            <FaUser className="btn-icon" />
            Sign In
          </motion.button>

          {/* Emergency Button — functional */}
          <motion.button
            className="nav-btn emergency"
            whileHover={{
              scale: 1.05,
              boxShadow: '0 5px 15px rgba(255, 59, 48, 0.3)',
            }}
            whileTap={{ scale: 0.95 }}
            onClick={handleEmergencyClick}
          >
            <FaPhoneAlt className="btn-icon" />
            Emergency
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <motion.button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {menuOpen ? <FaTimes className="toggle-icon" /> : <FaBars className="toggle-icon" />}
        </motion.button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mobile-nav-menu"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="mobile-nav-links">
                {navLinks.map((link) => (
                  <motion.div
                    key={link.id}
                    className="mobile-nav-link-item"
                    variants={menuItemVariants}
                    onClick={() => setMenuOpen(false)}
                  >
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `mobile-nav-link ${isActive ? 'active-mobile' : ''}`
                      }
                    >
                      {link.name}
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              {/* Mobile Buttons */}
              <div className="mobile-nav-buttons">
                <button className="nav-btn signin glow-pulse" onClick={() => {}}>
                  <FaUser className="btn-icon" />
                  Sign In
                </button>
                <button
                  className="nav-btn emergency glow-pulse-delay"
                  onClick={handleEmergencyClick}
                >
                  <FaPhoneAlt className="btn-icon" />
                  Emergency
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
