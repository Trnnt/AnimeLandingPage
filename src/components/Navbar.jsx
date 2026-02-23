import { useState, useEffect } from 'react';
import { Menu, X, Search, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [showUser, setShowUser] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Characters', href: '#characters' },
        { name: 'Story', href: '#' },
        { name: 'Episodes', href: '#' },
    ];

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container nav-content">
                <div className="logo" onClick={() => scrollToSection('body')}>
                    <span className="logo-accent">TEN-SURA</span>
                </div>

                <div className="nav-links pc-nav">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="nav-link">
                            {link.name}
                        </a>
                    ))}
                </div>

                <div className="nav-actions pc-nav">
                    <button className="icon-btn" onClick={() => setShowSearch(!showSearch)}><Search size={20} /></button>
                    <button className="icon-btn" onClick={() => setShowUser(!showUser)}><User size={20} /></button>
                    <button className="join-btn" onClick={() => scrollToSection('.footer')}>Watch Now</button>
                </div>

                <div className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </div>
            </div>

            <AnimatePresence>
                {showSearch && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="search-overlay glass"
                    >
                        <div className="search-field-wrap">
                            <input type="text" placeholder="Search characters, episodes, lore..." autoFocus />
                            <button className="close-search" onClick={() => setShowSearch(false)}>
                                <X size={48} strokeWidth={1} />
                            </button>
                        </div>
                    </motion.div>
                )}

                {showUser && (
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        className="user-dropdown glass"
                    >
                        <div className="user-header">
                            <div className="user-avatar">N</div>
                            <div className="user-meta">
                                <h4>Nishant kumar</h4>
                                <p>Demon Lord Class</p>
                            </div>
                        </div>
                        <div className="user-menu">
                            <a href="#" className="menu-item">Dashboard</a>
                            <a href="#" className="menu-item">My Watchlist</a>
                            <a href="#" className="menu-item">Settings</a>
                        </div>
                        <button className="logout-action">Sign Out</button>
                    </motion.div>
                )}

                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="mobile-menu glass"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="mobile-nav-link"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <button className="mobile-join-btn">Watch Now</button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
