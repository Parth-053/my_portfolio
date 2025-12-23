import { motion } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Badge } from '../components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Intership Candidate Finder',
    description: 'Web application to match internship candidates with suitable opportunities using advanced algorithms.',
    image: 'https://images.unsplash.com/photo-1709455560403-79f98f108594?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGxhcHRvcHxlbnwxfHx8fDE3NjEyNTEzNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['React', 'Node.js', 'MongoDB', 'C++ oops'],
    github: 'https://github.com/Parth-053/intership_candidate_finder',
    live: '#',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Gifty',
    description: 'AI-powered gift recommendation platform that suggests personalized gifts based on user preferences and occasions.',
    image: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjEyMTA4MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['React-vite', 'Node js', 'MongoDB', 'Cloudinary'],
    github: 'https://github.com/Parth-053/Gifty',
    live: '#',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Rabuste-Cafe',
    description: 'E-commerce platform for a coffee business featuring product listings, customization options, and secure checkout.',
    image: 'https://images.unsplash.com/photo-1633250391894-397930e3f5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjEyMTM1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['React', 'Node js', 'Tailwind', 'MongoDB'],
    github: 'https://github.com/shravyapatel2803/Rabuste-Coffee-Project-GWOC-26-',
    live: '#',
    gradient: 'from-green-500 to-emerald-500',
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-gradient-to-b from-slate-950 via-indigo-950/30 to-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
      ></motion.div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-center mb-4 text-white">Featured Projects</h2>
          <div className="flex justify-center mb-4">
            <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"></div>
          </div>
          <p className="text-center text-slate-300 mb-16 max-w-2xl mx-auto">
            A showcase of my recent work in web development, AI, and software engineering
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700 hover:border-slate-600 transition-all duration-300 backdrop-blur-sm shadow-xl hover:shadow-2xl">
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-80"></div>
                  
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.a 
                      href={project.github}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="bg-slate-900/90 backdrop-blur-sm p-2 rounded-lg hover:bg-cyan-500 transition-colors shadow-lg"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={18} className="text-white" />
                    </motion.a>
                    <motion.a 
                      href={project.live}
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      className="bg-slate-900/90 backdrop-blur-sm p-2 rounded-lg hover:bg-cyan-500 transition-colors shadow-lg"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={18} className="text-white" />
                    </motion.a>
                  </div>
                </div>
                
                <div className="relative p-6">
                  <h3 className="mb-3 text-white group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                  <p className="text-slate-300 mb-4 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tagIndex} 
                        variant="secondary"
                        className="bg-slate-700/50 text-cyan-400 border-slate-600 hover:bg-slate-700 hover:border-cyan-500/50 transition-all"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
