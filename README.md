// PartnersHomepage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from "../components/ui/button.jsx";
import {
    PencilRuler, Send, Cpu, ShieldCheck, DollarSign,
    Zap, Eye, TrendingUp, Users, BookOpen, Quote
} from 'lucide-react';
import PartnerCTA from '../components/PartnerCTA.jsx';
import EmbeddedContactForm from '../components/EmbeddedContactForm.jsx';
import heroImage from '../assets/hero2.png';
import PrinciplesImage from '../assets/PrinciplesImage.png';
import CultureImage from '../assets/CultureImage.png';

// --- DATA DEFINITIONS ---

const founderValue = [
    { title: "Product & Design", description: "Design sprints (5-day model), UI/UX audits, rapid prototyping, and product validation to de-risk PMF.", outcome: "Compressed learning cycles and de-risked product roadmap.", icon: <PencilRuler className="w-7 h-7 text-white" />, iconBg: "bg-partner-indigo" },
    { title: "Go-to-Market (GTM)", description: "Early customer loops, enterprise sales enablement (playbooks, security reviews), and channel strategy for EU, GCC, and India markets.", outcome: "Clear path to initial revenue and scalable distribution.", icon: <Send className="w-7 h-7 text-white" />, iconBg: "bg-partner-teal" },
    { title: "Technology & Talent", description: "Engineering best practices, architecture review, and managing cross-border hiring pipelines (EU–GCC–India compensation benchmarks).", outcome: "Optimized engineering velocity and high-signal hiring.", icon: <Cpu className="w-7 h-7 text-white" />, iconBg: "bg-orange-500" },
    { title: "Regulatory & Compliance", description: "Data governance (GDPR/EU, GCC regulations), licensing, and procurement readiness for regulated buyers (Fintech, Healthtech).", outcome: "Compliant operations and faster enterprise adoption.", icon: <ShieldCheck className="w-7 h-7 text-white" />, iconBg: "bg-red-500" },
    { title: "Capital Readiness", description: "Financial modeling, investor deck narrative critique, and strategic guidance for follow-on funding, including integrating Amama Bypass funding strategies.", outcome: "Increased readiness and confidence for future capital events.", icon: <DollarSign className="w-7 h-7 text-white" />, iconBg: "bg-green-500" },
];

const partnerValue = [
    { title: "Curated Access", description: "Direct collaboration with vetted, high-potential portfolio companies backed by Amama Ventures (AI, Devtools, Infrastructure).", icon: <Eye className="w-7 h-7 text-white" />, iconBg: "bg-pink-500" },
    { title: "Strategic Visibility", description: "Opportunity to shape company growth, advise on market entry, and participate in strategic projects across three high-growth geographies.", icon: <TrendingUp className="w-7 h-7 text-white" />, iconBg: "bg-primary" },
    { title: "Financial Upside", description: "Access to selective co-investment or syndicate opportunities alongside Amama Ventures and the Amama Bypass capital routes.", icon: <DollarSign className="w-7 h-7 text-white" />, iconBg: "bg-secondary" },
    { title: "Ecosystem & Insight", description: "Participation in exclusive executive retreats, knowledge-sharing forums, and the co-creation of proprietary playbooks (Amama Insights).", icon: <BookOpen className="w-7 h-7 text-white" />, iconBg: "bg-yellow-500" },
];


