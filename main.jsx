// PartnerCTA.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from "./ui/button.jsx";
import heroBg from "../assets/hero-bg2.jpeg"; // Placeholder image

const PartnerCTA = () => {
    return (
        <motion.section
            // Full horizontal stretch applied here
            className="dark relative text-primary-foreground py-24 md:py-32 overflow-hidden mt-20 w-screen relative left-[calc(-50vw+50%)]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
        >
            {/* Background Image with Overlay (Fixed Parallax Style) */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: `url(${heroBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    backgroundAttachment: 'fixed',
                    filter: 'blur(0px)',
                }}
            >
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-neutral-900/80"></div>
                {/*  - Suggestion for heroBg.jpeg */}
            </div>

            {/* Main Content (Still restricted to a centered container) */}
            <div className="container mx-auto px-6 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto leading-tight text-white font-serif">
                    Ready to apply your expertise?
                </h2>
                <motion.div
                    className="mt-10"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <a href="#contact-form">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Button variant="hero" size="lg" className="text-primary-foreground">
                                Join the Partner Network
                            </Button>
                        </motion.div>
                    </a>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default PartnerCTA;