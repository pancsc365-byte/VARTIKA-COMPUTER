import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './views/HomePage';
import { AdminPanel } from './views/AdminPanel';
import { ViewState } from './types';
import { COURSES_LIST, ADMIN_CREDS } from './constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, User, Check, AlertCircle } from 'lucide-react';

const Footer = () => (
  <footer className="bg-black py-8 border-t border-gray-900 text-center text-gray-500 text-sm">
    <p>&copy; {new Date().getFullYear()} VARTIKA COMPUTER EDUCATION. All rights reserved.</p>
    <p className="mt-2 text-xs">Designed with ❤️ for Future Leaders</p>
  </footer>
);

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [loginError, setLoginError] = useState(false);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUser === ADMIN_CREDS.user && adminPass === ADMIN_CREDS.pass) {
      setCurrentView('ADMIN_DASHBOARD');
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'HOME':
        return <HomePage />;
      case 'ADMIN_DASHBOARD':
        return <AdminPanel onLogout={() => {
          setAdminUser('');
          setAdminPass('');
          setCurrentView('HOME');
        }} />;
      case 'ADMIN_LOGIN':
        return (
          <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-md glass-panel p-8 rounded-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 to-rose-600"></div>
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500 border border-red-500/50">
                  <Lock size={32} />
                </div>
                <h2 className="text-2xl font-bold text-white font-orbitron">ADMIN ACCESS</h2>
                <p className="text-gray-400 text-sm mt-2">Restricted Area. Authorized Personnel Only.</p>
              </div>

              {loginError && (
                 <div className="mb-4 p-3 bg-red-900/50 border border-red-500/50 rounded flex items-center gap-2 text-red-200 text-sm">
                   <AlertCircle size={16} /> Invalid Credentials
                 </div>
              )}

              {/* MOCKUP CREDENTIALS HINT */}
              <div className="absolute top-4 right-4 group">
                 <div className="w-6 h-6 rounded-full bg-gray-800 text-gray-500 flex items-center justify-center text-xs cursor-help">?</div>
                 <div className="absolute right-0 top-8 w-48 bg-black border border-gray-700 p-2 rounded text-xs text-gray-400 hidden group-hover:block z-50">
                   <p>User: {ADMIN_CREDS.user}</p>
                   <p>Pass: {ADMIN_CREDS.pass}</p>
                 </div>
              </div>

              <form onSubmit={handleAdminLogin} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">USERNAME</label>
                  <input 
                    type="text" 
                    value={adminUser}
                    onChange={(e) => setAdminUser(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:border-red-500 outline-none transition-colors"
                    placeholder="Enter username"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">PASSWORD</label>
                  <input 
                    type="password" 
                    value={adminPass}
                    onChange={(e) => setAdminPass(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:border-red-500 outline-none transition-colors"
                    placeholder="Enter password"
                  />
                </div>
                <button type="submit" className="w-full bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold py-3 rounded-lg hover:shadow-[0_0_20px_rgba(225,29,72,0.5)] transition-shadow">
                  SECURE LOGIN
                </button>
              </form>
              <button onClick={() => setCurrentView('HOME')} className="w-full mt-4 text-gray-500 text-sm hover:text-white">Cancel</button>
            </motion.div>
          </div>
        );
      
      case 'COURSES':
        return (
          <div className="min-h-screen pt-24 px-4 bg-slate-950">
             <div className="container mx-auto">
               <h2 className="text-4xl font-orbitron font-bold text-white mb-10 text-center">OUR <span className="text-cyan-500">COURSES</span></h2>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {COURSES_LIST.map(course => (
                    <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-8 rounded-2xl hover:bg-white/5 transition-colors border border-white/10">
                       <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-3xl mb-6 shadow-lg`}>
                         {course.icon}
                       </div>
                       <h3 className="text-2xl font-bold text-white mb-2">{course.title}</h3>
                       <div className="flex justify-between items-center mb-4">
                         <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded text-cyan-400">{course.duration}</span>
                         <span className="text-xs text-gray-500">Certified</span>
                       </div>
                       <p className="text-gray-400 mb-6 text-sm leading-relaxed">{course.description}</p>
                       <button className="w-full py-3 rounded-lg border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500 hover:text-white transition-all font-bold text-sm">VIEW SYLLABUS</button>
                    </motion.div>
                  ))}
               </div>
             </div>
             <Footer />
          </div>
        );

      case 'OFFERS':
        return (
          <div className="min-h-screen pt-24 px-4 bg-slate-900 flex flex-col items-center">
             <div className="max-w-4xl w-full text-center">
                <motion.div 
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  className="inline-block px-6 py-2 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/50 mb-8 font-bold tracking-widest"
                >
                  LIMITED TIME OFFERS
                </motion.div>
                <h2 className="text-5xl font-orbitron font-bold text-white mb-12">INVEST IN YOUR <br/><span className="text-purple-500">FUTURE</span></h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                   <div className="glass-panel p-8 rounded-3xl border border-purple-500/30 relative overflow-hidden group">
                      <div className="absolute -right-10 -top-10 w-32 h-32 bg-purple-500 blur-[60px] opacity-50 group-hover:opacity-80 transition-opacity"></div>
                      <h3 className="text-2xl font-bold text-white mb-2">ADCA SCHOLARSHIP</h3>
                      <p className="text-gray-400 mb-6">Get flat 20% OFF on one-time payment for ADCA course.</p>
                      <div className="text-4xl font-bold text-purple-400 mb-6">₹ 2000 OFF</div>
                      <button className="px-8 py-3 bg-purple-600 rounded-full text-white font-bold hover:bg-purple-500 transition-colors">Claim Now</button>
                   </div>
                   
                   <div className="glass-panel p-8 rounded-3xl border border-cyan-500/30 relative overflow-hidden group">
                      <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-cyan-500 blur-[60px] opacity-50 group-hover:opacity-80 transition-opacity"></div>
                      <h3 className="text-2xl font-bold text-white mb-2">GROUP ADMISSION</h3>
                      <p className="text-gray-400 mb-6">Join with 3 friends and get free study material kit worth ₹1500.</p>
                      <div className="text-4xl font-bold text-cyan-400 mb-6">FREE KIT</div>
                      <button className="px-8 py-3 bg-cyan-600 rounded-full text-white font-bold hover:bg-cyan-500 transition-colors">Enquire Now</button>
                   </div>
                </div>
             </div>
          </div>
        );

      case 'STUDENT_LOGIN':
        return (
          <div className="min-h-screen pt-24 px-4 bg-slate-950 flex flex-col items-center justify-center">
            <motion.div 
              initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              className="w-full max-w-md glass-panel p-8 rounded-2xl border border-blue-500/30"
            >
               <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                    <User size={32} className="text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">STUDENT PORTAL</h2>
                  <p className="text-gray-400 text-sm">Login to access your dashboard</p>
               </div>
               <form className="space-y-4">
                 <input type="text" placeholder="Registration ID" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-blue-500 outline-none" />
                 <input type="password" placeholder="Password" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-blue-500 outline-none" />
                 <input type="date" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-blue-500 outline-none text-gray-400" />
                 <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded shadow-lg shadow-blue-600/30 transition-all">LOGIN</button>
               </form>
               <p className="text-center mt-6 text-xs text-gray-500">Forgot Password? Contact Admin Office.</p>
            </motion.div>
          </div>
        );

      case 'CERTIFICATE_VERIFY':
        return (
          <div className="min-h-screen pt-24 px-4 bg-black flex flex-col items-center">
             <div className="max-w-3xl w-full">
                <div className="text-center mb-12">
                   <h2 className="text-3xl font-orbitron font-bold text-white mb-4">CERTIFICATE VERIFICATION</h2>
                   <p className="text-gray-400">Validate the authenticity of Vartika Computer Education certificates.</p>
                </div>
                
                <div className="glass-panel p-8 rounded-xl border border-green-500/20 mb-8">
                   <div className="flex flex-col md:flex-row gap-4">
                      <input type="text" placeholder="Enter Certificate Number (e.g. VCE-2024-001)" className="flex-1 bg-slate-900 border border-slate-700 rounded-lg p-4 text-white focus:border-green-500 outline-none text-lg" />
                      <button className="bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg shadow-green-600/20 transition-all">VERIFY</button>
                   </div>
                </div>

                {/* Mock Result */}
                <motion.div 
                   initial={{ opacity: 0, height: 0 }} 
                   whileInView={{ opacity: 1, height: 'auto' }}
                   className="glass-panel p-8 rounded-xl border-l-4 border-green-500"
                >
                   <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-green-500/20 rounded-full text-green-500">
                        <Check size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-white">Certificate Verified Successfully</h3>
                   </div>
                   <div className="grid grid-cols-2 gap-y-4 text-sm">
                      <div className="text-gray-400">Student Name</div>
                      <div className="text-white font-bold">Rahul Kumar</div>
                      
                      <div className="text-gray-400">Course</div>
                      <div className="text-white font-bold">ADCA (12 Months)</div>
                      
                      <div className="text-gray-400">Issue Date</div>
                      <div className="text-white font-bold">15 Aug 2024</div>
                      
                      <div className="text-gray-400">Grade</div>
                      <div className="text-white font-bold text-green-400">A+ (Excellent)</div>
                   </div>
                </motion.div>
             </div>
          </div>
        );

      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500 selection:text-black">
      {/* Hide Navbar on Admin Dashboard to give full screen feel, or keep it for navigation back */}
      {currentView !== 'ADMIN_DASHBOARD' && (
        <Navigation currentView={currentView} onChangeView={setCurrentView} />
      )}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}