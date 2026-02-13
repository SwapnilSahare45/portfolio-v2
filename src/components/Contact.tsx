'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="min-h-screen bg-cream flex flex-col justify-center py-16 sm:py-20">
      {/* Header */}
      <motion.div
        className="px-6 sm:px-12 md:px-16 lg:px-36 mb-12 sm:mb-16"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <motion.p
          className="uppercase tracking-tighter text-sm sm:text-base text-caramel mb-2"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          Get In Touch
        </motion.p>
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl uppercase tracking-tighter leading-none text-black"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
        >
          {`Let's Connect`}
        </motion.h2>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 md:gap-16 px-6 sm:px-12 md:px-16 lg:px-36">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-black/70 text-sm leading-relaxed mb-6 sm:mb-8">
            {`Currently exploring new opportunities and open to exciting projects.
            Whether you want to collaborate, discuss ideas, or just say hi, I'd
            love to hear from you.`}
          </p>

          <div className="space-y-4">
            {/* Email */}
            <Link
              href="mailto:swapnilsahare45@gmail.com"
              className="group block"
            >
              <motion.div
                className="bg-sand rounded-lg p-5 sm:p-6"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6 }}
                whileHover={{ x: 10 }}
              >
                <p className="text-xs sm:text-sm uppercase tracking-wider text-caramel mb-1">
                  Email
                </p>
                <p className="text-base sm:text-lg text-black group-hover:text-caramel break-all transition-colors">
                  swapnilsahare45@gmail.com
                </p>
              </motion.div>
            </Link>

            {/* Phone */}
            <Link href="tel:+919370595448" className="group block">
              <motion.div
                className="bg-sand rounded-lg p-5 sm:p-6"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.1 }}
                whileHover={{ x: 10 }}
              >
                <p className="text-xs sm:text-sm uppercase tracking-wider text-caramel mb-1">
                  Phone
                </p>
                <p className="text-base sm:text-lg text-black group-hover:text-caramel transition-colors">
                  +91 9370595448
                </p>
              </motion.div>
            </Link>

            {/* Location */}
            <motion.div
              className="bg-sand rounded-lg p-5 sm:p-6"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-xs sm:text-sm uppercase tracking-wider text-caramel mb-1">
                Location
              </p>
              <p className="text-base sm:text-lg text-black">
                Ner, Yavatmal, Maharashtra, India
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl uppercase tracking-tighter text-black mb-6 sm:mb-8">
            Find Me Online
          </h3>

          <div className="space-y-4 flex flex-col">
            {/* GitHub */}
            <Link
              href="https://github.com/SwapnilSahare45"
              target="_blank"
              className="group block"
            >
              <motion.div
                className="bg-ivory rounded-lg p-5 sm:p-6 border-2 border-transparent hover:border-caramel transition-all"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6 }}
                whileHover={{ x: -10 }}
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <FaGithub className="w-6 sm:w-8 h-6 sm:h-8 text-caramel" />
                    <div>
                      <p className="text-lg sm:text-xl uppercase tracking-tighter text-black">
                        GitHub
                      </p>
                      <p className="text-xs sm:text-sm text-black/60 break-all">
                        @SwapnilSahare45
                      </p>
                    </div>
                  </div>
                  <span className="text-caramel text-xl sm:text-2xl group-hover:translate-x-2 transition-transform">
                    →
                  </span>
                </div>
              </motion.div>
            </Link>

            {/* LinkedIn */}
            <Link
              href="https://www.linkedin.com/in/swapnil-sahare-06a803318"
              target="_blank"
              className="group block"
            >
              <motion.div
                className="bg-ivory rounded-lg p-5 sm:p-6 border-2 border-transparent hover:border-caramel transition-all"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.1 }}
                whileHover={{ x: -10 }}
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <FaLinkedin className="w-6 sm:w-8 h-6 sm:h-8 text-caramel" />
                    <div>
                      <p className="text-lg sm:text-xl uppercase tracking-tighter text-black">
                        LinkedIn
                      </p>
                      <p className="text-xs sm:text-sm text-black/60 break-all">
                        Swapnil Sahare
                      </p>
                    </div>
                  </div>
                  <span className="text-caramel text-xl sm:text-2xl group-hover:translate-x-2 transition-transform">
                    →
                  </span>
                </div>
              </motion.div>
            </Link>

            {/* WhatsApp */}
            <Link
              href="https://wa.me/919370595448"
              target="_blank"
              className="group block"
            >
              <motion.div
                className="bg-ivory rounded-lg p-5 sm:p-6 border-2 border-transparent hover:border-caramel transition-all"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ x: -10 }}
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <FaWhatsapp className="w-6 sm:w-8 h-6 sm:h-8 text-caramel" />
                    <div>
                      <p className="text-lg sm:text-xl uppercase tracking-tighter text-black">
                        WhatsApp
                      </p>
                      <p className="text-xs sm:text-sm text-black/60 break-all">
                        +91 9370595448
                      </p>
                    </div>
                  </div>
                  <span className="text-caramel text-xl sm:text-2xl group-hover:translate-x-2 transition-transform">
                    →
                  </span>
                </div>
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
