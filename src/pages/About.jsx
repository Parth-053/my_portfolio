import { motion } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Code2, Trophy, BookOpen, Users } from 'lucide-react';
import profile  from '../assets/profile.png';


export function About() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 left-10 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: '1s' }}
      ></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-center mb-4 text-white">About Me</h2>
          <div className="flex justify-center mb-4">
            <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"></div>
          </div>
          <p className="text-center text-slate-300 mb-16 max-w-2xl mx-auto">
            Driven by curiosity and a passion for technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            className="order-2 md:order-1"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-4 text-white">Hello! </h3>
            <p className="text-slate-300 mb-6 leading-relaxed">
              I am Parth, a second-year Computer Science and Engineering student at SVNIT, actively building my skills in software development with a strong focus on real-world projects. I enjoy learning by doing and have worked extensively on full-stack web applications, especially e-commerce and platform-based systems inspired by real products like Flipkart and Instagram.
            </p>
            <p className="text-slate-300 mb-6 leading-relaxed">
              My primary interests lie in full-stack development, where I work with React, modern UI frameworks, and backend integrations using databases and authentication systems. I focus on writing clean, structured code and building scalable features such as product listings, customization flows, authentication, and dashboard-style interfaces. I am also exploring cross-platform app development and AI-assisted features that enhance user experience while remaining controlled and reliable.
            </p>
            <p className="text-slate-300 leading-relaxed">
              I am always open to learning, collaborating, and building meaningful projects that challenge me technically and help me grow as an engineer.
            </p>
          </motion.div>
          

          <motion.div
            className="order-1 md:order-2 flex justify-center"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2 flex justify-center"
          >
            {/* IMAGE CARD */}
            <div className="relative w-full max-w-[320px] aspect-[3/4] rounded-2xl overflow-hidden">

              {/* IMAGE */}
              <ImageWithFallback
                src={profile}
                alt="my-pic"
                className="w-full h-full object-cover object-top"
              />

              {/* INNER GLOW (SAFE – NO BLEED) */}
              <div
                className="
                  absolute inset-0
                  rounded-2xl
                  pointer-events-none
                  bg-gradient-to-tr
                  from-cyan-500/30
                  via-purple-500/30
                  to-blue-500/30
                  mix-blend-overlay
                  animate-pulse
                "
              />

              {/* BORDER */}
              <div className="absolute inset-0 rounded-2xl border border-slate-700" />
            </div>
          </motion.div>



        </div>

        
      </div>
    </section>
  );
}
