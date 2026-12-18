import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, Star, Users, Clock } from 'lucide-react';
import { useStore } from '@/demos/education/hooks/useStore';
import { Input } from '@/shared/ui';
import { EM, bento } from '@/demos/education/layouts/StorefrontLayout';

export function CourseDetailPage() {
  const { slug } = useParams();
  const { getCourse, enroll } = useStore();
  const course = slug ? getCourse(slug) : undefined;

  const [form, setForm] = useState({ studentName: '', studentEmail: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);

  if (!course) {
    return <div className="max-w-xl mx-auto px-4 py-24 text-center"><p className="opacity-60">Course not found.</p><Link to="/education/courses" className="underline text-sm mt-2 inline-block">Back to Courses</Link></div>;
  }

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleEnroll = () => {
    const next: Record<string, string> = {};
    if (!form.studentName.trim()) next.studentName = 'Name is required';
    if (!form.studentEmail.trim() || !/^\S+@\S+\.\S+$/.test(form.studentEmail)) next.studentEmail = 'Enter a valid email';
    setErrors(next);
    if (Object.keys(next).length) return;
    const enrollment = enroll({ courseId: course.id, courseTitle: course.title, studentName: form.studentName, studentEmail: form.studentEmail });
    setConfirmed({ reference: enrollment.reference });
  };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <Check className="w-12 h-12 mx-auto mb-4" style={{ color: EM.indigo }} />
        <h1 className="text-2xl font-bold mb-2" style={bento}>You're Enrolled!</h1>
        <p className="opacity-60 mb-1">Your enrollment reference:</p>
        <p className="font-mono text-lg font-semibold mb-6">{confirmed.reference}</p>
        <p className="text-sm bg-amber-50 border border-amber-200 rounded-2xl p-3 mb-6">Demo enrollment — this is a fictional course, not a real class.</p>
        <Link to="/education/dashboard" className="underline text-sm">Go to My Learning</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <img src={course.image} alt={course.title} className="w-full aspect-[21/9] object-cover rounded-3xl mb-8" />
      <div className="grid md:grid-cols-5 gap-10">
        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: EM.indigo }}>{course.subject} · {course.level}</p>
          <h1 className="text-3xl font-bold mb-3" style={bento}>{course.title}</h1>
          <p className="opacity-70 mb-5">{course.description}</p>
          <div className="flex flex-wrap gap-5 text-sm opacity-70 mb-8">
            <span className="flex items-center gap-1.5"><Star className="w-4 h-4 fill-current" style={{ color: EM.amber }} /> {course.rating} rating</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {course.enrolledCount} enrolled</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {course.duration}</span>
          </div>
          <p className="text-sm font-semibold mb-3">Taught by {course.instructor}</p>

          <h2 className="font-semibold mb-3" style={bento}>Course Modules</h2>
          <div className="space-y-3">
            {course.modules.map((m) => (
              <div key={m.title} className="rounded-2xl p-4" style={{ backgroundColor: EM.indigoTint }}>
                <p className="font-medium text-sm mb-2">{m.title}</p>
                <ul className="text-sm opacity-70 space-y-1 list-disc list-inside">
                  {m.lessons.map((l) => <li key={l}>{l}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 p-6 rounded-3xl h-fit" style={{ backgroundColor: EM.card, border: `1px solid ${EM.line}` }}>
          <h2 className="text-lg font-semibold mb-5" style={bento}>Enroll Now</h2>
          <div className="space-y-4 mb-5">
            <Input label="Full Name" value={form.studentName} onChange={(e) => set('studentName', e.target.value)} error={errors.studentName} />
            <Input label="Email" type="email" value={form.studentEmail} onChange={(e) => set('studentEmail', e.target.value)} error={errors.studentEmail} />
          </div>
          <button onClick={handleEnroll} className="w-full py-3 rounded-2xl text-sm font-semibold text-white" style={{ backgroundColor: EM.indigo }}>Enroll (Demo)</button>
        </div>
      </div>
    </div>
  );
}
