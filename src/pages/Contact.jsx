import { motion } from 'motion/react';
import { Mail, Linkedin, Github, MapPin, Phone, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useState } from 'react';
import emailjs from '@emailjs/browser';


const socialLinks = [
  { icon: Github, href: 'https://github.com/Parth-053', label: 'GitHub', color: 'hover:text-white', gradient: 'from-slate-600 to-slate-800' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/sosa-parth-a9a791319?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn', color: 'hover:text-blue-400', gradient: 'from-blue-500 to-blue-600' },
  { icon: Mail, href: 'mailto:sosaparth007@gmail.com', label: 'Email', color: 'hover:text-cyan-400', gradient: 'from-cyan-500 to-cyan-600' },
];

const contactInfo = [
  { icon: Mail, text: 'sosaparth007@gmail.com', label: 'Email', gradient: 'from-cyan-500 to-blue-500' },
  { icon: Phone, text: '+91 9510782183', label: 'Phone', gradient: 'from-green-500 to-emerald-500' },
  { icon: MapPin, text: 'Kodinar, India', label: 'Location', gradient: 'from-purple-500 to-pink-500' },
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
  e.preventDefault();

  emailjs
    .send(
      'service_1iawseq',      
      'template_m6ff1ul',    
      {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      },
      'kV0FF6tjRZf0ditjp'    
    )
    .then(() => {
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    })
    .catch((error) => {
      console.error('EmailJS Error:', error);
      alert('Failed to send message. Please try again.');
    });
};


  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-b from-slate-950 via-indigo-950/30 to-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
      ></motion.div>
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.25, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
      ></motion.div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-center mb-4 text-white">Get In Touch</h2>
          <div className="flex justify-center mb-4">
            <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"></div>
          </div>
          <p className="text-center text-slate-300 mb-16 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Let's build something amazing together!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-6 text-white">Let's Connect</h3>
            <p className="text-slate-300 mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities 
              to contribute to exciting tech ventures. Feel free to reach out!
            </p>

            <div className="space-y-4 mb-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-r ${info.gradient} rounded-lg opacity-30 group-hover:opacity-50 blur-md transition-all`}></div>
                    <div className={`relative p-3 bg-gradient-to-br ${info.gradient} rounded-lg shadow-xl`}>
                      <info.icon className="text-white" size={20} />
                    </div>
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm">{info.label}</p>
                    <span className="text-slate-200 group-hover:text-cyan-400 transition-colors">{info.text}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.1 }}
                  className="relative group"
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${social.gradient} rounded-lg opacity-0 group-hover:opacity-100 blur transition-all duration-300`}></div>
                  <div className={`relative p-3 bg-slate-800 border border-slate-700 rounded-lg group-hover:bg-gradient-to-br group-hover:${social.gradient} transition-all shadow-lg`}>
                    <social.icon size={20} className="text-slate-300 group-hover:text-white transition-colors" />
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-all duration-1000"></div>
            <form onSubmit={handleSubmit} className="relative bg-gradient-to-br from-slate-800/80 to-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm space-y-6 shadow-2xl">
              <div>
                <label htmlFor="name" className="block mb-2 text-slate-300">
                  Name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 text-slate-300">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block mb-2 text-slate-300">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 resize-none transition-all"
                />
              </div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-600 hover:via-blue-600 hover:to-purple-600 text-white border-0 shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] transition-all" 
                  size="lg"
                >
                  <Send size={18} className="mr-2" />
                  Send Message
                </Button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
