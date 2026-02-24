import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "./ui/button.jsx";

const EmbeddedContactForm = () => {
    return (
        <motion.div
            id="contact-form"
            className="bg-card p-8 md:p-10 rounded-2xl shadow-lg border border-border max-w-xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.1 }}
        >
            <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Join Our Network</h2>
            <p className="text-muted-foreground mb-8 text-center">
                Tell us whether you're a founder seeking support or an expert looking to collaborate.
            </p>
            <form className="space-y-6">
                <div>
                    <label htmlFor="category" className="block text-sm font-medium text-foreground mb-2">I am a...</label>
                    <select
                        id="category"
                        className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                    >
                        <option value="founder">Founder seeking operational support</option>
                        <option value="partner">Expert seeking to join the network</option>
                        <option value="general">General Inquiry</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                    <input type="text" id="fullName" placeholder="Jane Doe" className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground" />
                </div>
                <div>
                    <label htmlFor="emailAddress" className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                    <input type="email" id="emailAddress" placeholder="jane@company.com" className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground" />
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <textarea id="message" rows="4" placeholder="Tell us about your background or challenge..." className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground resize-y"></textarea>
                </div>
                <Button type="submit" variant="hero" size="lg" className="w-full">
                    Send Inquiry
                </Button>
            </form>
        </motion.div>
    );
};

export default EmbeddedContactForm;