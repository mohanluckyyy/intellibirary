import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Eye, 
  Filter, 
  Search, 
  BookOpen, 
  Library,
  Video,
  Globe,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ResourceCard = ({ resource, onDownload }: any) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-card group overflow-hidden border-white/5"
  >
    <div className="h-24 bg-gradient-to-br from-slate-900 to-slate-800 p-6 flex justify-between items-start">
       <div className={`p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300`}>
          {resource.type === 'PDF' && <FileText className="text-red-400 w-6 h-6" />}
          {resource.type === 'E-Book' && <BookOpen className="text-blue-400 w-6 h-6" />}
          {resource.type === 'Course' && <Video className="text-purple-400 w-6 h-6" />}
          {resource.type === 'Web' && <Globe className="text-emerald-400 w-6 h-6" />}
       </div>
       <div className="flex gap-2">
          <a 
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 glass rounded-lg text-slate-400 hover:text-white transition-colors"
            title="View Resource"
          >
            <Eye className="w-4 h-4" />
          </a>
          <button 
            onClick={() => onDownload(resource)}
            className="p-2 glass rounded-lg text-slate-400 hover:text-white transition-colors"
            title="Download"
          >
            <Download className="w-4 h-4" />
          </button>
       </div>
    </div>
    <div className="p-6">
       <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">{resource.category}</span>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{resource.size || '3.2 MB'}</span>
       </div>
       <h4 className="font-display font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors uppercase tracking-tight line-clamp-1">{resource.title}</h4>
       <p className="text-slate-500 text-xs mb-6 line-clamp-2">Comprehensive digital resource for student research and development. Access this asset anytime from your library portal.</p>
       
       <a 
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-3 bg-white/5 hover:bg-blue-600 border border-white/5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
       >
          Access Resource <ExternalLink className="w-3.5 h-3.5" />
       </a>
    </div>
  </motion.div>
);

const DigitalLibrary = () => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const resources = [
    { title: 'The System Design Primer', type: 'E-Book', category: 'Interview Prep', size: '18 MB', url: 'https://github.com/donnemartin/system-design-primer' },
    { title: 'Stanford CS145 SQL Guide', type: 'PDF', category: 'Interview Prep', size: '2.1 MB', url: 'https://web.stanford.edu/class/cs145/' },
    { title: 'HBR behavioral Interview Prep', type: 'PDF', category: 'Interview Prep', size: '1.5 MB', url: 'https://hbr.org/2021/11/10-common-behavioral-interview-questions' },
    { title: 'React Performance Guide', type: 'PDF', category: 'Programming', size: '4.5 MB', url: 'https://react.dev/learn/render-and-commit' },
    { title: 'Deep Learning Foundation', type: 'E-Book', category: 'AI/ML', size: '12 MB', url: 'https://www.deeplearningbook.org/' },
    { title: 'MIT Quantum Physics', type: 'PDF', category: 'Physics', size: '8.1 MB', url: 'https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/' },
    { title: 'Coursera Business Strategy', type: 'Course', category: 'Business', size: '1.2 GB', url: 'https://www.coursera.org/browse/business' },
    { title: 'VisuAlgo Data Structures', type: 'PDF', category: 'Programming', size: '2.5 MB', url: 'https://visualgo.net/en' },
    { title: 'Design Thinking archives', type: 'E-Book', category: 'Design', size: '15 MB', url: 'https://www.nngroup.com/articles/' },
    { title: 'OWASP Security Top 10', type: 'Web', category: 'Security', size: 'Link', url: 'https://owasp.org/www-project-top-ten/' },
    { title: 'Calculus III Study Notes', type: 'PDF', category: 'Mathematics', size: '1.8 MB', url: 'https://tutorial.math.lamar.edu/classes/calcIII/calcIII.aspx' },
  ];

  const handleDownload = (res: any) => {
    // Show high-fidelity toast notification
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-8 right-8 z-[200] bg-slate-900 border border-blue-500/50 text-white px-6 py-4 rounded-2xl shadow-[0_0_50px_-12px_rgba(59,130,246,0.5)] font-bold flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-500';
    toast.innerHTML = `<div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center animate-spin"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg></div> <div class="flex flex-col"><span class="text-sm">Encrypting & Downloading</span><span class="text-[10px] text-blue-400 uppercase tracking-widest">${res.title}</span></div>`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      if (document.body.contains(toast)) {
        document.body.removeChild(toast);
      }
      
      // Success Notification
      const successToast = document.createElement('div');
      successToast.className = 'fixed bottom-8 right-8 z-[200] bg-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl font-bold flex items-center gap-3 animate-in slide-in-from-bottom-5';
      successToast.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Transfer Complete: ${res.size}`;
      document.body.appendChild(successToast);
      
      setTimeout(() => {
        if (document.body.contains(successToast)) {
          document.body.removeChild(successToast);
        }
      }, 3000);
    }, 2500);
  };

  const filtered = resources.filter(res => {
    const matchesSearch = res.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filter === 'All' || res.category === filter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Interview Prep', 'Programming', 'AI/ML', 'Physics', 'Business', 'Mathematics', 'Design'];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-white">Digital Archives</h1>
          <p className="text-slate-400 text-sm mt-1">Instant access to e-books, research papers, and digital notes</p>
        </div>
        <button 
          onClick={() => alert("Checking for updates in the library catalog...")}
          className="btn-primary flex items-center gap-2"
        >
           <Download className="w-5 h-5" />
           Download All Assets
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative text-white">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search digital assets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
          />
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 lg:flex overflow-x-auto pb-2 scrollbar-hide gap-2">
           {categories.map((cat) => (
             <button
               key={cat}
               onClick={() => setFilter(cat)}
               className={`px-4 py-3.5 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap border ${
                 filter === cat 
                   ? 'bg-blue-600 text-white border-blue-500/50 shadow-lg shadow-blue-500/20' 
                   : 'bg-white/5 text-slate-400 hover:text-white border-white/5 hover:bg-white/10'
               }`}
             >
               {cat}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <AnimatePresence mode="popLayout">
            {filtered.map((res, i) => (
               <ResourceCard 
                key={i} 
                resource={res} 
                onDownload={handleDownload}
               />
            ))}
         </AnimatePresence>
      </div>

      {filtered.length === 0 && (
         <div className="py-20 text-center glass rounded-[2rem] border-white/5">
            <Library className="w-16 h-16 text-slate-800 mx-auto mb-4" />
            <h3 className="text-xl font-display font-bold">No digital assets found</h3>
            <p className="text-slate-500 text-sm mt-2">Check back later for new uploads or try a different filter.</p>
         </div>
      )}

      {/* Featured Section */}
      <div className="mt-16 p-8 lg:p-12 rounded-[3rem] bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/5 relative overflow-hidden group">
         <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] -z-10 group-hover:bg-blue-600/20 transition-all" />
         <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-1">
               <span className="px-3 py-1 bg-blue-600 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-4 inline-block">Curated Content</span>
               <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">Master Programmers' Digital Collection</h2>
               <p className="text-slate-400 text-lg mb-8 leading-relaxed">Get exclusive access to the top 50 books recommended by Industry experts. Available for all premium members.</p>
               <button className="btn-primary">Unlock Collection</button>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
               {[1,2,3,4].map(i => (
                  <div key={i} className="aspect-square glass rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-white/10 transition-colors border-white/10">
                     <BookOpen className="w-8 h-8 text-blue-400" />
                     <div className="h-1.5 w-12 bg-white/10 rounded-full" />
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default DigitalLibrary;
