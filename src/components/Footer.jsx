import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className=" text-white border-t border-gray-700 py-12 mt-[55px]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
        
        {/* Logo & About */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <h2 className="text-2xl font-bold text-white">MaanOX</h2>
          <p className="text-sm leading-relaxed text-gray-300 max-w-xs">
            Empowering businesses with modern web solutions — from design to deployment.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:text-white transition">Home</a></li>
            <li><a href="#" className="hover:text-white transition">About</a></li>
            <li><a href="#" className="hover:text-white transition">Services</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <h3 className="text-lg font-semibold text-white">Services</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:text-white transition">Web Development</a></li>
            <li><a href="#" className="hover:text-white transition">UI/UX Design</a></li>
            <li><a href="#" className="hover:text-white transition">E-Commerce</a></li>
            <li><a href="#" className="hover:text-white transition">SEO Optimization</a></li>
          </ul>
        </div>

        {/* Newsletter + Social */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <h3 className="text-lg font-semibold text-white">Stay Updated</h3>
          <p className="text-sm text-gray-300 text-center md:text-left">
            Subscribe to our newsletter for the latest updates.
          </p>

          <form className="flex flex-col sm:flex-row items-center sm:items-stretch gap-2 w-full max-w-xs">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-lg bg-gray-800 text-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-gray-600"
            />
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition">
              Subscribe
            </button>
          </form>

          <div className="flex justify-center md:justify-start space-x-4 mt-3 text-gray-400">
            <a href="#" className="hover:text-white transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-white transition"><FaTwitter /></a>
            <a href="#" className="hover:text-white transition"><FaInstagram /></a>
            <a href="#" className="hover:text-white transition"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-600 mt-10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} <b>MaanOX</b>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
