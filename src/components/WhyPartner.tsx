import { motion } from 'framer-motion';

const reasons = [
  {
    title: 'Local Expertise, Global Standards',
    description: 'Based in Baguio City, we combine local market understanding with internationally recognized best practices and certifications.',
  },
  {
    title: 'End-to-End Solutions',
    description: 'From planning and design through implementation and ongoing support — we handle the full technology lifecycle.',
  },
  {
    title: 'Proactive Security Posture',
    description: 'We don\'t wait for threats. Our security-first approach means vulnerabilities are identified and addressed before they become problems.',
  },
  {
    title: 'Scalable & Future-Proof',
    description: 'Every solution we deliver is designed to grow with your organization, avoiding costly rework or technology lock-in.',
  },
];

function WhyPartner() {
  return (
    <section className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">
            Why <span className="gradient-text">Partner</span> With Us
          </h2>
          <p className="section-subtitle">
            What sets OURTECH apart as your technology partner
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card flex gap-4"
            >
              <div className="flex-shrink-0 mt-1">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center">
                  <svg className="w-4 h-4 text-dark-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">{reason.title}</h3>
                <p className="text-dark-400 leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyPartner;
