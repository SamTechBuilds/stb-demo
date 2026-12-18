import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, Star, Users, Clock } from 'lucide-react';
import { useStore } from '@/demos/training/hooks/useStore';
import { INSTRUCTORS } from '@/demos/training/data';
import { Input } from '@/shared/ui';
import { SB, serif } from '@/demos/training/layouts/StorefrontLayout';

export function ClassDetailPage() {
  const { slug } = useParams();
  const { getClass, enroll } = useStore();
  const cls = slug ? getClass(slug) : undefined;
  const instructor = cls ? INSTRUCTORS.find((i) => i.id === cls.instructorId) : undefined;

  const [form, setForm] = useState({ studentName: '', studentEmail: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);

  if (!cls || !instructor) {
    return <div className="max-w-xl mx-auto px-4 py-24 text-center" style={{ color: SB.ink }}><p style={{ color: SB.muted }}>Class not found.</p><Link to="/training/classes" className="underline text-sm mt-2 inline-block">Back to Classes</Link></div>;
  }

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleEnroll = () => {
    const next: Record<string, string> = {};
    if (!form.studentName.trim()) next.studentName = 'Name is required';
    if (!form.studentEmail.trim() || !/^\S+@\S+\.\S+$/.test(form.studentEmail)) next.studentEmail = 'Enter a valid email';
    setErrors(next);
    if (Object.keys(next).length) return;
    const enr = enroll({ classId: cls.id, classTitle: cls.title, studentName: form.studentName, studentEmail: form.studentEmail });
    setConfirmed({ reference: enr.reference });
  };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <Check className="w-12 h-12 mx-auto mb-4" style={{ color: SB.gold }} />
        <h1 className="text-2xl mb-2" style={serif}>You're Enrolled</h1>
        <p className="mb-1" style={{ color: SB.muted }}>Your enrollment reference:</p>
        <p className="font-mono text-lg font-semibold mb-6">{confirmed.reference}</p>
        <p className="text-sm bg-amber-50 border border-amber-200 rounded p-3 mb-6 text-stone-800">Demo enrollment — this is a fictional class, not a real course purchase.</p>
        <Link to="/training/my-classes" className="underline text-sm" style={{ color: SB.gold }}>Go to My Classes</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="relative" style={{ height: '46vh' }}>
        <img src={cls.heroImage} alt={cls.title} className="absolute inset-0 w-full h-full object-cover opacity-55" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${SB.bg}00 0%, ${SB.bg} 100%)` }} />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 h-full flex flex-col justify-end pb-10">
          <p className="text-xs uppercase tracking-wide mb-3" style={{ color: SB.gold }}>{cls.category}</p>
          <h1 className="text-4xl sm:text-5xl mb-2" style={serif}>{cls.title}</h1>
          <p className="opacity-80">{cls.tagline}</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-5 gap-10">
        <div className="md:col-span-3">
          <div className="flex items-center gap-4 mb-6">
            <img src={instructor.image} alt={instructor.name} className="w-14 h-14 rounded-full object-cover" />
            <div><p className="font-medium" style={serif}>{instructor.name}</p><p className="text-sm" style={{ color: SB.muted }}>{instructor.title}</p></div>
          </div>
          <p className="opacity-80 mb-6">{cls.description}</p>
          <div className="flex flex-wrap gap-6 text-sm mb-8" style={{ color: SB.muted }}>
            <span className="flex items-center gap-1.5"><Star className="w-4 h-4 fill-current" style={{ color: SB.gold }} /> {cls.rating}</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {cls.studentsCount.toLocaleString()} students</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {cls.totalDuration}</span>
          </div>
          <h2 className="mb-3" style={serif}>Class Curriculum</h2>
          <div style={{ border: `1px solid ${SB.line}` }}>
            {cls.lessons.map((l, i) => (
              <div key={l.title} className="flex justify-between items-center px-4 py-3" style={{ borderBottom: i < cls.lessons.length - 1 ? `1px solid ${SB.line}` : undefined }}>
                <span className="text-sm">{i + 1}. {l.title}</span>
                <span className="text-xs" style={{ color: SB.muted }}>{l.duration}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 p-6 h-fit" style={{ backgroundColor: SB.card, border: `1px solid ${SB.line}` }}>
          <p className="text-2xl font-semibold mb-1" style={serif}>${cls.price}</p>
          <p className="text-xs mb-5" style={{ color: SB.muted }}>One-time, lifetime access (demo)</p>
          <div className="space-y-4 mb-5">
            <Input label="Full Name" value={form.studentName} onChange={(e) => set('studentName', e.target.value)} error={errors.studentName} />
            <Input label="Email" type="email" value={form.studentEmail} onChange={(e) => set('studentEmail', e.target.value)} error={errors.studentEmail} />
          </div>
          <button onClick={handleEnroll} className="w-full py-3 text-xs uppercase tracking-[0.15em] font-semibold" style={{ backgroundColor: SB.gold, color: '#1a1611' }}>Enroll Now (Demo)</button>
        </div>
      </div>
    </div>
  );
}
