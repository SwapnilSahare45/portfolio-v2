'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'GitHub',
      icon: FaGithub,
      link: 'https://github.com/SwapnilSahare45',
    },
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      link: 'https://www.linkedin.com/in/swapnil-sahare-06a803318',
    },
    {
      name: 'WhatsApp',
      icon: FaWhatsapp,
      link: 'https://wa.me/919370595448',
    },
  ];

  return (
    <footer className="bg-caramel text-cream py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-6 sm:px-12 text-center flex flex-col items-center gap-8">
        {/* Name */}
        <motion.h3
          className="text-3xl sm:text-4xl md:text-5xl uppercase tracking-tighter"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          Swapnil Sahare
        </motion.h3>

        {/* Description */}
        <motion.p
          className="text-sm sm:text-base text-cream/70 max-w-xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Full Stack Developer • Open to Opportunities
        </motion.p>

        {/* Social Links */}
        <div className="flex justify-center gap-4 sm:gap-6 flex-wrap">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.div
                key={social.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={social.link}
                  target="_blank"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 hover:scale-110 transition-all"
                  aria-label={social.name}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Copyright */}
        <motion.div
          className="pt-6 sm:pt-8 border-t border-cream/20 w-full"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-xs sm:text-sm text-cream/60">
            © {currentYear} Swapnil Sahare. Built with Next.js & Tailwind CSS
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
