function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-orange-500/10 bg-dark-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/Ourtech enhanced logo.png"
                alt="OURTECH logo"
                className="h-8 w-auto"
              />
              <span className="text-lg font-bold gradient-text">OURTECH</span>
            </div>
            <p className="text-sm text-dark-400 leading-relaxed">
              Smart. Secure. Future-Ready Technology for Modern Organizations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Services', 'Certifications', 'Clients', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-dark-400 hover:text-orange-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {[
                'Cybersecurity',
                'Network Infrastructure',
                'IoT Solutions',
                'Drone Technology',
                'GRC & Compliance',
              ].map((service) => (
                <li key={service}>
                  <span className="text-sm text-dark-400">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-orange-500/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-500">
            &copy; {currentYear} OURTECH Information Technology Solutions. All rights reserved.
          </p>
          <p className="text-xs text-dark-600">
            Baguio City, Philippines
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
