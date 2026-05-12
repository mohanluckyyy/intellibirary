import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  Globe, 
  ArrowRight,
  Library,
  Layers,
  Sparkles,
  Users,
  ArrowLeftRight,
  Bot
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 glass-card border-white/5"
  >
    <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center mb-6 border border-blue-500/20">
      <Icon className="text-blue-400 w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold mb-3 font-display">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-950 overflow-x-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/10 blur-[120px] rounded-full" />
      </div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 lg:px-20 py-8 sticky top-0 bg-slate-950/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Library className="text-white w-6 h-6" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tighter">IntelliLibrary</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Features</a>
          <a href="#stats" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Statistics</a>
          <a href="#about" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">About</a>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login" className="btn-secondary py-2 px-6 text-sm">Sign In</Link>
          <Link to="/login" className="btn-primary py-2 px-6 text-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-32 lg:px-20 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
           className="mb-8"
        >
          <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            V2.0 is now live
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl lg:text-7xl font-display font-bold tracking-tight mb-8 leading-[1.1]"
        >
          Manage Your Library <br />
          <span className="gradient-text">Smater & Faster.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-lg lg:text-xl max-w-2xl mb-12 leading-relaxed"
        >
          Empower your educational institution with our premium AI-driven library management system. 
          Streamline operations, track assets, and boost student engagement effortlessly.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/login" className="btn-primary text-base px-8 py-4 flex items-center justify-center gap-2">
            Start Free Trial <ArrowRight className="w-5 h-5" />
          </Link>
          <button className="btn-secondary text-base px-8 py-4">Explore Features</button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-20 w-full glass rounded-[2.5rem] p-4 lg:p-8 relative"
        >
          <div className="aspect-[16/9] w-full rounded-[1.5rem] bg-slate-900 border border-white/5 overflow-hidden flex items-center justify-center shadow-2xl">
             <div className="grid grid-cols-3 gap-8 w-full h-full p-12 opacity-50">
                <div className="bg-white/5 rounded-3xl h-full border border-white/5 animate-pulse" />
                <div className="col-span-2 space-y-4">
                   <div className="h-20 bg-white/5 rounded-3xl w-3/4 border border-white/5 animate-pulse" />
                   <div className="h-full bg-white/5 rounded-3xl border border-white/5 animate-pulse" />
                </div>
             </div>
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                   <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-500/50">
                      <Library className="text-white w-10 h-10" />
                   </div>
                   <p className="font-display font-medium text-slate-300">IntelliLibrary Dashboard Preview</p>
                </div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="px-6 py-32 lg:px-20 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Total Books', value: '50k+', icon: BookOpen },
            { label: 'Active Libraries', value: '1,200+', icon: Globe },
            { label: 'Happy Students', value: '250k+', icon: Users },
            { label: 'Transacted Daily', value: '15k+', icon: ArrowLeftRight },
          ].map((stat, i) => (
             <div key={i} className="text-center group">
                <div className="text-4xl lg:text-5xl font-display font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {stat.value}
                </div>
                <div className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">
                  {stat.label}
                </div>
             </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-32 lg:px-20 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">Powerful Features for Modern Libraries</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Everything you need to run a professional library with ease and efficiency.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Zap}
            title="Real-time Tracking"
            description="Instant updates on book availability, issue status, and overdue notifications across all branches."
          />
          <FeatureCard 
            icon={ShieldCheck}
            title="Secure Infrastructure"
            description="Enterprise-grade security with role-based access control and encrypted student data storage."
          />
          <FeatureCard 
            icon={BarChart3}
            title="Advanced Analytics"
            description="Comprehensive reports on borrowing trends, fine collections, and resource utilization."
          />
          <FeatureCard 
            icon={Bot}
            title="AI Recommendations"
            description="Smart suggestions based on borrowing history and popular student interests powered by Gemini."
          />
          <FeatureCard 
            icon={Layers}
            title="Digital Assets"
            description="Manage and distribute e-books, research papers, and digital notes in a centralized hub."
          />
          <FeatureCard 
            icon={ArrowLeftRight}
            title="Seamless Returns"
            description="Automated fine calculation and instant return processing with barcode integration."
          />
        </div>
      </section>

      {/* CTA Footer */}
      <section className="px-6 pb-32 lg:px-20">
         <div className="max-w-7xl mx-auto rounded-[3rem] bg-gradient-to-br from-blue-600 to-cyan-600 p-1 lg:p-2">
            <div className="bg-slate-950 rounded-[2.5rem] p-12 lg:p-24 flex flex-col items-center text-center overflow-hidden relative">
               <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] -z-10" />
               <h2 className="text-4xl lg:text-5xl font-display font-bold mb-8">Ready to transform your library?</h2>
               <p className="text-slate-400 text-lg mb-12 max-w-2xl">Join over 1,200 institutions that trust IntelliLibrary to manage their educational resources.</p>
               <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/login" className="btn-primary text-base px-10 py-4">Get Started Now</Link>
                  <button className="btn-secondary text-base px-10 py-4">Contact Sales</button>
               </div>
            </div>
         </div>
      </section>

      <footer className="px-6 py-12 lg:px-20 max-w-7xl mx-auto border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center">
            <Library className="text-blue-400 w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter">IntelliLibrary</span>
        </div>
        <p className="text-slate-500 text-sm">© 2026 IntelliLibrary OS. All rights reserved.</p>
        <div className="flex gap-6 text-slate-500 text-sm">
           <a href="#" className="hover:text-white transition-colors">Privacy</a>
           <a href="#" className="hover:text-white transition-colors">Terms</a>
           <a href="#" className="hover:text-white transition-colors">Help</a>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
