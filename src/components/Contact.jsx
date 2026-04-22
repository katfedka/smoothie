import React from 'react';
import { ShieldCheck, Clock, CreditCard, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[3rem] p-10 md:p-16 text-center overflow-hidden mesh-gradient-bg border border-white/50 shadow-2xl"
        >
          {/* Inner glass effect */}
          <div className="absolute inset-0 bg-white/40 backdrop-blur-sm -z-10"></div>
          
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            Ready to break the yo-yo cycle?
          </h2>
          <p className="text-lg md:text-xl text-slate-700 mb-12 max-w-2xl mx-auto leading-relaxed">
            Stop wasting money on ingredients that go bad in your fridge and "free" recipes that aren't optimized for hormone balance. Get the exact step-by-step protocol today.
          </p>

          <div className="grid sm:grid-cols-3 gap-8 mb-12">
            <div className="glass-card bg-white/60 p-6 rounded-2xl flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4 text-orange-500">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">No Expensive Foods</h4>
              <p className="text-sm text-slate-600">Every ingredient is available at your local grocery store.</p>
            </div>
            
            <div className="glass-card bg-white/60 p-6 rounded-2xl flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4 text-orange-500">
                <Clock className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Instant Access</h4>
              <p className="text-sm text-slate-600">Start tomorrow morning. Everything is delivered immediately.</p>
            </div>
            
            <div className="glass-card bg-white/60 p-6 rounded-2xl flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4 text-orange-500">
                <CreditCard className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">One-Time Payment</h4>
              <p className="text-sm text-slate-600">No hidden subscriptions. No recurring charges.</p>
            </div>
          </div>

          <motion.a 
            href="https://dailyhealthy-lifestyle.convertri.com/#aff=katfyk" 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center w-full sm:w-auto px-12 py-5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-full shadow-xl shadow-orange-500/40 transition-all text-xl group"
          >
            Get My 14-Day Plan Now
            <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          
          <p className="mt-8 text-sm font-medium text-slate-500 uppercase tracking-widest">
            Join thousands of women who finally found a sustainable way.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
