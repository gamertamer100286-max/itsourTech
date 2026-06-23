import { motion } from 'framer-motion';

const services = [
  {
    title: 'Cybersecurity Solutions',
    description: 'Comprehensive security assessments, penetration testing, incident response, and managed security services to protect your digital assets.',
    icon: '🛡️',
  },
  {
    title: 'Network Infrastructure',
    description: 'Design, deployment, and management of robust network infrastructure including structured cabling, wireless solutions, and data centers.',
    icon: '🌐',
  },
  {
    title: 'IoT & Smart Systems',
    description: 'Internet of Things solutions for smart buildings, industrial monitoring, and connected environments that drive efficiency.',
    icon: '📡',
  },
  {
    title: 'Drone Technology',
    description: 'Aerial surveying, mapping, inspection services, and custom drone solutions for agriculture, construction, and security applications.',
    icon: '🚁',
  },
  {
    title: 'GRC & Compliance',
    description: 'Governance, Risk, and Compliance consulting to help organizations meet regulatory requirements and manage IT risks effectively.',
    icon: '📋',
  },
  {
    title: 'ICT Consulting',
    description: 'Strategic technology planning, digital transformation roadmaps, and IT advisory services tailored to your business objectives.',
    icon: '💡',
  },
];

function Services() {
  return (
    <section id="services" className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="section-subtitle">
            Comprehensive technology solutions to power your organization's digital journey
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card group hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="text-4xl mb-4" aria-hidden="true">{service.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-orange-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-dark-400 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
