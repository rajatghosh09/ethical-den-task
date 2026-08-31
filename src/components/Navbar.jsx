import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import logoImage from '../assets/logo.png';

const Navbar = ({
  logo = {
    text: "",
    href: "/",
    icon: (
      <img
        src={logoImage}
        alt="Tala Prattyoy"
        className="h-12 w-auto transition-all duration-300 ease-out group-hover:scale-105 group-hover:drop-shadow-[0_0_8px_rgba(255,0,0,0.55)]"
      />
    )
  },
  navLinks = [
    { label: "About", href: "/about" },
    { label: "Service", href: "#service" },
    { label: "Album", href: "#album" },
    { label: "Stories", href: "#stories" },
    { label: "Blog", href: "#blog" },
  ],
  ctaButton = {
    label: "Contact Us",
    href: "#contact",
    onClick: () => {}
  }
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-black font-josefin sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* 1. Brand Logo & Title */}
          <a href={logo.href} className="flex flex-col items-center group cursor-pointer">
            {logo.icon && <div>{logo.icon}</div>}
            {logo.text && (
              <span className="text-sm font-semibold tracking-wide text-white group-hover:text-off-white transition-colors duration-200">
                {logo.text}
              </span>
            )}
          </a>

          {/* 2. Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
            {navLinks.map((link, index) =>
              link.href.startsWith('/') ? (
                <NavLink
                  key={index}
                  to={link.href}
                  className={({ isActive }) =>
                    `text-sm tracking-wide transition-colors duration-200 ${
                      isActive ? 'text-red' : 'text-off-white hover:text-red'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ) : (
                <a
                  key={index}
                  href={link.href}
                  className="text-sm tracking-wide text-off-white hover:text-red transition-colors duration-200"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* 3. CTA Action Button */}
          <div className="hidden md:flex items-center">
            <a
              href={ctaButton.href}
              onClick={ctaButton.onClick}
              className="px-6 py-2.5 bg-white text-red font-semibold text-sm rounded-full hover:bg-off-white transition-colors duration-200 shadow-sm"
            >
              {ctaButton.label}
            </a>
          </div>

          {/* 4. Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              type="button"
              className="text-off-white hover:text-white focus:outline-none"
              aria-label="Toggle navigation"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* 5. Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black border-t border-neutral-900 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link, index) =>
            link.href.startsWith('/') ? (
              <NavLink
                key={index}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block text-base font-medium py-2 transition-colors duration-200 ${
                    isActive ? 'text-red' : 'text-off-white hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ) : (
              <a
                key={index}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-medium text-off-white hover:text-white py-2"
              >
                {link.label}
              </a>
            )
          )}
          <div className="pt-2">
            <a
              href={ctaButton.href}
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (ctaButton.onClick) ctaButton.onClick();
              }}
              className="block w-full text-center px-5 py-2.5 bg-white text-red font-semibold rounded-full hover:bg-off-white transition-colors duration-200"
            >
              {ctaButton.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
