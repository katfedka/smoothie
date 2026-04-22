import React from 'react';
import { motion } from 'framer-motion';

const team = [
  {
    name: "Dr. Sarah Jenkins",
    role: "Women's Hormone Specialist",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
    bio: "With 15+ years of clinical experience, Dr. Jenkins designed this protocol to specifically target cortisol and insulin resistance in women over 30."
  },
  {
    name: "Emma Roberts, MS, RD",
    role: "Clinical Dietitian",
    image: "https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&w=600&q=80",
    bio: "Emma ensured every smoothie formula contains the exact ratio of protein, healthy fats, and fiber so you never feel starved or weak."
  },
  {
    name: "Lisa Thompson",
    role: "Behavioral Change Coach",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    bio: "Lisa developed the family-integration strategies, ensuring you won't feel like the 'odd one out' at the dinner table."
  }
];

export default function Team() {
  return (
    <section className="py-24 relative bg-teal-900 text-white overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-teal-900 via-teal-800 to-teal-900 opacity-90 -z-10"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500 rounded-full mix-blend-screen filter blur-[100px] opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white">
            Backed by Science, Designed by Experts
          </h2>
          <p className="text-lg text-teal-100/80 leading-relaxed">
            No "magic" ingredients. Just a scientifically validated approach created by professionals who understand the female body after 30.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {team.map((member, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white/10 backdrop-blur-md rounded-[2rem] overflow-hidden border border-white/20 group"
            >
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 to-transparent"></div>
              </div>
              <div className="p-8 -mt-12 relative z-10">
                <h3 className="text-2xl font-bold text-white font-serif mb-1">{member.name}</h3>
                <p className="text-orange-400 font-medium text-sm mb-5 uppercase tracking-wider">{member.role}</p>
                <p className="text-teal-50/80 leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
