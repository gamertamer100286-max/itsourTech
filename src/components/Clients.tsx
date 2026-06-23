import { motion } from 'framer-motion';

const clients = [
  'Government Agencies',
  'Educational Institutions',
  'Healthcare Organizations',
  'Financial Services',
  'Manufacturing',
  'Retail & E-Commerce',
  'Telecommunications',
  'Construction & Engineering',
];

function Clients() {
  return (
    <section id="clients" className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">
            Industries We <span className="gradient-text">Serve</span>
          </h2>
          <p className="section-subtitle">
            Trusted by organizations across diverse sectors throughout the Philippines
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {clients.map((client, index) => (
            <motion.div
              key={client}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="card text-center py-8 hover:scale-[1.03] transition-transform"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-orange-500/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-sm font-medium text-dark-200">{client}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Clients;
