import { motion } from 'framer-motion';

const certifications = [
  {
    name: 'ISO 27001',
    description: 'Information Security Management',
    category: 'Security',
  },
  {
    name: 'CompTIA Security+',
    description: 'Cybersecurity Certification',
    category: 'Security',
  },
  {
    name: 'CCNA',
    description: 'Cisco Certified Network Associate',
    category: 'Networking',
  },
  {
    name: 'AWS Cloud Practitioner',
    description: 'Cloud Computing Certification',
    category: 'Cloud',
  },
  {
    name: 'CEH',
    description: 'Certified Ethical Hacker',
    category: 'Security',
  },
  {
    name: 'ITIL v4',
    description: 'IT Service Management',
    category: 'Management',
  },
];

function Certifications() {
  return (
    <section id="certifications" className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">
            Certifications & <span className="gradient-text">Credentials</span>
          </h2>
          <p className="section-subtitle">
            Our team holds industry-recognized certifications ensuring the highest standards of service
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="card flex items-center gap-4"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-semibold">{cert.name}</h3>
                <p className="text-sm text-dark-400">{cert.description}</p>
                <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400">
                  {cert.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* DTAP Certificate image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="card inline-block p-4">
            <img
              src="/DTAP Certifcate.jpg"
              alt="DTAP Certificate - OURTECH Information Technology Solutions"
              className="rounded-lg max-w-md w-full mx-auto"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Certifications;
