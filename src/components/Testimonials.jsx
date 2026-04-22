import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Amanda, 34",
    outcome: "Lost 4.5 cm off waist",
    text: "I was so scared this would be another liquid diet that would leave me shaking by 2 PM. I was completely wrong. The protein balance kept me full, and I still had dinner with my husband every night. It's been 2 months and the weight hasn't come back.",
  },
  {
    name: "Rachel, 41",
    outcome: "Dropped 2 dress sizes",
    text: "After 30, my metabolism just stopped. I tried keto and failed because of sugar cravings. These smoothies actually taste amazing, and within 4 days my cravings were gone. I didn't feel bloated, my digestion improved, and my energy is through the roof.",
  },
  {
    name: "Jessica, 38",
    outcome: "Lost 5 cm off waist",
    text: "I was skeptical about paying for a digital plan when there are free recipes online. But the structure here is what works. No expensive superfoods needed. Just grocery store ingredients and a plan that I could actually stick to with two kids.",
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block py-1 px-4 rounded-full bg-teal-50 text-teal-700 font-semibold text-sm mb-6 tracking-wide uppercase">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
            Real Women. Real Results. <br/>
            <span className="text-teal-600">No Rebounds.</span>
          </h2>
          <p className="text-lg text-slate-600">
            See how women just like you broke the cycle of strict dieting and finally saw lasting changes without giving up their social life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((review, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-slate-50 p-10 rounded-[2rem] relative border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-teal-100 rotate-180" />
              
              <div className="flex text-orange-400 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              
              <p className="text-slate-700 text-lg italic mb-8 leading-relaxed relative z-10">"{review.text}"</p>
              
              <div className="pt-6 border-t border-slate-200">
                <p className="font-bold text-slate-900 text-lg">{review.name}</p>
                <div className="inline-block mt-2 px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-semibold">
                  {review.outcome}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
