import React, { useState } from 'react';
import { assets } from '../assets/assets';

const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
];

export const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="absolute top-0 left-0 w-full z-50">
            <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
                
                <img src={assets.logo} alt="logo" className="w-10 h-10" />

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-7 text-white">
                    {menuItems.map(item => (
                        <a key={item.href} href={item.href} className="cursor-pointer hover:text-gray-400">
                            {item.label}
                        </a>
                    ))}
                </ul>

                {/* Mobile Menu Button */}
                <img
                    src={assets.menu_icon}
                    alt="menu"
                    className="w-7 md:hidden cursor-pointer z-50"
                    onClick={() => setMenuOpen(true)}
                />
            </div>

            {/* Mobile Slide Menu */}
            <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 md:hidden ${menuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex justify-end p-4">
                    <img
                        src={assets.cross_icon}
                        alt="close"
                        className="w-6 h-6 cursor-pointer"
                        onClick={() => setMenuOpen(false)}
                    />
                </div>
                <ul className="flex flex-col gap-4 mt-10 px-6 text-lg font-medium">
                    {menuItems.map(item => (
                        <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                            {item.label}
                        </a>
                    ))}
                </ul>
            </div>
        </nav>
    );
};
