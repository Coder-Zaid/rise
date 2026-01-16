const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="container-width px-6 lg:px-16 py-12 lg:py-16">
        <div className="grid lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg"></div>
              <span className="text-2xl font-bold">RISE</span>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-300 leading-relaxed max-w-md">
                Building tomorrow's leaders through exceptional education and long-term mentorship. 
                Where every child's potential finds its purpose.
              </p>
              
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium text-gray-300">
                  Trusted by 400+ families since 2010
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Programs</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Foundation (Grades 6-8)</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Development (Grades 9-10)</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Excellence (Grades 11-12)</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Summer Workshops</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Connect</h3>
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span className="text-gray-300">admissions@rise-mentorship.com</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <span className="text-gray-300">+1 (555) 123-4567</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-300">123 Education Boulevard<br />Learning City, LC 12345</span>
                </div>
              </div>

              <div className="flex space-x-4 pt-2">
                <button className="w-10 h-10 bg-green-400/20 rounded-lg flex items-center justify-center hover:bg-green-400/30 transition-colors">
                  <span className="text-xs font-semibold">F</span>
                </button>
                <button className="w-10 h-10 bg-green-400/20 rounded-lg flex items-center justify-center hover:bg-green-400/30 transition-colors">
                  <span className="text-xs font-semibold">L</span>
                </button>
                <button className="w-10 h-10 bg-green-400/20 rounded-lg flex items-center justify-center hover:bg-green-400/30 transition-colors">
                  <span className="text-xs font-semibold">I</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-sm text-gray-400">
              © 2024 RISE Mentorship. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
