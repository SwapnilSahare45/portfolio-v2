'use client';
import { faDownload } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ArrowDownRightIcon } from '@heroicons/react/16/solid';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MouseEvent } from 'react';

const Hero = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    ['-17.5deg', '17.5deg']
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    ['17.5deg', '-17.5deg']
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Current Month & Year
  const now = new Date();
  const month = now.toLocaleString('default', { month: 'short' });
  const year = now.getFullYear().toString().slice(-2);

  return (
    <section className="min-h-screen bg-ivory flex flex-col">
      <motion.nav
        className="pt-6 px-6 md:px-16 lg:px-36"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <p className="uppercase tracking-tighter text-xs md:text-sm text-caramel">
          Full Stack Developer
        </p>
      </motion.nav>

      <div className="grow flex flex-col">
        <motion.h1
          className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] uppercase tracking-tighter text-center leading-none pt-6 text-black"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          Swapnil Sahare
        </motion.h1>

        <div className="flex flex-col lg:grid lg:grid-cols-3 grow mt-10">
          <motion.div
            className="px-6 md:px-16 lg:pl-24 lg:pt-6 text-center lg:text-left"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <ArrowDownRightIcon className="w-8 md:w-10 lg:w-12 text-caramel mb-6 mx-auto lg:mx-0" />
            <p className="text-black/70 mb-6 text-sm md:text-base leading-relaxed">
              Passionate about building beautiful, intuitive interfaces and
              robust backend systems. I thrive on solving challenging problems
              and delivering exceptional user experiences. Currently seeking new
              opportunities to create something amazing.
            </p>
            <Link
              href={
                'https://drive.google.com/uc?export=download&id=1-WNXH7t-zimeRIEZL43JtcNfClLQZTp7'
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                className="px-6 md:px-8 py-3 md:py-4 bg-caramel text-xs md:text-sm uppercase text-cream rounded-full inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Resume</span>
                <FontAwesomeIcon icon={faDownload} className="w-3 h-3" />
              </motion.button>
            </Link>
          </motion.div>

          <motion.div
            className="flex items-center justify-center mt-10 lg:mt-0"
            style={{ perspective: '1000px' }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="relative w-[80%] sm:w-[60%] lg:w-[75%] h-75 sm:h-100 lg:h-[90%] rounded overflow-hidden"
              style={{
                transformStyle: 'preserve-3d',
                rotateX,
                rotateY,
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              whileHover={{
                scale: 1.02,
                boxShadow: '0 25px 50px -12px rgba(212, 163, 115, 0.4)',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <Image
                src={'/swapnil.webp'}
                alt="Swapnil Sahare"
                fill
                priority
                className="object-cover object-top"
              />
            </motion.div>
          </motion.div>

          <motion.div
            className="flex flex-col items-center lg:items-end justify-center lg:justify-end mt-10 lg:mt-0 px-6 lg:pr-10 pb-10 text-center lg:text-right"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs md:text-sm uppercase tracking-tighter text-black/70">
              Exploring Opportunities
            </p>
            <p className="text-2xl md:text-3xl uppercase text-caramel">
              {`${month}'${year}`}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
