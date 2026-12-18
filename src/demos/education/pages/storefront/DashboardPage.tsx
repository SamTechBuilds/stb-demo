import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useStore } from '@/demos/education/hooks/useStore';
import { Input, Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import { EM, bento } from '@/demos/education/layouts/StorefrontLayout';

export function DashboardPage() {
  const { enrollments, submissions, submitAssignment } = useStore();
  const [email, setEmail] = useState('');
  const [searched, setSearched] = useState(false);
  const [assignmentFor, setAssignmentFor] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);

  const myEnrollments = searched ? enrollments.filter((e) => e.studentEmail.toLowerCase() === email.trim().toLowerCase()) : [];
  const mySubmissions = searched ? submissions.filter((s) => s.studentEmail.toLowerCase() === email.trim().toLowerCase()) : [];

  const handleSubmitAssignment = (enrollmentId: string, courseId: string, courseTitle: string, studentName: string) => {
    submitAssignment({ courseId, courseTitle, studentName, studentEmail: email, assignmentTitle: 'Weekly Assignment', notes: notes || 'Completed assignment.' });
    setSubmitted(enrollmentId);
    setAssignmentFor(null);
    setNotes('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-bold mb-2" style={bento}>My Learning</h1>
      <p className="opacity-60 mb-8">Enter your email to view enrolled courses and submit assignments. Try <span className="font-mono text-xs">monica.hale@example.com</span> for a sample dashboard.</p>

      <div className="flex gap-3 mb-10 max-w-md">
        <Input label="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button onClick={() => setSearched(true)} className="self-end px-5 py-2.5 rounded-2xl text-sm font-semibold text-white h-[42px]" style={{ backgroundColor: EM.indigo }}>View</button>
      </div>

      {searched && myEnrollments.length === 0 && <p className="opacity-60">No enrollments found for that email. <Link to="/education/courses" className="underline">Browse courses</Link>.</p>}

      <div className="space-y-4 mb-10">
        {myEnrollments.map((e) => (
          <div key={e.id} className="p-5 rounded-3xl" style={{ backgroundColor: EM.card, border: `1px solid ${EM.line}` }}>
            <div className="flex justify-between items-start mb-3">
              <p className="font-semibold">{e.courseTitle}</p>
              <Badge variant={e.status === 'completed' ? 'success' : e.status === 'withdrawn' ? 'danger' : 'info'}>{e.status}</Badge>
            </div>
            <div className="w-full h-2 rounded-full bg-stone-100 mb-2 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${e.progress}%`, backgroundColor: EM.indigo }} /></div>
            <p className="text-xs opacity-60 mb-3">{e.progress}% complete · Enrolled {formatDate(e.enrolledAt)}</p>
            {submitted === e.id ? (
              <p className="text-xs flex items-center gap-1.5" style={{ color: EM.indigo }}><Check className="w-3.5 h-3.5" /> Assignment submitted</p>
            ) : assignmentFor === e.id ? (
              <div className="mt-2">
                <textarea value={notes} onChange={(ev) => setNotes(ev.target.value)} rows={2} placeholder="Notes about your submission..." className="w-full border rounded-xl px-3 py-2 text-sm mb-2" style={{ borderColor: EM.line }} />
                <button onClick={() => handleSubmitAssignment(e.id, e.courseId, e.courseTitle, e.studentName)} className="text-xs font-semibold px-4 py-2 rounded-2xl text-white" style={{ backgroundColor: EM.indigo }}>Submit Assignment</button>
              </div>
            ) : (
              <button onClick={() => setAssignmentFor(e.id)} className="text-xs font-semibold" style={{ color: EM.indigo }}>Submit an Assignment →</button>
            )}
          </div>
        ))}
      </div>

      {mySubmissions.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide opacity-60 mb-3">Submission History</h2>
          <div className="space-y-2">
            {mySubmissions.map((s) => (
              <div key={s.id} className="flex justify-between items-center p-4 rounded-2xl" style={{ backgroundColor: EM.card, border: `1px solid ${EM.line}` }}>
                <div><p className="font-medium text-sm">{s.assignmentTitle} — {s.courseTitle}</p><p className="text-xs opacity-60">{formatDate(s.submittedAt)}</p></div>
                <Badge variant={s.status === 'graded' ? 'success' : 'info'}>{s.status === 'graded' ? `Graded: ${s.grade}` : s.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
