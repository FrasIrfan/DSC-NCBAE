import { useState, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import NavHashLink from './NavHashLink.jsx';
import ConnectModal from './ConnectModal.jsx';
import useScrollNavbar from '../hooks/useScrollNavbar.js';
import { scrollToTop } from '../utils/scrollToTop.js';

function closeMenu(setMenuOpen) {
  setMenuOpen(false);
}

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isAbout = pathname === '/about';
  const visible = useScrollNavbar();
  const [menuOpen, setMenuOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);

  const handleNavClick = () => {
    scrollToTop();
    closeMenu(setMenuOpen);
  };

  const openConnect = () => {
    closeMenu(setMenuOpen);
    setConnectOpen(true);
  };

  const closeConnect = useCallback(() => {
    setConnectOpen(false);
  }, []);

  return (
    <>
      <div className="navbar-spacer max-lg:h-[calc(1rem+58px)]" aria-hidden="true" />
      <div className={`navbar-fixed max-lg:px-3 max-lg:pt-4${visible ? ' navbar-fixed--visible' : ' navbar-fixed--hidden'}`}>
        <nav className="navbar">
          <div className="nav-links max-lg:flex-col max-lg:rounded-3xl max-lg:pl-0 max-lg:gap-0">
            <Link
              to="/"
              className="nav-logo max-lg:hidden"
              onClick={handleNavClick}
              aria-label="DSC NCBAE home"
            >
              <img src="/assets/images/brand/dsc-logo.webp" alt="DSC NCBAE" />
            </Link>

            <div className="max-lg:flex lg:hidden max-lg:items-center max-lg:w-full max-lg:px-3 max-lg:py-2 max-lg:gap-3">
              <button
                type="button"
                className={`nav-menu-toggle${menuOpen ? ' is-open' : ''}`}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span className="nav-menu-toggle__bar" />
                <span className="nav-menu-toggle__bar" />
                <span className="nav-menu-toggle__bar" />
              </button>
              <Link
                to="/"
                className="nav-logo"
                onClick={handleNavClick}
                aria-label="DSC NCBAE home"
              >
                <img src="/assets/images/brand/dsc-logo.webp" alt="DSC NCBAE" />
              </Link>
              <button
                type="button"
                className="btn-join max-lg:rounded-2xl max-lg:border-l-0 max-lg:px-4 max-lg:py-2 max-lg:self-auto max-lg:ml-auto max-lg:min-h-0"
                onClick={openConnect}
              >
                Connect with us
              </button>
            </div>

            <div
              className={`nav-links-menu ${menuOpen ? 'max-lg:flex' : 'max-lg:hidden'} max-lg:flex-col max-lg:items-start max-lg:gap-3 max-lg:px-4 max-lg:py-3 max-lg:w-full max-lg:flex-none max-lg:justify-start`}
            >
              <Link to="/" className={isHome ? 'active-link' : undefined} onClick={handleNavClick}>Home</Link>
              <Link to="/about" className={isAbout ? 'active-pill' : undefined} onClick={handleNavClick}>Our History</Link>
              <NavHashLink hash="team" onClick={() => closeMenu(setMenuOpen)}>Team</NavHashLink>
              <NavHashLink hash="mission" onClick={() => closeMenu(setMenuOpen)}>Our Mission</NavHashLink>
              <a href="#" onClick={() => closeMenu(setMenuOpen)}>Gallery</a>
            </div>

            <button type="button" className="btn-join max-lg:hidden" onClick={openConnect}>
              Connect with us
            </button>
          </div>
        </nav>
      </div>

      <ConnectModal open={connectOpen} onClose={closeConnect} />
    </>
  );
}
