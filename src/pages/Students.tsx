import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Mail, 
  Shield, 
  GraduationCap, 
  MoreVertical,
  Trash2,
  Edit2,
  CreditCard
} from 'lucide-react';
import { collection, onSnapshot, query, addDoc, deleteDoc, doc, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Student } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';

const StudentRow = ({ student }: { student: Student }) => (
  <motion.tr 
    layout
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="border-b border-white/5 hover:bg-white/5 transition-colors group"
  >
    <td className="py-5 px-6">
       <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center font-display font-bold text-lg text-white shadow-lg">
             {student.name.charAt(0)}
          </div>
          <div>
             <p className="text-sm font-bold tracking-tight">{student.name}</p>
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">UID: {student.studentId}</p>
          </div>
       </div>
    </td>
    <td className="py-5 px-6">
       <div className="flex items-center gap-2 text-slate-400 text-xs">
          <Mail className="w-3.5 h-3.5" />
          {student.email}
       </div>
    </td>
    <td className="py-5 px-6">
       <span className={`px-2 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${
         student.membershipType === 'premium' 
           ? 'bg-purple-500/20 text-purple-400 border-purple-500/20' 
           : 'bg-blue-500/20 text-blue-400 border-blue-500/20'
       }`}>
          {student.membershipType}
       </span>
    </td>
    <td className="py-5 px-6">
       <div className="flex flex-col">
          <span className="text-xs font-bold text-emerald-400">$ {student.fineAmount.toFixed(2)}</span>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Balance</span>
       </div>
    </td>
    <td className="py-5 px-6">
       <div className="flex flex-col">
          <span className="text-xs text-slate-300">{format(student.joinedAt?.toDate() || new Date(), 'MMM d, yyyy')}</span>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Joined</span>
       </div>
    </td>
    <td className="py-5 px-6 text-right">
       <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-2 hover:bg-blue-600/20 rounded-lg text-slate-400 hover:text-blue-400 transition-all"><Edit2 className="w-4 h-4" /></button>
          <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-red-400 transition-all"><Trash2 className="w-4 h-4" /></button>
          <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-400"><MoreVertical className="w-4 h-4" /></button>
       </div>
    </td>
  </motion.tr>
);

const Students = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newStudent, setNewStudent] = useState<{
    name: string;
    email: string;
    studentId: string;
    membershipType: 'standard' | 'premium' | 'staff';
  }>({
    name: '',
    email: '',
    studentId: '',
    membershipType: 'standard',
  });

  useEffect(() => {
    const q = query(collection(db, 'students'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: Student[] = [];
      snapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() } as Student);
      });
      setStudents(data);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'students'), {
        ...newStudent,
        fineAmount: 0,
        joinedAt: Timestamp.now(),
        userId: 'temp-' + Date.now() // Real app would link to Auth
      });
      setShowAddModal(false);
      setNewStudent({ name: '', email: '', studentId: '', membershipType: 'standard' });
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.studentId.includes(search) || 
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Member Directory</h1>
          <p className="text-slate-400 text-sm mt-1">Manage library memberships and student records</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Register Student
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="glass-card p-6 border-white/5 flex items-center gap-5">
            <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center">
               <Users className="text-blue-400 w-7 h-7" />
            </div>
            <div>
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Members</p>
               <h4 className="text-2xl font-display font-bold">{students.length}</h4>
            </div>
         </div>
         <div className="glass-card p-6 border-white/5 flex items-center gap-5">
            <div className="w-14 h-14 bg-purple-600/10 rounded-2xl flex items-center justify-center">
               <Shield className="text-purple-400 w-7 h-7" />
            </div>
            <div>
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Premium Tiers</p>
               <h4 className="text-2xl font-display font-bold">{students.filter(s => s.membershipType === 'premium').length}</h4>
            </div>
         </div>
         <div className="glass-card p-6 border-white/5 flex items-center gap-5">
            <div className="w-14 h-14 bg-amber-600/10 rounded-2xl flex items-center justify-center">
               <CreditCard className="text-amber-400 w-7 h-7" />
            </div>
            <div>
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Fines</p>
               <h4 className="text-2xl font-display font-bold">$ {students.reduce((acc, s) => acc + s.fineAmount, 0).toFixed(2)}</h4>
            </div>
         </div>
      </div>

      <div className="glass-card border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5">
           <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search students by name, ID or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium text-sm"
              />
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 border-b border-white/5">
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">Student Name</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">Email Address</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">Membership</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">Fine Status</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">Registration</th>
                <th className="py-4 px-6 text-right text-[10px] font-bold uppercase tracking-widest text-slate-500">Manage</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array(5).fill(0).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan={6} className="py-6 px-6"><div className="h-4 bg-white/5 rounded-full w-full" /></td>
                  </tr>
                ))
              ) : (
                <AnimatePresence>
                  {filtered.map(student => (
                    <StudentRow key={student.id} student={student} />
                  ))}
                </AnimatePresence>
              )}
            </tbody>
          </table>
          {!loading && filtered.length === 0 && (
            <div className="py-20 text-center text-slate-500">
               <GraduationCap className="w-16 h-16 mx-auto mb-4 text-slate-800" />
               <p className="font-display font-medium text-lg">No student records found</p>
               <p className="text-sm mt-1">Try a different search query or add a new student.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl p-10 overflow-hidden"
            >
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] -z-10" />
               <h2 className="text-3xl font-display font-bold mb-8">New Member Registration</h2>
               <form onSubmit={handleAddStudent} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                     <div className="col-span-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2 block ml-1">Full Identity Name</label>
                        <input 
                           type="text" 
                           required
                           value={newStudent.name}
                           onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                           className="w-full bg-white/5 border border-white/5 rounded-xl py-4 px-6 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                           placeholder="Johnathan Doe"
                        />
                     </div>
                     <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2 block ml-1">Institutional Email</label>
                        <input 
                           type="email" 
                           required
                           value={newStudent.email}
                           onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                           className="w-full bg-white/5 border border-white/5 rounded-xl py-4 px-6 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                           placeholder="j.doe@university.edu"
                        />
                     </div>
                     <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2 block ml-1">Student Identification</label>
                        <input 
                           type="text" 
                           required
                           value={newStudent.studentId}
                           onChange={(e) => setNewStudent({...newStudent, studentId: e.target.value})}
                           className="w-full bg-white/5 border border-white/5 rounded-xl py-4 px-6 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                           placeholder="STU-2026-X49"
                        />
                     </div>
                     <div className="col-span-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2 block ml-1">Membership Class</label>
                        <div className="flex gap-4 p-1 bg-white/5 rounded-2xl border border-white/5">
                           {(['standard', 'premium', 'staff'] as const).map(type => (
                              <button
                                 key={type}
                                 type="button"
                                 onClick={() => setNewStudent({...newStudent, membershipType: type})}
                                 className={`flex-1 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                                    newStudent.membershipType === type 
                                       ? 'bg-blue-600 text-white shadow-lg' 
                                       : 'text-slate-500 hover:text-white'
                                 }`}
                              >
                                 {type}
                              </button>
                           ))}
                        </div>
                     </div>
                  </div>
                  <div className="pt-6 flex gap-4">
                     <button type="button" onClick={() => setShowAddModal(false)} className="btn-secondary flex-1 py-4 uppercase text-xs tracking-[0.2em]">Abort Process</button>
                     <button type="submit" className="btn-primary flex-1 py-4 uppercase text-xs tracking-[0.2em]">Authorize Access</button>
                  </div>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Students;
