import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, LogOut, Save, Trash, FileText, Printer, IdCard, Upload, Search, Award, Send } from 'lucide-react';
import { ViewState, Student } from '../types';
import { ADMIN_CREDS, COURSES_LIST } from '../constants';

interface AdminPanelProps {
  onLogout: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'ADMISSION' | 'RECORDS' | 'CERTIFICATE'>('ADMISSION');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Mock State for Form
  const [formData, setFormData] = useState<Partial<Student>>({
    regNo: 'VCE-' + Math.floor(Math.random() * 10000),
    name: '',
    fatherName: '',
    dob: '',
    course: '',
    qualification: '',
    mobile: '',
    email: '',
    address: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!formData.name || !formData.mobile) {
      alert("Please fill in at least Name and Mobile Number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/mbdddqar", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          _subject: `New Student Admission: ${formData.name} (${formData.regNo})`,
          formType: 'ADMISSION_FORM'
        }),
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        alert(`Student Admission Saved Successfully!\nRegistration No: ${formData.regNo}`);
        // Reset form or generate new reg no
        setFormData({
          regNo: 'VCE-' + Math.floor(Math.random() * 10000),
          name: '',
          fatherName: '',
          dob: '',
          course: '',
          qualification: '',
          mobile: '',
          email: '',
          address: ''
        });
      } else {
        alert("Error saving data to the server. Please check your connection.");
      }
    } catch (error) {
      alert("Network error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 md:px-8 bg-slate-950 flex flex-col md:flex-row gap-6">
      
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-full md:w-64 glass-panel rounded-xl p-4 flex flex-col gap-2 h-fit"
      >
        <div className="p-4 mb-4 text-center border-b border-white/10">
          <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-rose-600 rounded-full mx-auto flex items-center justify-center text-2xl font-bold text-white mb-2">
            A
          </div>
          <h3 className="font-bold text-white">ADMIN PANEL</h3>
          <p className="text-xs text-red-400">Authorized Access Only</p>
        </div>

        <button 
          onClick={() => setActiveTab('ADMISSION')}
          className={`p-3 rounded-lg text-left flex items-center gap-3 transition-colors ${activeTab === 'ADMISSION' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-white/5'}`}
        >
          <User size={18} /> New Admission
        </button>
        <button 
          onClick={() => setActiveTab('RECORDS')}
          className={`p-3 rounded-lg text-left flex items-center gap-3 transition-colors ${activeTab === 'RECORDS' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-white/5'}`}
        >
          <Search size={18} /> Manage Records
        </button>
        <button 
          onClick={() => setActiveTab('CERTIFICATE')}
          className={`p-3 rounded-lg text-left flex items-center gap-3 transition-colors ${activeTab === 'CERTIFICATE' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-white/5'}`}
        >
          <FileText size={18} /> Certificate Entry
        </button>

        <div className="mt-auto pt-4 border-t border-white/10">
          <button onClick={onLogout} className="w-full p-3 rounded-lg text-left flex items-center gap-3 text-red-400 hover:bg-red-500/10 transition-colors">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 glass-panel rounded-xl p-6 md:p-8"
      >
        {activeTab === 'ADMISSION' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold font-orbitron text-cyan-400">STUDENT ADMISSION FORM</h2>
              <span className="text-sm text-gray-500">Date: {new Date().toLocaleDateString()}</span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Personal Info */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1">REGISTRATION NO</label>
                  <input type="text" name="regNo" value={formData.regNo} readOnly className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-gray-500 cursor-not-allowed" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1">FULL NAME</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-cyan-500 outline-none" placeholder="Enter student name" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1">FATHER'S NAME</label>
                  <input type="text" name="fatherName" value={formData.fatherName} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-cyan-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1">DATE OF BIRTH</label>
                  <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-cyan-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1">QUALIFICATION</label>
                  <select name="qualification" value={formData.qualification} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-cyan-500 outline-none">
                    <option value="">Select Qualification</option>
                    <option value="Matric">Matric</option>
                    <option value="I.Sc">I.Sc</option>
                    <option value="I.Com">I.Com</option>
                    <option value="I.A">I.A</option>
                    <option value="B.A">B.A</option>
                    <option value="B.Com">B.Com</option>
                    <option value="B.Sc">B.Sc</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Course & Contact */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1">COURSE APPLIED</label>
                  <select name="course" value={formData.course} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-cyan-500 outline-none">
                    <option value="">Select Course</option>
                    {COURSES_LIST.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1">MOBILE NUMBER</label>
                  <input type="tel" name="mobile" value={formData.mobile} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-cyan-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1">EMAIL ID</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-cyan-500 outline-none" />
                </div>
                 <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1">ADDRESS</label>
                  <textarea name="address" value={formData.address} onChange={handleInputChange} rows={3} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-cyan-500 outline-none" />
                </div>
              </div>
            </div>

            {/* Uploads */}
            <div className="grid grid-cols-2 gap-6 mt-6 pt-6 border-t border-white/10">
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-cyan-500 transition-colors cursor-pointer">
                <Upload className="mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-300">Upload Photo</p>
                <p className="text-xs text-gray-500">JPG, PNG (Max 2MB)</p>
              </div>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-cyan-500 transition-colors cursor-pointer">
                <Upload className="mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-300">Upload Signature</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 mt-8">
              <button 
                onClick={handleSave} 
                disabled={isSubmitting}
                className={`flex items-center gap-2 px-6 py-3 rounded font-bold shadow-lg transition-all ${isSubmitting ? 'bg-gray-600 cursor-not-allowed' : 'bg-green-600 hover:bg-green-500 text-white'}`}
              >
                {isSubmitting ? 'SAVING...' : <><Save size={18} /> SAVE RECORD</>}
              </button>
              <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded font-bold shadow-lg transition-all">
                <IdCard size={18} /> GENERATE ID CARD
              </button>
              <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded font-bold shadow-lg transition-all">
                <Printer size={18} /> PRINT FORM
              </button>
            </div>
          </div>
        )}

        {activeTab === 'RECORDS' && (
           <div className="text-center py-20">
             <Search size={48} className="mx-auto mb-4 text-gray-600" />
             <h3 className="text-xl text-gray-400">Student Record Management</h3>
             <p className="text-gray-600 mt-2">Search, Edit and Delete functionalities enabled.</p>
             <div className="mt-8 overflow-x-auto">
               <table className="w-full text-left text-sm text-gray-400">
                 <thead className="bg-slate-900 text-xs uppercase font-bold text-gray-200">
                   <tr>
                     <th className="p-3">Reg No</th>
                     <th className="p-3">Name</th>
                     <th className="p-3">Course</th>
                     <th className="p-3">Action</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-800">
                   <tr>
                     <td className="p-3">VCE-1024</td>
                     <td className="p-3">Amit Kumar</td>
                     <td className="p-3">ADCA</td>
                     <td className="p-3 flex gap-2">
                       <button className="p-1 hover:text-blue-500"><FileText size={16}/></button>
                       <button className="p-1 hover:text-red-500"><Trash size={16}/></button>
                     </td>
                   </tr>
                   {/* More rows would be mapped here */}
                 </tbody>
               </table>
             </div>
           </div>
        )}

        {activeTab === 'CERTIFICATE' && (
          <div className="space-y-6">
             <h2 className="text-2xl font-bold font-orbitron text-purple-400">ISSUE E-CERTIFICATE</h2>
             <div className="bg-slate-900 p-6 rounded-lg">
                <label className="block text-sm font-bold text-gray-400 mb-2">Select Student Registration No</label>
                <div className="flex gap-4">
                  <input type="text" className="flex-1 bg-slate-800 border border-slate-700 rounded p-2" placeholder="Search Reg No..." />
                  <button className="bg-blue-600 px-4 rounded text-white font-bold">FETCH</button>
                </div>
             </div>
             <div className="border border-yellow-600/30 bg-yellow-900/10 p-6 rounded text-center">
                <Award size={40} className="mx-auto text-yellow-500 mb-3" />
                <h3 className="text-yellow-500 font-bold mb-2">Provisional Certificate Preview</h3>
                <p className="text-xs text-gray-400">Certificate will be generated based on saved student data.</p>
                <button className="mt-4 bg-yellow-600 hover:bg-yellow-500 text-white px-6 py-2 rounded font-bold shadow-lg shadow-yellow-500/20">
                  GENERATE & DOWNLOAD
                </button>
             </div>
          </div>
        )}
      </motion.main>
    </div>
  );
};