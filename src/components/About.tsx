import { motion } from 'framer-motion';

function About() {
  return (
    <section id="about" className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">
            About <span className="gradient-text">OURTECH</span>
          </h2>
          <p className="section-subtitle">
            Your trusted partner in Information and Communications Technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-dark-200 leading-relaxed mb-6">
              <strong className="text-orange-400">OURTECH Information Technology Solutions</strong> is
              a forward-thinking ICT company based in Baguio City, Philippines. We specialize in
              delivering smart, secure, and future-ready technology solutions to organizations of
              all sizes.
            </p>
            <p className="text-dark-300 leading-relaxed mb-6">
              Our team of certified professionals brings expertise in cybersecurity, network
              infrastructure, IoT systems, drone technology, and governance, risk & compliance (GRC)
              to help businesses thrive in the digital age.
            </p>
            <p className="text-dark-300 leading-relaxed">
              We believe in building long-term partnerships, delivering measurable results, and
              staying ahead of the technology curve so our clients never have to.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: '50+', label: 'Projects Delivered' },
              { value: '10+', label: 'Certified Experts' },
              { value: '99.9%', label: 'Uptime Guarantee' },
              { value: '24/7', label: 'Support Available' },
            ].map((stat) => (
              <div key={stat.label} className="card text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-dark-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