const PartnersHomepage = () => {
    return (
        <motion.div
            className="bg-background"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto px-6">

                {/* --- 1. Hero Section --- */}
                <header className="min-h-[90vh] flex flex-col justify-center relative" id="home">
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/10 rounded-full blur-3xl opacity-50 z-0"></div>
                    <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center py-8 lg:py-0 w-full h-full">
                        <div className="lg:col-span-7 text-center lg:text-left max-w-4xl mx-auto lg:mx-0 relative z-10 flex-shrink">
                            <motion.h1
                                className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 font-serif"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7 }}
                            >
                                Operational Excellence Meets Strategic Growth.
                            </motion.h1>
                            <motion.p
                                className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto lg:mx-0 mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                            >
                                A curated network of seasoned operators, product builders, and market specialists that powers the Amama Group ecosystem.
                            </motion.p>
                            <motion.p
                                className="text-base text-muted-foreground max-w-4xl mx-auto lg:mx-0 mb-8"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.3 }}
                            >
                                We exist to bridge the gap between capital and capability. Our partners provide hands-on, domain-specific guidance across the critical functions needed to grow an AI-native, cross-border business in the EU, GCC, and India.
                            </motion.p>
                            <motion.div
                                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.4 }}
                            >
                                <a href="#contact-form">
                                    <Button variant="hero" size="lg" className="bg-primary hover:bg-primary/90">Join the Partner Network</Button>
                                </a>
                                <a href="#founders-value">
                                    <Button variant="outline-hero" size="lg" className="border-border text-foreground hover:bg-muted">Explore Support Programs</Button>
                                </a>
                            </motion.div>
                        </div>
                        <motion.div
                            className="hidden lg:block lg:col-span-5 relative z-10 mt-16 lg:mt-0 flex-shrink-0"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, delay: 0.5 }}
                        >
                            <img
                                src={heroImage}
                                alt="Amama Group cross-border technology and scaling"
                                className="w-full h-[450px] object-contain"
                            />
                        </motion.div>
                        <div className="lg:hidden mt-12 w-full">
                            <img
                                src={heroImage}
                                alt="Amama Group cross-border technology and scaling"
                                className="w-full h-64 object-contain"
                            />
                        </div>
                    </div>
                </header>


                {/* --- Additional: Metrics --- */}
                <motion.section
                    className="py-16 md:py-20 border-y border-border max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.2 }}
                >
                    <div><h3 className="text-4xl font-bold text-primary">3+</h3><p className="text-sm text-muted-foreground">Geographic Hubs</p></div>
                    <div><h3 className="text-4xl font-bold text-primary">12+</h3><p className="text-sm text-muted-foreground">Domain Experts</p></div>
                    <div><h3 className="text-4xl font-bold text-primary">5X</h3><p className="text-sm text-muted-foreground">GTM Acceleration</p></div>
                    <div><h3 className="text-4xl font-bold text-primary">$M</h3><p className="text-sm text-muted-foreground">Non-Dilutive Capital Access</p></div>
                </motion.section>

                {/* --- 4. Operating Principles and Culture (3-Column Layout with Existing Theme) --- */}
                <section className="py-20 md:py-24 border-t border-border" id="principles">

                    {/* 3-Column Layout Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

                        {/* CARD 1: Title & Philosophy (Light / Muted) */}
                        <motion.div
                            className="bg-muted/30 border border-border p-10 rounded-3xl flex flex-col justify-center h-full min-h-[400px]"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-serif leading-tight">
                                Operating Principles & Culture
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Curiosity over pedigree, independence with accountability, and a relentless focus on high-signal execution across the Amama Group ecosystem.
                            </p>
                        </motion.div>

                        {/* CARD 2: Commitments (Image Top / Card Background Bottom) */}
                        <motion.div
                            className="flex flex-col h-full rounded-3xl overflow-hidden border border-border shadow-sm"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            {/* Top Image */}
                            <div className="h-1/2 min-h-[220px] relative">
                                <img
                                    src={PrinciplesImage}
                                    alt="Amama Principles"
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            {/* Bottom Content (Standard Card Theme) */}
                            <div className="h-1/2 bg-card p-8 flex flex-col justify-center relative">
                                {/* Floating Icon */}
                                <div className="absolute -top-8 left-8 w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg border-4 border-background">
                                    <Zap className="w-8 h-8" />
                                </div>

                                <h3 className="text-2xl font-bold text-foreground mb-4 mt-4">Our Commitments</h3>
                                <ul className="space-y-3">
                                    <li className="text-sm text-muted-foreground">
                                        <span className="font-semibold text-foreground">Hands-on:</span> Execution alongside the founder.
                                    </li>
                                    <li className="text-sm text-muted-foreground">
                                        <span className="font-semibold text-foreground">Outcome-driven:</span> Focus on measurable metrics.
                                    </li>
                                    <li className="text-sm text-muted-foreground">
                                        <span className="font-semibold text-foreground">High-signal:</span> Direct, actionable feedback.
                                    </li>
                                </ul>
                            </div>
                        </motion.div>

                        {/* CARD 3: Proof/Testimonial (Primary Background Top / Image Bottom) */}
                        <motion.div
                            className="flex flex-col h-full rounded-3xl overflow-hidden border border-border shadow-sm"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            {/* Top Content (Primary Theme for Contrast) */}
                            <div className="h-1/2 bg-primary text-primary-foreground p-8 flex flex-col justify-center relative">
                                <h3 className="text-2xl font-bold mb-4">Culture & Proof</h3>
                                <blockquote className="text-primary-foreground/90 italic text-base leading-relaxed">
                                    "The Amama Partners network helped us secure our first three enterprise lighthouse customers in the GCC—a six-month advantage."
                                </blockquote>
                                <footer className="text-sm font-bold mt-4 opacity-80">
                                    — Portfolio Founder
                                </footer>

                                {/* Floating Icon */}
                                <div className="absolute -bottom-8 left-8 w-16 h-16 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-lg border-4 border-background z-10">
                                    <Quote className="w-8 h-8" />
                                </div>
                            </div>

                            {/* Bottom Image */}
                            <div className="h-1/2 min-h-[220px] relative z-0">
                                <img
                                    src={CultureImage}
                                    alt="Team Culture"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        </motion.div>

                    </div>
                </section>

                {/* --- 2. Value for Founders --- */}
                <div className="w-screen relative left-[calc(-50vw+50%)]">
                    <section className="py-20 md:py-24 bg-muted/50" id="founders-value">
                        <div className="max-w-7xl mx-auto px-6">
                            <h2 className="text-4xl font-bold text-center text-foreground mb-16 font-serif">
                                Value for Founders: Hands-on Execution
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {founderValue.map((item, index) => (
                                    <motion.div
                                        key={item.title}
                                        className="bg-card p-8 rounded-2xl shadow-medium border border-border group transition-all duration-300 hover:shadow-strong hover:border-primary/50"
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                    >
                                        <div className={`w-14 h-14 rounded-full flex items-center justify-center ${item.iconBg} mb-4 shadow-lg`}>
                                            {item.icon}
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed mb-4 min-h-[4.5rem]">{item.description}</p>
                                        <div className="p-3 bg-muted rounded-lg border-l-4 border-l-primary/50">
                                            <p className="text-xs font-semibold text-foreground/80">Outcome Focus:</p>
                                            <p className="text-sm text-muted-foreground mt-1">{item.outcome}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
                

                {/* --- 3. Value for Partners --- */}
                <section className="py-20 md:py-24 border-t border-border" id="partners-value">
                    <h2 className="text-4xl font-bold text-center text-foreground mb-16 font-serif">
                        Value for Partners: Why Join the Network
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {partnerValue.map((item, index) => (
                            <motion.div
                                key={item.title}
                                className="bg-card p-6 rounded-xl shadow-medium border border-border group flex items-start gap-4 transition-all duration-300 hover:shadow-strong hover:border-primary/50"
                                initial={{ opacity: 0, x: (index % 2 === 0 ? -30 : 30) }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true, amount: 0.2 }}
                            >
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${item.iconBg} flex-shrink-0 shadow-lg`}>
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-base text-muted-foreground leading-relaxed">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                
                <PartnerCTA />

                {/* --- 5. Contact Section --- */}
                <div className="w-screen relative left-[calc(-50vw+50%)]">
                    <section className="py-20 md:py-24 border-t border-border bg-muted" id="contact">
                        <div className="dark p-8 rounded-2xl max-w-xl mx-auto">
                            <EmbeddedContactForm />
                        </div>
                    </section>
                </div>

            </div>
        </motion.div>
    );
};

export default PartnersHomepage;