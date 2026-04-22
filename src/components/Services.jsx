import React from 'react';
import { Timer, Utensils, Scissors } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Timer className="w-8 h-8 text-orange-500" />,
    title: "60 Seconds in the Morning",
    description: "Mix ingredients using our exact, ready-made formulas. No guessing, no complex recipes. Just blend and go, keeping your energy high all morning."
  },
  {
    icon: <Utensils className="w-8 h-8 text-orange-500" />,
    title: "Full, Solid Lunches",
    description: "Eat your usual solid food following our simple guidelines. You don't have to drink liquids all day or cook separate meals while your family eats."
  },
  {
    icon: <Scissors className="w-8 h-8 text-orange-500" />,
    title: "Drop a Dress Size",
    description: "After 14 days, you'll be shopping for clothes 1-2 sizes smaller. This isn't water weight—it's actual fat loss driven by stabilized hormones and killed cravings."
  }
];

export default function Services() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Soft gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-teal-50/50 -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
            How The Protocol Works
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Forget everything you know about standard "smoothie diets" that leave you starving and exhausted. This is a sustainable protocol designed for a real woman's busy life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass-card p-10 rounded-[2rem] group"
            >
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 font-serif">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
