import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  ArrowLeftRight, 
  Library, 
  Bot, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { auth } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Sidebar = ({ isOpen, toggle }: { isOpen: boolean, toggle: () => void }) => {
  const { profile, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Books', path: '/books', icon: BookOpen },
    { name: 'Transactions', path: '/transactions', icon: ArrowLeftRight },
    { name: 'Digital Library', path: '/digital-library', icon: Library },
    { name: 'AI Assistant', path: '/ai-helper', icon: Bot },
  ];

  if (isAdmin) {
    navItems.splice(3, 0, { name: 'Students', path: '/students', icon: Users });
  }

  return (
    <>
      <div className={cn(
        "fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity lg:hidden",
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      )} onClick={toggle} />

      <aside className={cn(
        "fixed top-0 left-0 h-full w-72 bg-slate-900 border-r border-white/10 z-50 transform transition-transform duration-300 lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Library className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl tracking-tight">IntelliLibrary</h1>
              <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Library OS</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                  isActive 
                    ? "bg-blue-600/10 text-blue-400 border border-blue-500/20" 
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto space-y-4 pt-6 border-t border-white/5">
            <div className="px-4 py-3 glass rounded-2xl flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-xs font-bold">
                {profile?.name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{profile?.name}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">{profile?.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-red-400 transition-colors group"
            >
              <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} />
      
      <main className="flex-1 lg:pl-72 flex flex-col min-w-0">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 lg:px-10 glass sticky top-0 z-30">
          <button 
            className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-white"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center gap-4">
            {/* Search Or Breadcrumbs could go here */}
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-white relative">
              <div className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border border-slate-950 animate-pulse" />
              <Bot className="w-5 h-5" />
            </button>
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-7xl w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
