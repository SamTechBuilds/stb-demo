import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { useStore } from '@/demos/lab/hooks/useStore';
import { Input, Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import { LC } from '@/demos/lab/layouts/StorefrontLayout';

export function ResultsPage() {
  const { bookings, results } = useStore();
  const [email, setEmail] = useState('');
  const [searched, setSearched] = useState(false);

  const myBookings = searched ? bookings.filter((b) => b.patientEmail.toLowerCase() === email.trim().toLowerCase()) : [];
  const myResults = searched ? results.filter((r) => r.patientEmail.toLowerCase() === email.trim().toLowerCase()) : [];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-bold mb-2">My Results</h1>
      <p className="opacity-60 mb-8">Enter your email to view bookings and completed results. Try <span className="font-mono text-xs">monica.hale@example.com</span> for a sample report.</p>

      <div className="flex gap-3 mb-10 max-w-md">
        <Input label="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button onClick={() => setSearched(true)} className="self-end px-5 py-2.5 text-sm font-semibold text-white h-[42px]" style={{ backgroundColor: LC.blue }}>Search</button>
      </div>

      {searched && myBookings.length === 0 && myResults.length === 0 && (
        <p className="opacity-60">No records found for that email. <Link to="/lab/tests" className="underline">Book a test</Link>.</p>
      )}

      {myResults.map((r) => (
        <div key={r.id} className="mb-6 border" style={{ borderColor: LC.line }}>
          <div className="p-5 flex items-start justify-between gap-3" style={{ backgroundColor: LC.blueTint }}>
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: LC.blue }} />
              <p className="text-xs font-semibold" style={{ color: LC.blue }}>DEMONSTRATION DATA — this is a fictional sample result, not a real diagnostic report.</p>
            </div>
          </div>
          <div className="p-5">
            <div className="flex justify-between items-start mb-3">
              <div><p className="font-semibold">{r.testName}</p><p className="text-xs opacity-60">Reported {formatDate(r.reportedAt)} · Ref {r.bookingReference}</p></div>
            </div>
            <p className="text-sm opacity-80 mb-4">{r.summary}</p>
            <table className="w-full text-sm">
              <thead><tr className="text-left opacity-50 text-xs border-b" style={{ borderColor: LC.line }}><th className="py-2">Parameter</th><th className="py-2">Value</th><th className="py-2">Reference Range</th><th className="py-2">Flag</th></tr></thead>
              <tbody>
                {r.values.map((v) => (
                  <tr key={v.parameter} className="border-b last:border-0" style={{ borderColor: LC.line }}>
                    <td className="py-2">{v.parameter}</td>
                    <td className="py-2 font-medium">{v.value} {v.unit}</td>
                    <td className="py-2 opacity-60">{v.referenceRange}</td>
                    <td className="py-2"><Badge variant={v.flag === 'normal' ? 'success' : v.flag === 'high' ? 'danger' : 'warning'}>{v.flag}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {myBookings.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide opacity-60 mb-3">Bookings</h2>
          <div className="space-y-2">
            {myBookings.map((b) => (
              <div key={b.id} className="flex justify-between items-center p-4 border" style={{ borderColor: LC.line }}>
                <div><p className="font-medium text-sm">{b.testName}</p><p className="text-xs opacity-60">{b.locationName} · {formatDate(b.preferredDate)} {b.preferredTime}</p></div>
                <Badge variant={b.status === 'completed' ? 'success' : b.status === 'cancelled' ? 'danger' : 'info'}>{b.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
