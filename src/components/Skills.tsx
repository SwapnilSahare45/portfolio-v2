'use client';

import { motion } from 'framer-motion';
import {
  SiCloudinary,
  SiCss3,
  SiExpress,
  SiFramer,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';

interface ISkill {
  name: string;
  icon: any;
  color: string;
}

const Skills = () => {
  const allSkills: ISkill[] = [
    { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
    { name: 'CSS3', icon: SiCss3, color: '#1572B6' },
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'React', icon: SiReact, color: '#61DAFB' },
    { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'Framer Motion', icon: SiFramer, color: '#0055FF' },
    { name: 'Redux Toolkit', icon: SiRedux, color: '#764ABC' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name: 'Express.js', icon: SiExpress, color: '#000000' },
    { name: 'Socket.IO', icon: SiSocketdotio, color: '#010101' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Git', icon: SiGit, color: '#F05032' },
    { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
    { name: 'Cloudinary', icon: SiCloudinary, color: '#3448C5' },
    { name: 'JWT', icon: SiJsonwebtokens, color: '#000000' },
  ];

  return (
    <section className="min-h-screen bg-sand py-16 md:py-20 flex flex-col justify-center">
      {/* Header */}
      <motion.div
        className="px-6 md:px-16 lg:pl-36 mb-12 md:mb-16"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="uppercase tracking-tighter text-xs md:text-sm text-caramel mb-2">
          My Expertise
        </p>
        <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-none text-black">
          Technical Toolbox
        </h2>
      </motion.div>

      {/* Skills Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.05,
              },
            },
          }}
        >
          {allSkills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

const SkillCard = ({ skill }: { skill: ISkill }) => {
  const Icon = skill.icon;

  return (
    <motion.div
      className="group flex flex-col items-center gap-2 md:gap-3 cursor-pointer"
      variants={{
        hidden: { opacity: 0, scale: 0.8, y: 40 },
        visible: { opacity: 1, scale: 1, y: 0 },
      }}
      transition={{ duration: 0.6, type: 'spring' }}
      whileHover={{ y: -8 }}
    >
      {/* Icon Container */}
      <motion.div
        className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-2xl bg-ivory border-2 border-caramel/20 flex items-center justify-center group-hover:border-caramel group-hover:shadow-lg transition-all duration-300"
        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 0.5 }}
      >
        <Icon
          className="w-8 h-8 md:w-10 md:h-10"
          style={{ color: skill.color }}
        />
      </motion.div>

      {/* Skill Name */}
      <p className="text-[10px] sm:text-xs text-black/70 group-hover:text-black transition-colors text-center font-medium">
        {skill.name}
      </p>
    </motion.div>
  );
};
