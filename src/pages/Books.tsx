import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Book as BookIcon,
  Trash2,
  Edit2,
  ArrowRight
} from 'lucide-react';
import { collection, onSnapshot, query, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Book } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

const BookCard = ({ book, isAdmin, onClick }: { book: Book, isAdmin: boolean, onClick: () => void }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    onClick={onClick}
    className="glass-card group overflow-hidden flex flex-col h-full cursor-pointer hover:border-blue-500/30 transition-all"
  >
    <div className="aspect-[3/4] bg-slate-800 relative overflow-hidden">
      {book.coverUrl ? (
        <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center">
          <BookIcon className="w-12 h-12 text-slate-700" />
          <p className="text-slate-600 font-display font-bold text-lg">{book.title}</p>
        </div>
      )}
      <div className="absolute top-4 right-4">
        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
          book.availableCopies > 0 
           ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20' 
           : 'bg-red-500/20 text-red-400 border-red-500/20'
        }`}>
          {book.availableCopies > 0 ? 'Available' : 'Out of Stock'}
        </span>
      </div>
    </div>
    <div className="p-5 flex-1 flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">{book.category}</span>
        {isAdmin && (
           <div className="flex gap-2">
              <button className="text-slate-500 hover:text-blue-400 transition-colors"><Edit2 className="w-4 h-4" /></button>
              <button className="text-slate-500 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
           </div>
        )}
      </div>
      <h3 className="font-display font-bold text-lg mb-1 leading-tight group-hover:text-blue-400 transition-colors">{book.title}</h3>
      <p className="text-slate-400 text-xs mb-4">by {book.author}</p>
      
      <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center">
        <div className="flex flex-col">
           <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Copies</span>
           <span className="text-sm font-bold">{book.availableCopies} / {book.totalCopies}</span>
        </div>
        <button className="p-2 bg-white/5 rounded-lg text-blue-400 hover:bg-blue-600 hover:text-white transition-all">
           <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </motion.div>
);

const Books = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const { isAdmin, loading: authLoading } = useAuth();
  const [isSeeding, setIsSeeding] = useState(false);

  // Form State
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    isbn: '',
    category: 'Computer Science',
    totalCopies: 1,
    availableCopies: 1,
    description: '',
    coverUrl: ''
  });

  const seedLibrary = async () => {
    setIsSeeding(true);
    const initialBooks = [
      {
        title: 'Clean Code',
        author: 'Robert C. Martin',
        isbn: '978-0132350884',
        category: 'Computer Science',
        totalCopies: 5,
        availableCopies: 5,
        description: 'A handbook of agile software craftsmanship.',
        coverUrl: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=800&auto=format&fit=crop'
      },
      {
        title: 'The Pragmatic Programmer',
        author: 'Andrew Hunt & David Thomas',
        isbn: '978-0201616224',
        category: 'Computer Science',
        totalCopies: 3,
        availableCopies: 3,
        description: 'Your journey to mastery.',
        coverUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop'
      },
      {
        title: 'Deep Learning',
        author: 'Ian Goodfellow',
        isbn: '978-0262035613',
        category: 'Computer Science',
        totalCopies: 2,
        availableCopies: 2,
        description: 'The definitive text on modern AI.',
        coverUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4821827?w=800&auto=format&fit=crop'
      },
      {
        title: 'Calculus: Early Transcendentals',
        author: 'James Stewart',
        isbn: '978-1285741550',
        category: 'Mathematics',
        totalCopies: 4,
        availableCopies: 4,
        description: 'The standard for calculus education.',
        coverUrl: 'https://images.unsplash.com/photo-1537233261642-1264c929a32c?w=800&auto=format&fit=crop'
      },
      {
        title: 'Brief History of Time',
        author: 'Stephen Hawking',
        isbn: '978-0553380163',
        category: 'Physics',
        totalCopies: 6,
        availableCopies: 6,
        description: 'A landmark in scientific writing.',
        coverUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop'
      }
    ];

    try {
      for (const book of initialBooks) {
        await addDoc(collection(db, 'books'), book);
      }
      alert('Library seeded successfully!');
    } catch (err) {
      console.error(err);
      alert('Failed to seed library.');
    } finally {
      setIsSeeding(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;
    const q = query(collection(db, 'books'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const booksData: Book[] = [];
      snapshot.forEach((doc) => {
        booksData.push({ id: doc.id, ...doc.data() } as Book);
      });
      setBooks(booksData);
      setLoading(false);
    }, (error) => {
      console.error("Books snapshot error:", error);
      setLoading(false);
    });
    return unsubscribe;
  }, [authLoading]);

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'books'), {
        ...newBook,
        availableCopies: Number(newBook.totalCopies),
        totalCopies: Number(newBook.totalCopies)
      });
      setShowAddModal(false);
      setNewBook({
        title: '',
        author: '',
        isbn: '',
        category: 'Computer Science',
        totalCopies: 1,
        availableCopies: 1,
        description: '',
        coverUrl: ''
      });
    } catch (err) {
      console.error(err);
    }
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) || 
                         book.author.toLowerCase().includes(search.toLowerCase()) ||
                         book.isbn.includes(search);
    const matchesCategory = category === 'All' || book.category === category;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Computer Science', 'Mathematics', 'Physics', 'History', 'Fiction', 'Business'];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Book Library</h1>
          <p className="text-slate-400 text-sm mt-1">Manage and explore our extensive collection</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add New Book
          </button>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search by title, author, or ISBN..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
        </div>
        <div className="flex gap-2">
           {categories.map((cat) => (
             <button
               key={cat}
               onClick={() => setCategory(cat)}
               className={`px-4 py-3.5 rounded-2xl text-sm font-medium transition-all ${
                 category === cat 
                   ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                   : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/5'
               }`}
             >
               {cat}
             </button>
           ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1,2,3,4].map(i => (
            <div key={i} className="glass-card aspect-[3/4] animate-pulse bg-white/5 rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredBooks.map((book) => (
              <BookCard 
                key={book.id} 
                book={book} 
                isAdmin={isAdmin} 
                onClick={() => setSelectedBook(book)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {!loading && filteredBooks.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center text-center glass rounded-[2rem] border-white/5">
           <BookIcon className="w-16 h-16 text-slate-800 mb-4" />
           <h3 className="text-xl font-display font-bold">No books found</h3>
           <p className="text-slate-500 text-sm max-w-xs mt-2 mb-8">Try adjusting your search or filters to find what you're looking for.</p>
           {isAdmin && (
             <button 
               onClick={seedLibrary}
               disabled={isSeeding}
               className="btn-secondary px-8"
             >
               {isSeeding ? 'Seeding Library...' : 'Seed Catalog with Sample Data'}
             </button>
           )}
        </div>
      )}

      {/* Book Details Modal */}
      <AnimatePresence>
        {selectedBook && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBook(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
                {/* Book Cover/Hero */}
                <div className="md:col-span-5 bg-slate-950 relative">
                  <div className="aspect-[3/4] w-full">
                    {selectedBook.coverUrl ? (
                      <img src={selectedBook.coverUrl} alt={selectedBook.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center gap-4">
                        <BookIcon className="w-20 h-20 text-slate-800" />
                        <h4 className="font-display font-bold text-2xl text-slate-700">{selectedBook.title}</h4>
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => setSelectedBook(null)}
                    className="absolute top-6 left-6 p-3 bg-black/50 backdrop-blur-xl rounded-2xl hover:bg-black/70 transition-colors md:hidden"
                  >
                    <Plus className="w-6 h-6 rotate-45 text-white" />
                  </button>
                </div>

                {/* Content */}
                <div className="md:col-span-7 p-8 md:p-12">
                  <div className="hidden md:flex justify-end mb-8">
                    <button onClick={() => setSelectedBook(null)} className="p-3 hover:bg-white/5 rounded-2xl transition-colors">
                      <Plus className="w-6 h-6 rotate-45 text-slate-500" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-bold text-blue-400 uppercase tracking-[0.2em] mb-3 block">{selectedBook.category}</span>
                      <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-2 leading-tight">{selectedBook.title}</h2>
                      <p className="text-lg text-slate-400 font-medium italic">by {selectedBook.author}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-6 border-y border-white/10">
                      <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">ISBN Number</p>
                        <p className="font-mono text-sm font-medium">{selectedBook.isbn}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Availability</p>
                        <p className={`text-sm font-bold ${selectedBook.availableCopies > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {selectedBook.availableCopies} available of {selectedBook.totalCopies}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Book Synopsis</p>
                      <p className="text-slate-300 leading-relaxed">
                        {selectedBook.description || "The library is currently updating the description for this title. Please check back later for a detailed summary of this work."}
                      </p>
                    </div>

                    {/* Related Books Section */}
                    <div className="pt-8">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Related Books</p>
                      <div className="grid grid-cols-5 gap-3">
                        {books
                          .filter(b => b.category === selectedBook.category && b.id !== selectedBook.id)
                          .slice(0, 5)
                          .map(related => (
                            <button
                              key={related.id}
                              onClick={() => setSelectedBook(related)}
                              className="group text-left"
                            >
                              <div className="aspect-[3/4] bg-slate-800 rounded-lg overflow-hidden mb-2 border border-white/10 group-hover:border-blue-500/50 transition-colors">
                                {related.coverUrl ? (
                                  <img src={related.coverUrl} alt={related.title} className="w-full h-full object-cover" />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center">
                                    <BookIcon className="w-4 h-4 text-slate-700" />
                                  </div>
                                )}
                              </div>
                              <p className="text-[10px] font-bold leading-tight line-clamp-1 group-hover:text-blue-400 transition-colors uppercase tracking-tight">{related.title}</p>
                            </button>
                          ))}
                        {books.filter(b => b.category === selectedBook.category && b.id !== selectedBook.id).length === 0 && (
                          <div className="col-span-5 py-4 px-6 bg-white/5 rounded-xl text-center border border-dashed border-white/10">
                            <p className="text-[10px] text-slate-500 uppercase font-bold italic">No other books in this category yet</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-6">
                      <button className="btn-primary w-full py-4 text-sm tracking-wide rounded-2xl">
                        Borrow this book
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
              className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-white/5 flex justify-between items-center">
                <h2 className="text-2xl font-display font-bold">Add Physical Asset</h2>
                <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                  <Plus className="w-6 h-6 rotate-45 text-slate-500" />
                </button>
              </div>
              
              <form onSubmit={handleAddBook} className="p-8 grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Book Title</label>
                  <input 
                    type="text" 
                    required
                    value={newBook.title}
                    onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/50 outline-none"
                    placeholder="e.g. Clean Code"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Author</label>
                  <input 
                    type="text" 
                    required
                    value={newBook.author}
                    onChange={(e) => setNewBook({...newBook, author: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/50 outline-none"
                    placeholder="Robert C. Martin"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">ISBN</label>
                  <input 
                    type="text" 
                    required
                    value={newBook.isbn}
                    onChange={(e) => setNewBook({...newBook, isbn: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/50 outline-none"
                    placeholder="978-0132350884"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Category</label>
                  <select 
                    value={newBook.category}
                    onChange={(e) => setNewBook({...newBook, category: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/50 outline-none appearance-none"
                  >
                    {categories.filter(c => c !== 'All').map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Total Copies</label>
                  <input 
                    type="number" 
                    required
                    min="1"
                    value={newBook.totalCopies}
                    onChange={(e) => setNewBook({...newBook, totalCopies: parseInt(e.target.value)})}
                    className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/50 outline-none"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Description</label>
                  <textarea 
                    value={newBook.description}
                    onChange={(e) => setNewBook({...newBook, description: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/50 outline-none h-24 resize-none"
                    placeholder="Brief overview of the book..."
                  />
                </div>
                <div className="col-span-2 pt-4">
                   <button type="submit" className="btn-primary w-full py-4 text-base tracking-wide">Register Asset</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Books;
