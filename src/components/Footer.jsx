import { Heart, Github, Linkedin, Mail, Terminal, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const socialLinks = [
  { icon: Github, href: 'https://github.com/Parth-053', label: 'GitHub', gradient: 'from-slate-600 to-slate-800' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/sosa-parth-a9a791319?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn', gradient: 'from-blue-500 to-blue-600' },
  { icon: Mail, href: 'mailto:sosaparth007@gmail.com', label: 'Email', gradient: 'from-cyan-500 to-cyan-600' },
];

const quickLinks = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  
  const scrollToSection = (href) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-800 py-12 px-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div className="relative p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg shadow-lg">
                  <Terminal className="text-white" size={20} />
                </div>
              </div>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Parth Sosa
              </span>
              <Sparkles className="text-cyan-400 w-4 h-4" />
            </div>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              Computer Science student passionate about building innovative solutions 
              and exploring new technologies.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="relative group"
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${social.gradient} rounded-lg opacity-0 group-hover:opacity-100 blur transition-all duration-300`}></div>
                  <div className="relative p-2 bg-slate-800 border border-slate-700 rounded-lg group-hover:border-slate-600 transition-all shadow-lg">
                    <social.icon size={18} className="text-slate-400 group-hover:text-cyan-400 transition-colors" />
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                >
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-cyan-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Get In Touch</h4>
            <ul className="space-y-2 text-sm">
              <motion.li 
                className="text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
                whileHover={{ x: 5 }}
              >
                Kodinar, India
              </motion.li>
              <motion.li whileHover={{ x: 5 }}>
                <a href="mailto:sosaparth007@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors">
                  sosaparth007@gmail.com
                </a>
              </motion.li>
              <motion.li 
                className="text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
                whileHover={{ x: 5 }}
              >
                +91 9510782183
              </motion.li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="flex items-center justify-center gap-2 text-slate-400 text-sm">
            Designed & Built with 
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart size={16} className="text-cyan-500 fill-current" />
            </motion.span> 
            by Parth © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
