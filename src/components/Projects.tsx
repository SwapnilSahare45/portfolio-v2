'use client';

import { ArrowUpRightIcon } from '@heroicons/react/16/solid';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MouseEvent, useState } from 'react';

interface IProject {
  id: number;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveLink: string;
  githubLink: string;
  features: string[];
  status: string;
}

const Projects = () => {
  const projectsList: IProject[] = [
    {
      id: 1,
      title: 'Artora',
      description:
        'A full-stack art marketplace enabling artists to list artworks, collectors to buy or bid, and admins to curate and manage auctions with automated lifecycle management.',
      image: '/projects/artora.webp',
      techStack: [
        'Next.js',
        'TypeScript',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Tailwind CSS',
        'Redux Toolkit',
        'Socket.IO',
        'Cloudinary',
      ],
      liveLink: 'https://app.artora.qzz.io',
      githubLink: 'https://github.com/SwapnilSahare45/Artora-V2',
      features: [
        'Secure JWT authentication with OTP-based email verification',
        'Role-based access control for Admin, Artist, and Collector roles',
        'Automated auction lifecycle using Cron jobs with real-time bidding',
        'Advanced filtering, search with debouncing, and pagination',
        'Order management with COD payment and image optimization via Cloudinary',
      ],
      status: 'Completed',
    },
    {
      id: 2,
      title: 'CookBook',
      description:
        'A recipe discovery platform where users can browse, search, and save their favorite recipes with an intuitive interface and seamless user experience.',
      image: '/projects/cookbook.webp',
      techStack: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Zustand',
        'Tailwind CSS',
        'JWT',
        'Cloudinary',
      ],
      liveLink: 'https://recipes-finder-ruddy.vercel.app',
      githubLink: 'https://github.com/SwapnilSahare45/RecipesFinder',
      features: [
        'Browse and search thousands of recipes with advanced filtering',
        'User authentication and personalized recipe collections',
        'Responsive design optimized for mobile and desktop',
        'Fast and efficient state management with Zustand',
      ],
      status: 'Completed',
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description:
        'A modern, interactive portfolio showcasing my projects, skills, and experience with smooth animations and a clean, professional design.',
      image: '/projects/portfolio.webp',
      techStack: [
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'Framer Motion',
        'React',
      ],
      liveLink: 'https://swapnilsahare.in',
      githubLink: 'https://github.com/SwapnilSahare45/portfolio-v2',
      features: [
        'Smooth scroll animations and interactive 3D card effects',
        'Fully responsive design with modern UI/UX principles',
        'Dynamic project showcase with detailed case studies',
        'Optimized performance with Next.js 15 and TypeScript',
      ],
      status: 'In Development',
    },
  ];

  return (
    <section className="min-h-screen bg-cream py-16 md:py-20">
      {/* Header */}
      <motion.div
        className="px-6 md:px-16 lg:pl-36 mb-12 md:mb-16"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="uppercase tracking-tighter text-xs md:text-sm text-caramel mb-2">
          {`What I've Built`}
        </p>
        <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-none text-black">
          Projects
        </h2>
      </motion.div>

      {/* Projects List */}
      <div className="space-y-20 md:space-y-32 px-6 md:px-12">
        {projectsList.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;

const ProjectCard = ({
  project,
  index,
}: {
  project: IProject;
  index: number;
}) => {
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['-10deg', '10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['10deg', '-10deg']);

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

  const isEven = index % 2 === 0;
  const displayedFeatures = showAllFeatures
    ? project.features
    : project.features.slice(0, 3);

  return (
    <motion.div
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
    >
      {/* Project Info - Left side for even, right side for odd */}
      <div
        className={`lg:col-span-5 ${
          isEven ? 'lg:order-1' : 'lg:order-2 lg:text-right'
        }`}
      >
        {/* Status and Number */}
        <div
          className={`flex items-center gap-2 mb-4 ${
            isEven ? '' : 'lg:justify-end'
          }`}
        >
          <span className="text-xs uppercase tracking-wider text-caramel">
            {project.status}
          </span>
          <span className="text-xs text-black/40">• 0{index + 1}</span>
        </div>

        {/* Title */}
        <h3 className="text-3xl sm:text-4xl md:text-5xl uppercase tracking-tighter leading-none mb-4 text-black">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-black/70 mb-6 text-sm md:text-base leading-relaxed">
          {project.description}
        </p>

        {/* Key Features */}
        <div className="mb-6">
          <h4
            className={`text-xs uppercase tracking-wider text-caramel mb-3 ${
              isEven ? '' : 'lg:text-right'
            }`}
          >
            Key Features
          </h4>
          <ul className="space-y-2">
            {displayedFeatures.map((feature, idx) => (
              <li
                key={idx}
                className={`text-xs md:text-sm text-black/60 leading-relaxed flex items-start gap-2 ${
                  isEven ? '' : 'lg:flex-row-reverse lg:text-right'
                }`}
              >
                <span className="text-caramel mt-0.5 shrink-0">•</span>
                <span className="flex-1">{feature}</span>
              </li>
            ))}
          </ul>
          {project.features.length > 3 && (
            <button
              onClick={() => setShowAllFeatures(!showAllFeatures)}
              className={`text-xs text-caramel hover:underline mt-2 ${
                isEven ? '' : 'lg:w-full lg:text-right'
              }`}
            >
              {showAllFeatures
                ? 'Show less'
                : `+${project.features.length - 3} more features`}
            </button>
          )}
        </div>

        {/* Tech Stack */}
        <div
          className={`flex flex-wrap gap-2 mb-8 ${
            isEven ? '' : 'lg:justify-end'
          }`}
        >
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1 bg-caramel/10 text-caramel rounded-full"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="text-xs px-3 py-1 bg-caramel/10 text-caramel rounded-full">
              +{project.techStack.length - 5} more
            </span>
          )}
        </div>

        {/* Links */}
        <div
          className={`flex flex-wrap gap-4 ${isEven ? '' : 'lg:justify-end'}`}
        >
          <Link
            href={project.liveLink}
            target="_blank"
            className="group flex items-center gap-2 px-5 py-3 bg-caramel text-cream text-xs md:text-sm uppercase rounded-full hover:bg-caramel/90 transition"
          >
            <span>View Live</span>
            <ArrowUpRightIcon className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
          <Link
            href={project.githubLink}
            target="_blank"
            className="flex items-center gap-2 px-5 py-3 border border-caramel text-caramel text-xs md:text-sm uppercase rounded-full hover:bg-caramel/5 transition"
          >
            <span>GitHub</span>
          </Link>
        </div>
      </div>

      {/* Project Image - Right side for even, left side for odd */}
      <div
        className={`lg:col-span-7 flex items-center justify-center ${
          isEven ? 'lg:order-2' : 'lg:order-1'
        }`}
        style={{ perspective: '1000px' }}
      >
        <motion.div
          className="relative w-full max-w-2xl aspect-video rounded-lg overflow-hidden shadow-lg"
          style={{
            transformStyle: 'preserve-3d',
            rotateX,
            rotateY,
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          whileHover={{
            scale: 1.02,
            boxShadow: '0 25px 50px -12px rgba(212, 163, 115, 0.3)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-center"
          />
        </motion.div>
      </div>
    </motion.div>
  );
};
