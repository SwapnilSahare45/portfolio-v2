'use client';

import { ArrowUpRightIcon } from '@heroicons/react/16/solid';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface IEducation {
  degree: string;
  institution: string;
  duration: string;
  location: string;
}

interface ICertification {
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
  link?: string;
}

const Education = () => {
  const education: IEducation[] = [
    {
      degree: 'MCA',
      institution: 'Sant Gadge Baba Amravati University (DCPE, HVPM)',
      duration: '2023 - 2025',
      location: 'Amravati, Maharashtra, India',
    },
    {
      degree: 'BCA',
      institution: 'Sant Gadge Baba Amravati University (VBCMR)',
      duration: '2020 - 2023',
      location: 'Yavatmal, Maharashtra, India',
    },
  ];

  const certifications: ICertification[] = [
    {
      name: 'Node.js',
      issuer: 'HCL GUVI',
      date: 'Oct 2025',
      credentialId: 'A02SC0684h8197W604',
      link: 'https://www.guvi.in/share-certificate/A02SC0684h8197W604',
    },
    {
      name: 'Mastering MongoDB',
      issuer: 'HCL GUVI',
      date: 'Jul 2025',
      credentialId: '1fI25881FhY32u7U3O',
      link: 'https://www.guvi.in/share-certificate/1fI25881FhY32u7U3O',
    },
    {
      name: 'JavaScript Zero to Hero',
      issuer: 'HCL GUVI',
      date: 'May 2025',
      credentialId: '7lO06q3s2Rk7481Y42',
      link: 'https://www.guvi.in/share-certificate/7lO06q3s2Rk7481Y42',
    },
  ];

  return (
    <section className="min-h-screen bg-ivory py-16 sm:py-20">
      {/* Header */}
      <motion.div
        className="px-6 sm:px-12 lg:px-36 mb-16 sm:mb-20"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="uppercase tracking-tighter text-sm text-caramel mb-2">
          Background
        </p>
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl uppercase tracking-tighter leading-none text-black">
          Education & Certifications
        </h2>
      </motion.div>

      {/* Education Section */}
      <div className="px-6 sm:px-12 lg:px-36 mb-20 sm:mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <ArrowUpRightIcon className="w-10 sm:w-12 text-caramel mb-4" />
            <h3 className="text-3xl sm:text-4xl uppercase tracking-tighter text-black">
              Education
            </h3>
          </motion.div>
          <div className="lg:col-span-8">
            <div className="space-y-6">
              {education.map((edu, index) => (
                <EducationCard key={index} education={edu} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Certifications Section */}
      <div className="px-6 sm:px-12 lg:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <motion.div
            className="lg:col-span-4 lg:text-right"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <ArrowUpRightIcon className="w-10 sm:w-12 text-caramel mb-4 lg:ml-auto" />
            <h3 className="text-3xl sm:text-4xl uppercase tracking-tighter text-black">
              Certifications
            </h3>
          </motion.div>
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-6">
              {certifications.map((cert, index) => (
                <CertificationCard
                  key={index}
                  certification={cert}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

const EducationCard = ({
  education,
  index,
}: {
  education: IEducation;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
    >
      <motion.div
        className="bg-cream rounded-2xl p-6 sm:p-8 border-2 border-transparent hover:border-caramel transition-all duration-300"
        whileHover={{
          x: 10,
          boxShadow: '0 20px 40px -12px rgba(212, 163, 115, 0.25)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
          <div>
            <h4 className="text-2xl sm:text-3xl uppercase tracking-tighter text-black mb-2">
              {education.degree}
            </h4>
            <p className="text-sm text-black/70 mb-1">
              {education.institution}
            </p>
            <p className="text-xs text-black/50">{education.location}</p>
          </div>
          <span className="text-xs uppercase tracking-wider text-caramel bg-caramel/10 px-4 py-2 rounded-full self-start">
            {education.duration}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CertificationCard = ({
  certification,
  index,
}: {
  certification: ICertification;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
    >
      <motion.div
        className="bg-sand rounded-2xl p-6 sm:p-8 border-2 border-transparent hover:border-caramel transition-all duration-300"
        whileHover={{
          x: -10,
          boxShadow: '0 20px 40px -12px rgba(212, 163, 115, 0.25)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
          <div>
            <h4 className="text-lg sm:text-xl uppercase tracking-tighter text-black mb-1">
              {certification.name}
            </h4>
            <p className="text-sm text-black/70">{certification.issuer}</p>
          </div>
          <span className="text-xs text-caramel">{certification.date}</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4 pt-4 border-t border-black/10">
          <p className="text-xs text-black/50 break-all">
            ID: {certification.credentialId}
          </p>
          {certification.link && (
            <Link
              href={certification.link}
              target="_blank"
              className="group inline-flex items-center justify-center gap-2 px-4 py-2 bg-caramel text-cream text-xs uppercase rounded-full hover:bg-caramel/90 transition"
            >
              <span>Verify</span>
              <ArrowUpRightIcon className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
