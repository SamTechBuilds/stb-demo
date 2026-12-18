import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '@/demos/clinic/hooks/useStore';
import { Input, Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import { CF } from '@/demos/clinic/layouts/StorefrontLayout';
import type { AppointmentStatus } from '@/demos/clinic/types';

const STATUS_VARIANT: Record<AppointmentStatus, 'success' | 'warning' | 'danger' | 'info'> = { confirmed: 'success', requested: 'warning', completed: 'info', cancelled: 'danger' };

export function AppointmentsPage() {
  const { appointments } = useStore();
  const [email, setEmail] = useState('');
  const [searched, setSearched] = useState(false);

  const results = searched ? appointments.filter((a) => a.patientEmail.toLowerCase() === email.trim().toLowerCase()) : [];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">My Appointments</h1>
      <p className="opacity-60 mb-8">Enter the email used when booking to view your appointment requests. Try <span className="font-mono text-xs">monica.hale@example.com</span> for a sample record.</p>

      <div className="flex gap-3 mb-10 max-w-md">
        <Input label="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button onClick={() => setSearched(true)} className="self-end px-5 py-2.5 rounded-full text-sm font-semibold text-white h-[42px]" style={{ backgroundColor: CF.teal }}>Search</button>
      </div>

      {searched && results.length === 0 && <p className="opacity-60">No appointments found for that email. <Link to="/clinic/doctors" className="underline">Book one now</Link>.</p>}

      <div className="space-y-4">
        {results.map((a) => (
          <div key={a.id} className="p-5 rounded-2xl border" style={{ borderColor: CF.line, backgroundColor: CF.card }}>
            <div className="flex justify-between items-start mb-2">
              <div><p className="font-semibold">{a.doctorName}</p><p className="text-sm opacity-60">{a.departmentName}</p></div>
              <Badge variant={STATUS_VARIANT[a.status]}>{a.status}</Badge>
            </div>
            <p className="text-sm opacity-80 mb-1">Reason: {a.reason}</p>
            <p className="text-sm opacity-60">{formatDate(a.preferredDate)} at {a.preferredTime}</p>
            {a.notes && <p className="text-sm mt-2 italic opacity-70">Note from staff: {a.notes}</p>}
            <p className="text-xs font-mono mt-3 opacity-50">Ref: {a.reference}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
