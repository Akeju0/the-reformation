import React from 'react';

function Footer() {
  return (
    <footer className="footer flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 p-5 border-t border-gray-400 text-sm">
      {/* Left side - Links */}
      <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-8">
        <a href="#" className="hover:text-gray-600">About</a>
        <a href="#" className="hover:text-gray-600">Stores</a>
        <a href="#" className="hover:text-gray-600">Careers</a>
        <a href="#" className="hover:text-gray-600">FAQ</a>
        <a href="#" className="hover:text-gray-600">Contact</a>
      </div>

      {/* Right side - Copyright */}
      <div className="text-center md:text-right text-gray-600">
        © 2025 <span className="text-black/50 font-semibold">AKEJU TOSIN</span>
      </div>
    </footer>
  );
}

export default Footer;
