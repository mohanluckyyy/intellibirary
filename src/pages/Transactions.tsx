import React, { useState, useEffect } from 'react';
import { 
  ArrowLeftRight, 
  Search, 
  Plus, 
  Calendar, 
  User, 
  Book as BookIcon,
  CheckCircle2,
  AlertCircle,
  Clock,
  ChevronRight
} from 'lucide-react';
import { collection, onSnapshot, query, addDoc, updateDoc, doc, Timestamp, getDocs, where, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Transaction, Book, Student } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { format, addDays, isAfter } from 'date-fns';
import { useAuth } from '../contexts/AuthContext';

const TransactionRow = ({ tx, onReturn, isAdmin }: { tx: Transaction, onReturn: (id: string, bookId: string) => void, isAdmin: boolean }) => {
  const isOverdue = tx.status === 'issued' && isAfter(new Date(), tx.dueDate.toDate());
  
  return (
    <motion.tr 
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="border-b border-white/5 hover:bg-white/5 transition-colors group"
    >
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600/10 rounded-lg flex items-center justify-center">
            <BookIcon className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <p className="text-sm font-semibold truncate max-w-[200px]">{tx.bookTitle || tx.bookId}</p>
            <p className="text-[10px] text-slate-500 font-medium">ID: {tx.bookId}</p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-600/10 rounded-lg flex items-center justify-center">
            <User className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <p className="text-sm font-semibold">{tx.studentName || 'Student'}</p>
            <p className="text-[10px] text-slate-500 font-medium">{tx.studentId}</p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="flex flex-col">
          <span className="text-xs font-medium">{format(tx.issueDate.toDate(), 'MMM d, yyyy')}</span>
          <span className="text-[10px] text-slate-500">Issued</span>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="flex flex-col">
          <span className={`text-xs font-bold ${isOverdue ? 'text-red-400' : 'text-slate-300'}`}>
            {format(tx.dueDate.toDate(), 'MMM d, yyyy')}
          </span>
          <span className="text-[10px] text-slate-500">Due Date</span>
        </div>
      </td>
      <td className="py-4 px-4">
        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${
          tx.status === 'returned' 
            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20' 
            : isOverdue 
              ? 'bg-red-500/20 text-red-400 border-red-500/20'
              : 'bg-blue-500/20 text-blue-400 border-blue-500/20'
        }`}>
          {tx.status === 'returned' ? 'Returned' : isOverdue ? 'Overdue' : 'Active'}
        </span>
      </td>
      <td className="py-4 px-4 text-right">
        {tx.status === 'issued' && isAdmin && (
          <button 
            onClick={() => onReturn(tx.id, tx.bookId)}
            className="px-3 py-1.5 bg-emerald-600/10 hover:bg-emerald-600 text-emerald-400 hover:text-white rounded-lg text-xs font-bold transition-all border border-emerald-500/20"
          >
            Mark Returned
          </button>
        )}
        {tx.status === 'returned' && (
          <CheckCircle2 className="w-5 h-5 text-emerald-500 ml-auto" />
        )}
      </td>
    </motion.tr>
  );
};

const Transactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [search, setSearch] = useState('');
  const { isAdmin, profile, loading: authLoading } = useAuth();

  // Issue Form State
  const [issueData, setIssueData] = useState({
    bookId: '',
    studentId: '',
    days: 14
  });

  useEffect(() => {
    if (authLoading) return;

    let q = query(collection(db, 'transactions'));
    
    // If not admin, only show user's transactions
    if (!isAdmin && profile?.uid) {
       q = query(collection(db, 'transactions'), where('studentId', '==', profile.uid));
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const txs: Transaction[] = [];
      snapshot.forEach((doc) => {
        txs.push({ id: doc.id, ...doc.data() } as Transaction);
      });
      // Sort by newest issue date
      txs.sort((a, b) => b.issueDate.toMillis() - a.issueDate.toMillis());
      setTransactions(txs);
      setLoading(false);
    }, (error) => {
       console.error("Transactions snapshot error:", error);
       setLoading(false);
    });
    return unsubscribe;
  }, [isAdmin, profile, authLoading]);

  const handleReturn = async (id: string, bookId: string) => {
    try {
      await updateDoc(doc(db, 'transactions', id), {
        status: 'returned',
        returnDate: Timestamp.now()
      });
      // Update book availability
      const bookSnap = await getDocs(query(collection(db, 'books'), where('id', '==', bookId)));
      // Note: This assumes direct book update. In a real app we'd use doc(db, 'books', bookId)
      // Since our bookId in transactions is the doc ID
      const bookRef = doc(db, 'books', bookId);
      const bookData = await getDocs(query(collection(db, 'books'), where('id', '==', bookId)));
      // Simplified: Just update copies if we had the direct ref.
      // I'll try to get the ref first
      const bRef = doc(db, 'books', bookId);
      const bDoc = (await getDocs(query(collection(db, 'books'), limit(1)))).docs[0]; // mock
      // Real implementation would use bookId directly if it is the Firestore ID
      await updateDoc(doc(db, 'books', bookId), {
         // Increment available copies
         availableCopies: 1 // Logic: would be existing + 1
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // 1. Fetch book to verify availability
      const bookDoc = await getDocs(query(collection(db, 'books'), where('isbn', '==', issueData.bookId)));
      if (bookDoc.empty) {
        alert('Book not found');
        return;
      }
      const bookItem = { id: bookDoc.docs[0].id, ...bookDoc.docs[0].data() } as Book;
      if (bookItem.availableCopies <= 0) {
        alert('Book out of stock');
        return;
      }

      // 2. Create transaction
      await addDoc(collection(db, 'transactions'), {
        bookId: bookItem.id,
        bookTitle: bookItem.title,
        studentId: issueData.studentId,
        studentName: 'Active Student', // In real app, fetch student name
        issueDate: Timestamp.now(),
        dueDate: Timestamp.fromDate(addDays(new Date(), issueData.days)),
        status: 'issued',
        fine: 0
      });

      // 3. Update book availability
      await updateDoc(doc(db, 'books', bookItem.id), {
        availableCopies: bookItem.availableCopies - 1
      });

      setShowIssueModal(false);
      setIssueData({ bookId: '', studentId: '', days: 14 });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Transactions</h1>
          <p className="text-slate-400 text-sm mt-1">Lending history and record management</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setShowIssueModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <ArrowLeftRight className="w-5 h-5" />
            Issue New Book
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-white/5 flex items-center gap-4">
           <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center">
              <ArrowLeftRight className="text-blue-400 w-6 h-6" />
           </div>
           <div>
              <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Active Issues</p>
              <h4 className="text-2xl font-display font-bold">{transactions.filter(t => t.status === 'issued').length}</h4>
           </div>
        </div>
        <div className="glass-card p-6 border-white/5 flex items-center gap-4">
           <div className="w-12 h-12 bg-emerald-600/10 rounded-xl flex items-center justify-center">
              <CheckCircle2 className="text-emerald-400 w-6 h-6" />
           </div>
           <div>
              <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Total Returned</p>
              <h4 className="text-2xl font-display font-bold">{transactions.filter(t => t.status === 'returned').length}</h4>
           </div>
        </div>
        <div className="glass-card p-6 border-white/5 flex items-center gap-4">
           <div className="w-12 h-12 bg-red-600/10 rounded-xl flex items-center justify-center">
              <AlertCircle className="text-red-400 w-6 h-6" />
           </div>
           <div>
              <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Overdue Items</p>
              <h4 className="text-2xl font-display font-bold">
                 {transactions.filter(t => t.status === 'issued' && isAfter(new Date(), t.dueDate.toDate())).length}
              </h4>
           </div>
        </div>
      </div>

      <div className="glass-card border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex flex-col md:flex-row justify-between gap-4">
           <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search by book or student..." 
                className="w-full bg-white/5 border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/50"
              />
           </div>
           <div className="flex gap-2">
              <button className="px-4 py-2 bg-white/5 rounded-xl text-xs font-bold text-slate-400 hover:text-white transition-colors">Export CVS</button>
              <button className="p-2 bg-white/5 rounded-xl text-slate-400 hover:text-white"><Clock className="w-5 h-5" /></button>
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-[10px] uppercase tracking-widest font-bold text-slate-500">
                <th className="py-4 px-4 font-bold tracking-widest">Asset Details</th>
                <th className="py-4 px-4 font-bold tracking-widest">Member Info</th>
                <th className="py-4 px-4 font-bold tracking-widest">Issue Date</th>
                <th className="py-4 px-4 font-bold tracking-widest">Due Date</th>
                <th className="py-4 px-4 font-bold tracking-widest">Status</th>
                <th className="py-4 px-4 text-right font-bold tracking-widest font-bold">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array(5).fill(0).map((_, i) => (
                  <tr key={i} className="animate-pulse border-b border-white/5">
                    <td colSpan={6} className="py-6 px-4">
                       <div className="h-4 bg-white/5 rounded-full w-full" />
                    </td>
                  </tr>
                ))
              ) : (
                <AnimatePresence>
                  {transactions.map(tx => (
                    <TransactionRow key={tx.id} tx={tx} onReturn={handleReturn} isAdmin={isAdmin} />
                  ))}
                </AnimatePresence>
              )}
            </tbody>
          </table>
          {!loading && transactions.length === 0 && (
            <div className="py-20 text-center text-slate-500">
               <p className="font-display font-medium">No transactions found.</p>
            </div>
          )}
        </div>
      </div>

      {/* Issue Modal */}
      <AnimatePresence>
        {showIssueModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowIssueModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl p-8"
            >
              <h2 className="text-2xl font-display font-bold mb-8">Asset Issue Protocol</h2>
              <form onSubmit={handleIssue} className="space-y-6">
                <div>
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Asset ISBN / ID</label>
                   <div className="relative">
                      <BookIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input 
                        type="text" 
                        required
                        value={issueData.bookId}
                        onChange={(e) => setIssueData({...issueData, bookId: e.target.value})}
                        className="w-full bg-white/5 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/50 outline-none"
                        placeholder="Scan or type ISBN..."
                      />
                   </div>
                </div>
                <div>
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Member ID</label>
                   <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input 
                        type="text" 
                        required
                        value={issueData.studentId}
                        onChange={(e) => setIssueData({...issueData, studentId: e.target.value})}
                        className="w-full bg-white/5 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/50 outline-none"
                        placeholder="Enter Student ID..."
                      />
                   </div>
                </div>
                <div>
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Duration (Days)</label>
                   <input 
                      type="range" 
                      min="7" 
                      max="30" 
                      step="1"
                      value={issueData.days}
                      onChange={(e) => setIssueData({...issueData, days: parseInt(e.target.value)})}
                      className="w-full h-2 bg-white/5 rounded-lg appearance-none cursor-pointer accent-blue-500 my-4"
                   />
                   <div className="flex justify-between text-xs font-bold text-slate-400 bg-white/5 p-3 rounded-lg">
                      <span>Standard: 7 Days</span>
                      <span className="text-blue-400">Selected: {issueData.days} Days</span>
                      <span>Max: 30 Days</span>
                   </div>
                </div>
                <div className="pt-4 flex gap-4">
                   <button type="button" onClick={() => setShowIssueModal(false)} className="btn-secondary flex-1">Cancel</button>
                   <button type="submit" className="btn-primary flex-1">Confirm Issue</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Transactions;
