import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext';
import CartDrawer from './CartDrawer';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { cartCount } = useCart();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || isOpen ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-4 flex justify-between items-center">
                <Link to="/" className={`text-2xl font-extrabold transition-colors ${isScrolled ? 'text-gray-900 dark:text-white' : 'text-white'}`}>
                    Fresh<span className="text-primary">Fork</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {['Home', 'Menu', 'About', 'Contact'].map(link => (
                        <Link key={link} to={`/${link.toLowerCase()}`} className={`font-medium hover:text-primary transition-colors ${isScrolled ? 'text-gray-700 dark:text-gray-300' : 'text-white/90'}`}>
                            {link}
                        </Link>
                    ))}
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className={`relative p-2 transition-colors ${isScrolled ? 'text-gray-700 dark:text-white' : 'text-white'} hover:text-primary`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full animate-bounce shadow-md">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>

                <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

                {/* Mobile Toggle */}
                <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden p-2 rounded-lg transition-colors ${isScrolled ? 'text-gray-900 dark:text-white' : 'text-white'}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />}
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute w-full bg-white dark:bg-gray-900 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-64 border-b dark:border-gray-800' : 'max-h-0'}`}>
                <div className="flex flex-col p-4 gap-4">
                    {['Home', 'Menu', 'About', 'Contact'].map(link => (
                        <Link
                            key={link}
                            to={`/${link.toLowerCase()}`}
                            className="text-gray-700 dark:text-gray-300 font-medium px-2 py-1"
                            onClick={() => setIsOpen(false)}
                        >
                            {link}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;