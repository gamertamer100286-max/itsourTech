import { motion } from 'framer-motion';

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="section-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Smart. Secure.</span>
            <br />
            <span className="gradient-text">Future-Ready</span>
            <br />
            <span className="text-white">Technology</span>
          </h1>

          <p className="text-lg md:text-xl text-dark-300 max-w-2xl mx-auto mb-10">
            Empowering modern organizations with innovative ICT solutions,
            cybersecurity expertise, and cutting-edge infrastructure services.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-dark-950 font-semibold rounded-lg hover:from-orange-400 hover:to-amber-400 transition-all duration-300 shadow-lg shadow-orange-500/25"
            >
              Our Services
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 border border-orange-500/30 text-orange-400 font-semibold rounded-lg hover:bg-orange-500/10 transition-all duration-300"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
    </section>
  );
}

export default Hero;
