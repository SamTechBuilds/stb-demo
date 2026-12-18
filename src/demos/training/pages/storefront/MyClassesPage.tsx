import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '@/demos/training/hooks/useStore';
import { Input, Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import { SB, serif } from '@/demos/training/layouts/StorefrontLayout';

export function MyClassesPage() {
  const { enrollments } = useStore();
  const [email, setEmail] = useState('');
  const [searched, setSearched] = useState(false);

  const results = searched ? enrollments.filter((e) => e.studentEmail.toLowerCase() === email.trim().toLowerCase()) : [];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="text-3xl mb-2" style={serif}>My Classes</h1>
      <p className="mb-8" style={{ color: SB.muted }}>Enter your email to view enrolled classes. Try <span className="font-mono text-xs">monica.hale@example.com</span> for a sample.</p>

      <div className="flex gap-3 mb-10 max-w-md">
        <Input label="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button onClick={() => setSearched(true)} className="self-end px-5 py-2.5 text-xs uppercase tracking-wide font-semibold h-[42px]" style={{ backgroundColor: SB.gold, color: '#1a1611' }}>View</button>
      </div>

      {searched && results.length === 0 && <p style={{ color: SB.muted }}>No enrollments found. <Link to="/training/classes" className="underline" style={{ color: SB.gold }}>Browse classes</Link>.</p>}

      <div className="space-y-4">
        {results.map((e) => (
          <div key={e.id} className="p-5" style={{ backgroundColor: SB.card, border: `1px solid ${SB.line}` }}>
            <div className="flex justify-between items-start mb-3">
              <p style={serif} className="text-lg">{e.classTitle}</p>
              <Badge variant={e.status === 'completed' ? 'success' : 'info'}>{e.status}</Badge>
            </div>
            <div className="w-full h-1.5 rounded-full bg-stone-800 mb-2 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${e.progress}%`, backgroundColor: SB.gold }} /></div>
            <p className="text-xs" style={{ color: SB.muted }}>{e.progress}% complete · Enrolled {formatDate(e.enrolledAt)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
