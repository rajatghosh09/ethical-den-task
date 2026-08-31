import { useState } from 'react';
import logoImage from '../assets/logo.png';

const Footer = ({
  logo = {
    text: "",
    href: "/",
    icon: (
      <img
        src={logoImage}
        alt="Tala Prattyoy"
        className="h-16 w-auto transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_8px_rgba(255,0,0,0.55)]"
      />
    )
  },
  description = "Lorem ipsum dolor sit amet, consec tetur adipis cing elit, sed do eiusmod tempor incididunt ut labore et.",
  productLinks = ["Movies", "TV Show", "Videos"],
  mediaLinks = ["Nice Studio", "Nice News", "Nice TV"],
  sitemapLinks = ["About", "Careers", "Press"],
  contactInfo = {
    phone: "+271 386-647-3637",
    email: "ourstudio@hello.com",
    address: "8819 Ohio St. South Gate, California 90280"
  },
  copyrightText = "Copyright © 2024 massArt, Designed & Developed Ethically by Ethical Den"
}) => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      console.log("Subscribed:", email);
      setEmail("");
    }
  };

  return (
    <footer className="w-full bg-[#141414] font-josefin text-white border-t border-neutral-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        
        {/* Left Side: Brand info & Newsletter form with darker gray background */}
        <div className="lg:col-span-4 bg-[#212121] p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            {/* Logo */}
            <a href={logo.href} className="inline-flex flex-col items-start group">
              {logo.icon && <div>{logo.icon}</div>}
              {logo.text && (
                <span className="text-xl font-bold tracking-wider text-white group-hover:text-off-white transition-colors duration-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                  {logo.text}
                </span>
              )}
            </a>

            {/* Description */}
            <p className="text-xs leading-relaxed text-off-white/70 font-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              {description}
            </p>
          </div>

          {/* Newsletter Input */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
              Join Newsletters
            </h4>
            <form onSubmit={handleSubscribe} className="relative flex items-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Insert your mail here"
                required
                className="w-full bg-[#383838] text-white placeholder-off-white/50 text-xs px-4 py-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-red transition-all pr-12"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="absolute right-1.5 p-2 bg-red text-white rounded-md hover:bg-red/90 transition-colors duration-200 active:scale-95"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Navigation columns, contact info & copyright */}
        <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-12 bg-[#141414]">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            
            {/* Column 1: Product */}
            <div className="space-y-4">
              <h4 className="text-sm sm:text-base font-semibold text-white tracking-wide">
                Product
              </h4>
              <ul className="space-y-2.5 text-xs text-off-white/70 font-light">
                {productLinks.map((link, idx) => (
                  <li key={idx}>
                    <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-white transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Media Group */}
            <div className="space-y-4">
              <h4 className="text-sm sm:text-base font-semibold text-white tracking-wide">
                Media Group
              </h4>
              <ul className="space-y-2.5 text-xs text-off-white/70 font-light">
                {mediaLinks.map((link, idx) => (
                  <li key={idx}>
                    <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-white transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Sitemap */}
            <div className="space-y-4">
              <h4 className="text-sm sm:text-base font-semibold text-white tracking-wide">
                Sitemap
              </h4>
              <ul className="space-y-2.5 text-xs text-off-white/70 font-light">
                {sitemapLinks.map((link, idx) => (
                  <li key={idx}>
                    <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-white transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact */}
            <div className="space-y-4">
              <h4 className="text-sm sm:text-base font-semibold text-white tracking-wide">
                Contact
              </h4>
              <ul className="space-y-3 text-xs text-off-white/70 font-light">
                <li className="flex items-center space-x-2.5">
                  <svg className="w-4 h-4 text-white flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href={`tel:${contactInfo.phone}`} className="hover:text-white transition-colors duration-200">
                    {contactInfo.phone}
                  </a>
                </li>
                <li className="flex items-center space-x-2.5">
                  <svg className="w-4 h-4 text-white flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors duration-200">
                    {contactInfo.email}
                  </a>
                </li>
                <li className="flex items-start space-x-2.5">
                  <svg className="w-4 h-4 text-white flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{contactInfo.address}</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Copyright notice */}
          <div className="pt-6 border-t border-neutral-800 text-center lg:text-left">
            <p className="text-[11px] sm:text-xs text-off-white/50 font-light tracking-wide">
              {copyrightText}
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
