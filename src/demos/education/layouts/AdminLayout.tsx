import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X, LayoutGrid, BookOpen, Users, FileCheck, MessageSquare, RotateCcw } from 'lucide-react';
import { useStore } from '@/demos/education/hooks/useStore';

const LINKS = [
  { to: '/education/admin', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/education/admin/courses', label: 'Courses', icon: BookOpen },
  { to: '/education/admin/enrollments', label: 'Enrollments', icon: Users },
  { to: '/education/admin/submissions', label: 'Submissions', icon: FileCheck },
  { to: '/education/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
];

export function AdminLayout() {
  const { resetDemo } = useStore();
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex bg-stone-50">
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#2a2420] text-white transform transition-transform ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="h-16 flex items-center justify-between px-5 border-b border-white/10">
          <span className="font-semibold">EduManage Faculty</span>
          <button onClick={() => setOpen(false)} className="md:hidden"><X className="w-5 h-5" /></button>
        </div>
        <nav className="p-3 space-y-1">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm ${isActive ? 'bg-[#4338ca] text-white' : 'text-stone-300 hover:bg-white/5'}`}>
              <l.icon className="w-4 h-4" /> {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-white/10">
          <button onClick={resetDemo} className="w-full flex items-center gap-2 px-3 py-2 rounded-2xl text-sm text-stone-400 hover:bg-white/5"><RotateCcw className="w-4 h-4" /> Reset Demo Data</button>
          <Link to="/education" className="block px-3 py-2 rounded-2xl text-sm text-stone-400 hover:bg-white/5">← Back to Site</Link>
        </div>
      </aside>
      {open && <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={() => setOpen(false)} />}
      <div className="flex-1 min-w-0">
        <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-4 sm:px-6">
          <button onClick={() => setOpen(true)} className="md:hidden text-stone-600"><Menu className="w-5 h-5" /></button>
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-2xl px-2.5 py-1">Demo faculty portal — fictional student and course data.</p>
          <div className="w-8 h-8 rounded-2xl bg-[#4338ca] text-white text-xs flex items-center justify-center">EM</div>
        </header>
        <main className="p-4 sm:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
