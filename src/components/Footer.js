import React from 'react';
import { Heart, Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-8">
          {/* Main Footer Message */}
          <div className="space-y-3">
            <p className="font-inter text-gray-400 flex items-center justify-center gap-2">
              Made with 
              <Heart className="w-4 h-4 text-red-400 fill-current animate-pulse" />
              by 
              <span
                className="font-space-grotesk font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent hover:from-purple-400 hover:to-blue-400 transition-all duration-300 cursor-pointer"
                data-cursor="That's me!"
              >
                Noxon
              </span>
            </p>

            <div className="text-sm text-gray-500">
              © {currentYear} Noxon. All rights reserved.
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-full bg-gray-900 text-gray-400 hover:bg-blue-400/10 hover:text-blue-400 transition-all duration-300 hover:scale-110 hover:shadow-lg"
              data-cursor="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-full bg-gray-900 text-gray-400 hover:bg-blue-400/10 hover:text-blue-400 transition-all duration-300 hover:scale-110 hover:shadow-lg"
              data-cursor="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-full bg-gray-900 text-gray-400 hover:bg-blue-400/10 hover:text-blue-400 transition-all duration-300 hover:scale-110 hover:shadow-lg"
              data-cursor="Twitter Profile"
            >
              <Twitter className="w-5 h-5" />
            </a>

          

            <button
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="group p-3 rounded-full bg-gray-900 text-gray-400 hover:bg-blue-400/10 hover:text-blue-400 transition-all duration-300 hover:scale-110 hover:shadow-lg"
              data-cursor="Send me a message"
            >
              <Mail className="w-5 h-5" />
            </button>
          </div> 
        </div>
      </div>
    </footer>
  );
};

export default Footer;
