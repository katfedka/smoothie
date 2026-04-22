import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden mesh-gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Left Text Content */}
          <motion.div 
            className="flex-1 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span 
              variants={itemVariants}
              className="inline-block py-1 px-4 rounded-full bg-white/80 backdrop-blur-sm border border-white text-orange-600 font-semibold text-sm mb-6 tracking-wide shadow-sm"
            >
              ✨ No Starvation. No Yo-Yo Effect.
            </motion.span>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-slate-900 leading-[1.1] mb-6"
            >
              Zip your favorite jeans again: <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-teal-400">
                -5cm waist
              </span> in 14 days.
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              A science-based 14-day protocol for women 30+ that balances hormones and kills sugar cravings. Get full meals in 60 seconds without cooking separate dishes for your family.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a 
                href="https://dailyhealthy-lifestyle.convertri.com/#aff=katfyk" 
                className="w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-full shadow-lg shadow-orange-500/40 transition-all transform hover:-translate-y-1 hover:shadow-orange-500/60 flex items-center justify-center group text-lg"
              >
                Get My 14-Day Plan & Shopping List
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
            
            <motion.div variants={itemVariants} className="mt-10 flex flex-wrap justify-center lg:justify-start gap-5 text-sm text-slate-600 font-medium">
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-teal-500 mr-2" />
                <span>Scientifically proven</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-teal-500 mr-2" />
                <span>Instant access</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-teal-500 mr-2" />
                <span>Family-friendly</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image Content */}
          <motion.div 
            className="flex-1 w-full max-w-lg lg:max-w-none relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Decorative Blobs Behind Image */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-teal-100 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob animation-delay-4000"></div>
            
            <div className="relative z-10 glass-card p-4 rounded-[2rem] animate-float shadow-2xl">
              <img 
                src="/hero-image.png" 
                alt="Premium healthy green smoothie" 
                className="rounded-[1.5rem] w-full h-auto object-cover aspect-[4/5] shadow-inner"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-teal-50 flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 font-bold text-xl">
                  14
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Protocol</p>
                  <p className="text-slate-900 font-bold">Days to Results</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
