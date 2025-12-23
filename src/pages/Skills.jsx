import { motion } from 'motion/react';
import { Code2, Database, Globe, Server, Smartphone, Cpu } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Globe,
    skills: ['React', 'Tailwind CSS',  ],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'MongoDB Atlas', 'Firebase'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Languages',
    icon: Code2,
    skills: ['JavaScript', 'Python', ,'C++', 'SQL'],
    color: 'from-orange-500 to-red-500',
  },
  
];

const tools = [
  { name: 'Git', icon: '🔧' },
  { name: 'VS Code', icon: '💻' },
  { name: 'Figma', icon: '🎨' },
  { name: 'MongoDB Atlas', icon: '🍃' },
];

export function Skills() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background */}
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
      ></motion.div>
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
      ></motion.div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-center mb-4 text-white">Technical Skills</h2>
          <div className="flex justify-center mb-4">
            <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"></div>
          </div>
          <p className="text-center text-slate-300 mb-16 max-w-2xl mx-auto">
            Technologies and tools I work with to build amazing projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative"
            >
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${category.color} rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-all duration-500`}></div>
              <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-slate-600 transition-all duration-300 backdrop-blur-sm shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div 
                    className={`p-3 bg-gradient-to-br ${category.color} rounded-xl shadow-lg`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <category.icon className="text-white" size={24} />
                  </motion.div>
                  <h3 className="text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="px-3 py-1.5 bg-slate-700/50 text-slate-300 rounded-lg border border-slate-600 hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-slate-700 transition-all duration-200 cursor-default shadow-md"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-center gap-2 mb-6">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-lg"
            ></motion.div>
            <h3 className="text-white text-center bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Tools & Platforms
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {tools.map((tool, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.2, y: -8, rotate: [0, -5, 5, 0] }}
                className="px-4 py-2.5 bg-slate-700/60 text-slate-300 rounded-xl border-2 border-slate-600 hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-slate-700 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 cursor-default shadow-lg backdrop-blur-sm flex items-center gap-2"
              >
                <span className="text-lg">{tool.icon}</span>
                {tool.name}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
