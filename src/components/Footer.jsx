import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-200 pt-16">
            <div className="container mx-auto px-6 md:px-20 lg:px-32 grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Logo & About */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-4">YourCompany</h2>
                    <p className="text-gray-400 mb-4">
                        We build innovative solutions to help you grow. Connect with us and let's make the future together.
                    </p>
                    <div className="flex space-x-4 mt-4">
                        <a href="#" className="hover:text-blue-500 transition"><FaFacebookF /></a>
                        <a href="#" className="hover:text-blue-400 transition"><FaTwitter /></a>
                        <a href="#" className="hover:text-blue-700 transition"><FaLinkedinIn /></a>
                        <a href="#" className="hover:text-pink-500 transition"><FaInstagram /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-blue-500 transition">Home</a></li>
                        <li><a href="#" className="hover:text-blue-500 transition">About Us</a></li>
                        <li><a href="#" className="hover:text-blue-500 transition">Services</a></li>
                        <li><a href="#" className="hover:text-blue-500 transition">Contact</a></li>
                        <li><a href="#" className="hover:text-blue-500 transition">Blog</a></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>
                    <p className="text-gray-400 mb-2">Email: info@yourcompany.com</p>
                    <p className="text-gray-400 mb-2">Phone: +20 123 456 789</p>
                    <p className="text-gray-400">Address: 123 Main St, Cairo, Egypt</p>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-800 mt-10 py-6 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} YourCompany. All rights reserved.
            </div>
        </footer>
    );
};
