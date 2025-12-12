export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-slate-800">
                Build<span className="text-orange-600">Right</span>
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="text-slate-700 hover:text-orange-600 transition">Services</a>
              <a href="#about" className="text-slate-700 hover:text-orange-600 transition">About</a>
              <a href="#projects" className="text-slate-700 hover:text-orange-600 transition">Projects</a>
              <a href="#contact" className="text-slate-700 hover:text-orange-600 transition">Contact</a>
            </div>
            <button className="bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-orange-700 transition">
              Get Quote
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Building Your Dreams Into Reality
              </h1>
              <p className="text-xl text-slate-300 mb-8">
                Professional construction services with over 25 years of experience. 
                Quality craftsmanship, on-time delivery, and exceptional results.
              </p>
              <div className="flex gap-4">
                <button className="bg-orange-600 text-white px-8 py-3 rounded-md hover:bg-orange-700 transition font-semibold">
                  Start Your Project
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white hover:text-slate-900 transition font-semibold">
                  View Portfolio
                </button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-slate-700/50 backdrop-blur-sm p-8 rounded-lg border border-slate-600">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-orange-500">25+</div>
                    <div className="text-slate-300 mt-2">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-orange-500">500+</div>
                    <div className="text-slate-300 mt-2">Projects Done</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-orange-500">100%</div>
                    <div className="text-slate-300 mt-2">Satisfaction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-orange-500">50+</div>
                    <div className="text-slate-300 mt-2">Expert Team</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Our Services</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Comprehensive construction solutions tailored to your needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg border border-slate-200 hover:shadow-xl transition">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Residential Construction</h3>
              <p className="text-slate-600 mb-4">
                Custom home building, additions, and remodeling services for your dream home.
              </p>
              <a href="#contact" className="text-orange-600 font-semibold hover:text-orange-700">Learn More →</a>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg border border-slate-200 hover:shadow-xl transition">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Commercial Projects</h3>
              <p className="text-slate-600 mb-4">
                Office buildings, retail spaces, and industrial facilities built to specification.
              </p>
              <a href="#contact" className="text-orange-600 font-semibold hover:text-orange-700">Learn More →</a>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg border border-slate-200 hover:shadow-xl transition">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Renovations</h3>
              <p className="text-slate-600 mb-4">
                Transform your existing space with expert renovation and remodeling services.
              </p>
              <a href="#contact" className="text-orange-600 font-semibold hover:text-orange-700">Learn More →</a>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg border border-slate-200 hover:shadow-xl transition">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Project Management</h3>
              <p className="text-slate-600 mb-4">
                Comprehensive project oversight from planning to completion and handover.
              </p>
              <a href="#contact" className="text-orange-600 font-semibold hover:text-orange-700">Learn More →</a>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg border border-slate-200 hover:shadow-xl transition">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 15.536c-1.171 1.952-3.07 1.952-4.242 0-1.172-1.953-1.172-5.119 0-7.072 1.171-1.952 3.07-1.952 4.242 0M8 10.5h4m-4 3h4m9-1.5a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Design & Planning</h3>
              <p className="text-slate-600 mb-4">
                Architectural design, 3D visualization, and comprehensive project planning.
              </p>
              <a href="#contact" className="text-orange-600 font-semibold hover:text-orange-700">Learn More →</a>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg border border-slate-200 hover:shadow-xl transition">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Consulting Services</h3>
              <p className="text-slate-600 mb-4">
                Expert advice on construction, permits, regulations, and cost optimization.
              </p>
              <a href="#contact" className="text-orange-600 font-semibold hover:text-orange-700">Learn More →</a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">About BuildRight Construction</h2>
              <p className="text-lg text-slate-600 mb-6">
                With over 25 years of experience in the construction industry, BuildRight Construction 
                has established itself as a trusted name in delivering high-quality building solutions.
              </p>
              <p className="text-lg text-slate-600 mb-6">
                Our team of skilled professionals is committed to excellence, safety, and customer 
                satisfaction. We combine traditional craftsmanship with modern technology to deliver 
                projects that exceed expectations.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-orange-600 mr-3 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-semibold text-slate-800">Licensed & Insured</h4>
                    <p className="text-slate-600">Fully licensed contractors with comprehensive insurance coverage</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-orange-600 mr-3 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-semibold text-slate-800">Quality Guaranteed</h4>
                    <p className="text-slate-600">We stand behind our work with comprehensive warranties</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-orange-600 mr-3 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-semibold text-slate-800">On-Time Delivery</h4>
                    <p className="text-slate-600">Committed to completing projects on schedule and within budget</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-orange-600 p-8 rounded-lg text-white">
              <h3 className="text-3xl font-bold mb-6">Why Choose Us?</h3>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Award-winning construction excellence</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Transparent pricing with no hidden costs</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Sustainable and eco-friendly building practices</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Dedicated project manager for each job</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>State-of-the-art equipment and techniques</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Outstanding customer service and support</span>
                </li>
              </ul>
              <button className="mt-8 bg-white text-orange-600 px-8 py-3 rounded-md hover:bg-slate-100 transition font-semibold w-full">
                Request Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Featured Projects</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Take a look at some of our recently completed projects
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-lg shadow-lg">
              <div className="bg-gradient-to-br from-slate-600 to-slate-800 h-64 flex items-center justify-center">
                <div className="text-white text-center p-6">
                  <h4 className="text-2xl font-bold mb-2">Modern Office Complex</h4>
                  <p className="text-slate-300">Commercial Construction</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-orange-600 opacity-0 group-hover:opacity-90 transition-opacity flex items-center justify-center">
                <button className="text-white border-2 border-white px-6 py-2 rounded-md font-semibold">
                  View Details
                </button>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg shadow-lg">
              <div className="bg-gradient-to-br from-slate-700 to-slate-900 h-64 flex items-center justify-center">
                <div className="text-white text-center p-6">
                  <h4 className="text-2xl font-bold mb-2">Luxury Residence</h4>
                  <p className="text-slate-300">Residential Construction</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-orange-600 opacity-0 group-hover:opacity-90 transition-opacity flex items-center justify-center">
                <button className="text-white border-2 border-white px-6 py-2 rounded-md font-semibold">
                  View Details
                </button>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg shadow-lg">
              <div className="bg-gradient-to-br from-slate-600 to-slate-800 h-64 flex items-center justify-center">
                <div className="text-white text-center p-6">
                  <h4 className="text-2xl font-bold mb-2">Shopping Center</h4>
                  <p className="text-slate-300">Commercial Development</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-orange-600 opacity-0 group-hover:opacity-90 transition-opacity flex items-center justify-center">
                <button className="text-white border-2 border-white px-6 py-2 rounded-md font-semibold">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
              <p className="text-xl text-slate-300 mb-8">
                Ready to start your project? Contact us today for a free consultation and quote.
              </p>
              <div className="space-y-6">
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-orange-600 mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div>
                    <h4 className="font-semibold mb-1">Phone</h4>
                    <p className="text-slate-300">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-orange-600 mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-slate-300">info@buildright.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-orange-600 mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <h4 className="font-semibold mb-1">Address</h4>
                    <p className="text-slate-300">123 Construction Ave<br />Building City, BC 12345</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-slate-800 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-6">Request a Quote</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 rounded-md bg-slate-700 border border-slate-600 text-white focus:outline-none focus:border-orange-600"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-2 rounded-md bg-slate-700 border border-slate-600 text-white focus:outline-none focus:border-orange-600"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-2 rounded-md bg-slate-700 border border-slate-600 text-white focus:outline-none focus:border-orange-600"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Project Type</label>
                  <select className="w-full px-4 py-2 rounded-md bg-slate-700 border border-slate-600 text-white focus:outline-none focus:border-orange-600">
                    <option>Residential Construction</option>
                    <option>Commercial Construction</option>
                    <option>Renovation</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-2 rounded-md bg-slate-700 border border-slate-600 text-white focus:outline-none focus:border-orange-600"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-orange-600 text-white px-6 py-3 rounded-md hover:bg-orange-700 transition font-semibold">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                Build<span className="text-orange-600">Right</span>
              </h3>
              <p className="text-slate-400">
                Building excellence since 1998. Your trusted partner in construction.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-orange-600 transition">Residential</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Commercial</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Renovations</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Consulting</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-orange-600 transition">About Us</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Projects</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Careers</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-orange-600 transition">Facebook</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Instagram</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">LinkedIn</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2024 BuildRight Construction. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
