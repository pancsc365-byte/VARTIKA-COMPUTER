import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, MessageCircle, Star, Award, Users, CheckCircle, Send } from 'lucide-react';
import { CONTACT_INFO, FACTS, TESTIMONIALS, COURSES_LIST } from '../constants';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export const HomePage: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'IDLE' | 'SENDING' | 'SUCCESS' | 'ERROR'>('IDLE');

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('SENDING');
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch("https://formspree.io/f/mbdddqar", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setFormStatus('SUCCESS');
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setFormStatus('IDLE'), 5000);
      } else {
        setFormStatus('ERROR');
      }
    } catch (error) {
      setFormStatus('ERROR');
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="w-full"
    >
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080" 
            alt="Computer Lab" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/80 to-black/90 mix-blend-multiply"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center mt-20">
          <motion.div variants={itemVariants} className="mb-6 inline-block p-2 rounded-full glass-panel border border-cyan-500/30">
            <span className="text-cyan-400 font-rajdhani font-bold tracking-widest px-4">PREMIUM EDUCATION PARTNER</span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-orbitron font-black text-white mb-6 text-3d leading-tight"
          >
            VARTIKA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">COMPUTER EDUCATION</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto font-light"
          >
            Master the digital world with Vartika Computer Education. 
            Advanced courses, expert training, and 100% career guidance.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-bold text-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-shadow">
              Explore Courses
            </button>
            <button className="px-8 py-4 glass-panel border border-white/20 rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
              Contact Us
            </button>
          </motion.div>
        </div>

        {/* Animated Floating Icons */}
        <div className="absolute inset-0 pointer-events-none">
           {[...Array(5)].map((_, i) => (
             <motion.div
               key={i}
               className="absolute text-cyan-500/20"
               initial={{ y: '100vh', x: Math.random() * 100 + 'vw' }}
               animate={{ y: '-10vh' }}
               transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, ease: 'linear' }}
             >
               <Award size={50 + Math.random() * 50} />
             </motion.div>
           ))}
        </div>
      </section>

      {/* INSTITUTE DETAILS & DIRECTOR MESSAGE */}
      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-4xl font-orbitron font-bold text-white mb-4 border-l-4 border-cyan-500 pl-4">DIRECTOR MESSAGE</h2>
            <div className="glass-panel p-8 rounded-2xl relative">
               <div className="absolute -top-6 -left-6 text-6xl text-cyan-500 opacity-30">"</div>
               <p className="text-gray-300 text-lg leading-relaxed italic">
                 "Welcome to Vartika Computer Education. In today's digital era, computer literacy is not just a skill, it's a necessity. We are committed to providing world-class technical education to the students of Bihar, empowering them to compete globally. Our mission is to create digital leaders of tomorrow."
               </p>
               <div className="mt-6 flex items-center gap-4">
                 <img src="https://picsum.photos/100/100" alt="Director" className="w-16 h-16 rounded-full border-2 border-cyan-500" />
                 <div>
                   <h4 className="font-bold text-white">Mr. Bhanu</h4>
                   <p className="text-cyan-400 text-sm">Director, VCE</p>
                 </div>
               </div>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-4xl font-orbitron font-bold text-white mb-4 border-l-4 border-purple-500 pl-4">WHY CHOOSE US?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Expert Faculty', desc: 'Certified industry professionals.' },
                { title: 'Modern Lab', desc: 'High-end i5/i7 systems.' },
                { title: 'Job Assistance', desc: '100% placement support.' },
                { title: 'Certified Courses', desc: 'ISO 9001:2015 Certified.' }
              ].map((item, idx) => (
                <div key={idx} className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors border border-slate-700 hover:border-cyan-500/50">
                  <CheckCircle className="text-green-500 mb-2" />
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FACTS */}
      <section className="py-12 bg-gradient-to-r from-indigo-900 to-blue-900 text-white">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {FACTS.map((fact, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.1 }}
              className="glass-panel p-6 rounded-2xl"
            >
              <h3 className="text-4xl md:text-5xl font-orbitron font-bold text-cyan-400 mb-2">{fact.value}</h3>
              <p className="text-gray-300 font-rajdhani text-lg uppercase tracking-wider">{fact.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* COURSES PREVIEW */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-orbitron font-bold text-white inline-block border-b-2 border-cyan-500 pb-2">TOP COURSES</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {COURSES_LIST.slice(0, 3).map((course) => (
              <motion.div 
                key={course.id}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl glass-panel border border-white/5"
              >
                <div className={`h-2 w-full bg-gradient-to-r ${course.color}`}></div>
                <div className="p-8">
                  <div className="text-4xl mb-4">{course.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-2">{course.title}</h3>
                  <p className="text-cyan-400 font-mono mb-4">{course.duration}</p>
                  <p className="text-gray-400 mb-6">{course.description}</p>
                  <button className="w-full py-2 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT COMMENTS */}
      <section className="py-20 bg-slate-900">
         <div className="container mx-auto px-4">
          <h2 className="text-3xl font-orbitron text-center mb-12">STUDENT <span className="text-purple-500">VOICES</span></h2>
          <div className="flex flex-wrap justify-center gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="w-full md:w-96 bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
                 <div className="flex gap-1 mb-3 text-yellow-500"><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/></div>
                 <p className="text-gray-300 italic mb-4">"{t.text}"</p>
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center font-bold text-white">
                      {t.name[0]}
                    </div>
                    <div>
                      <h5 className="font-bold text-white">{t.name}</h5>
                      <span className="text-xs text-cyan-400">{t.course} Student</span>
                    </div>
                 </div>
              </div>
            ))}
          </div>
         </div>
      </section>

      {/* CONTACT, FORM & MAP */}
      <section className="py-20 bg-black relative">
        <div className="container mx-auto px-4">
          
          {/* Top Row: Contact Info & Contact Form */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Contact Details */}
            <div>
              <h2 className="text-3xl font-orbitron mb-8 text-white">GET IN <span className="text-cyan-500">TOUCH</span></h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-900/50 rounded-lg text-blue-400"><MapPin /></div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Visit Us</h4>
                    <p className="text-gray-400">{CONTACT_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-900/50 rounded-lg text-green-400"><Phone /></div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Call / WhatsApp</h4>
                    <p className="text-gray-400">{CONTACT_INFO.mobile}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-900/50 rounded-lg text-red-400"><Mail /></div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Email Us</h4>
                    <p className="text-gray-400">{CONTACT_INFO.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-800/50 rounded-lg text-blue-400"><Facebook /></div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Social Media</h4>
                    <a href={CONTACT_INFO.facebook} target="_blank" rel="noreferrer" className="text-cyan-500 hover:underline">Connect on Facebook</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-panel p-8 rounded-2xl border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                   <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-bold text-gray-500 mb-1">YOUR NAME</label>
                      <input name="name" type="text" required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" placeholder="John Doe" />
                   </div>
                   <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-bold text-gray-500 mb-1">MOBILE NO</label>
                      <input name="mobile" type="tel" required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" placeholder="9876543210" />
                   </div>
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-500 mb-1">EMAIL ADDRESS</label>
                   <input name="email" type="email" required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" placeholder="john@example.com" />
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-500 mb-1">MESSAGE</label>
                   <textarea name="message" rows={4} required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" placeholder="How can we help you?"></textarea>
                </div>
                
                <input type="hidden" name="_subject" value="New Contact Inquiry - Vartika Computer Education" />
                
                <button 
                  type="submit" 
                  disabled={formStatus === 'SENDING'}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold py-3 rounded-lg hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all flex items-center justify-center gap-2"
                >
                  {formStatus === 'SENDING' ? 'SENDING...' : <><Send size={18} /> SEND MESSAGE</>}
                </button>
                
                {formStatus === 'SUCCESS' && (
                  <div className="p-3 bg-green-900/50 border border-green-500/50 rounded text-green-200 text-sm text-center">
                    Message sent successfully! We will contact you soon.
                  </div>
                )}
                {formStatus === 'ERROR' && (
                  <div className="p-3 bg-red-900/50 border border-red-500/50 rounded text-red-200 text-sm text-center">
                    Something went wrong. Please try again.
                  </div>
                )}
              </form>
            </div>
          </div>
          
          {/* Map Section */}
          <div className="w-full">
             <h3 className="text-xl font-orbitron text-white mb-4 flex items-center gap-2"><MapPin className="text-red-500"/> LOCATE US ON MAP</h3>
             <div className="h-80 w-full rounded-2xl overflow-hidden glass-panel border border-white/10 relative group">
                {/* Simulated Map Interaction */}
                <div className="absolute inset-0 bg-slate-800 flex items-center justify-center text-gray-500 group-hover:bg-slate-700 transition-colors cursor-pointer">
                  <div className="text-center">
                    <MapPin size={48} className="mx-auto mb-2 text-red-500 animate-bounce"/>
                    <p className="font-bold text-white">Google Maps Interactive View</p>
                    <p className="text-sm">{CONTACT_INFO.address}</p>
                    <button className="mt-4 px-4 py-2 bg-blue-600 text-white text-xs rounded-full">Get Directions</button>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </section>
    </motion.div>
  );
};