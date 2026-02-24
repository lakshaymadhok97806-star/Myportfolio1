import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "./ui/button.jsx";
import { X, Menu } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { title: 'Home', path: '#home' },
        { title: 'Support', path: '#founders-value' },
        { title: 'Network', path: '#partners-value' },
        { title: 'Culture', path: '#principles' },
        { title: 'Contact', path: '#contact-form' },
    ];

    const AMAMA_VENTURES_URL = "https://amamaventures.com";

    const handleScroll = (e, id) => {
        if (e.preventDefault) e.preventDefault();
        const section = document.getElementById(id);
        if (section) {
            setIsOpen(false);
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Framer Motion variants for the slide-in menu
    const menuVariants = {
        hidden: { x: "100%", opacity: 0 },
        visible: { x: 0, opacity: 1 },
        exit: { x: "100%", opacity: 0 },
    };

    return (
        <motion.header
            className="sticky top-0 w-full bg-card/80 backdrop-blur-lg z-50 border-b border-border/80 py-3 shadow-md"
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-3 z-50" onClick={() => setIsOpen(false)}>
                    <img
                        src="/logo.png"
                        alt="Amama Partners Logo"
                        className="h-12 w-auto object-contain"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-10">
                    <ul className="flex items-center gap-8">
                        {navLinks.map((link) => (
                            <li key={link.title}>
                                <a
                                    href={link.path}
                                    onClick={(e) => handleScroll(e, link.path.substring(1))}
                                    className={`font-medium text-sm transition-colors relative group text-foreground opacity-90 hover:opacity-100`}>
                                    {link.title}
                                    <span className="absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full w-0"></span>
                                </a>

                            </li>
                        ))}
                        <li>
                            <a href={AMAMA_VENTURES_URL} target="_blank" rel="noopener noreferrer">
                                <Button variant="outline" size="sm" className="font-medium text-sm px-4 py-1.5 border-primary text-primary hover:bg-primary/10">
                                    Amama Ventures
                                </Button>
                            </a>
                        </li>
                    </ul>
                </nav>

                {/* Mobile Menu Button: X is white when menu is open */}
                <button
                    className="lg:hidden z-50 flex flex-col gap-[5px] w-8 h-8 justify-center"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {/* Conditional text color: text-white when open, text-foreground (dark) when closed */}
                    {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-foreground" />}
                </button>

                {/* Mobile Menu Overlay - HALF SCREEN, LEFT-ALIGNED CONTENT, FORCED DARK */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            // W-1/2 for half screen width (adjust sm:w-2/3 or md:w-1/2 for responsiveness)
                            // items-start ensures left alignment of content
                            className="dark lg:hidden fixed top-0 right-0 h-screen w-3/4 bg-background/95 backdrop-blur-lg z-40 flex flex-col pt-24 px-8 items-start"
                            variants={menuVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                            <nav className="w-full">
                                {/* items-start ensures the list items themselves are left-aligned */}
                                <ul className="flex flex-col items-start gap-10 w-full">
                                    {navLinks.map((link, index) => (
                                        <motion.li
                                            key={link.title}
                                            className="w-full" // Ensure list item takes full width for click area
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0, transition: { delay: 0.1 * index + 0.1 } }}
                                            exit={{ opacity: 0, x: 20, transition: { duration: 0.1 } }}
                                        >
                                            <a
                                                href={link.path}
                                                onClick={(e) => handleScroll(e, link.path.substring(1))}
                                                className={`text-3xl font-bold text-foreground transition-colors hover:text-primary`}
                                            >
                                                {link.title}
                                            </a>
                                        </motion.li>
                                    ))}
                                    <motion.li
                                        className="w-full mt-4" // Separator for the button
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0, transition: { delay: 0.1 * navLinks.length + 0.1 } }}
                                        exit={{ opacity: 0, x: 20, transition: { duration: 0.1 } }}
                                    >
                                        <a href={AMAMA_VENTURES_URL} target="_blank" rel="noopener noreferrer" className="w-full">
                                            {/* Button width is set to full width of the menu */}
                                            <Button variant="hero" size="lg" className="w-full">Go to Amama Ventures</Button>
                                        </a>
                                    </motion.li>
                                </ul>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.header>
    );
};

export default Navbar;