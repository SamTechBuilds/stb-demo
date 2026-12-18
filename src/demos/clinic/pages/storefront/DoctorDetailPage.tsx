import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Check, Languages, GraduationCap } from 'lucide-react';
import { useStore } from '@/demos/clinic/hooks/useStore';
import { Input } from '@/shared/ui';
import { CF } from '@/demos/clinic/layouts/StorefrontLayout';

export function DoctorDetailPage() {
  const { slug } = useParams();
  const { getDoctor, bookAppointment } = useStore();
  const doctor = slug ? getDoctor(slug) : undefined;

  const [form, setForm] = useState({ patientName: '', patientPhone: '', patientEmail: '', patientAge: '', reason: '', preferredDate: '', preferredTime: doctor?.availableDays[0] ? '10:00 AM' : '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);

  if (!doctor) {
    return <div className="max-w-xl mx-auto px-4 py-24 text-center"><p className="opacity-60">Doctor not found.</p><Link to="/clinic/doctors" className="underline text-sm mt-2 inline-block">Back to Doctors</Link></div>;
  }

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    const next: Record<string, string> = {};
    if (!form.patientName.trim()) next.patientName = 'Name is required';
    if (!form.patientPhone.trim()) next.patientPhone = 'Phone is required';
    if (!form.patientEmail.trim() || !/^\S+@\S+\.\S+$/.test(form.patientEmail)) next.patientEmail = 'Enter a valid email';
    if (!form.patientAge.trim()) next.patientAge = 'Age is required';
    if (!form.reason.trim()) next.reason = 'Please describe the reason for your visit';
    if (!form.preferredDate) next.preferredDate = 'Select a preferred date';
    setErrors(next);
    if (Object.keys(next).length) return;
    const appt = bookAppointment({
      doctorId: doctor.id,
      doctorName: doctor.name,
      departmentName: doctor.specialty,
      patientName: form.patientName,
      patientPhone: form.patientPhone,
      patientEmail: form.patientEmail,
      patientAge: form.patientAge,
      reason: form.reason,
      preferredDate: form.preferredDate,
      preferredTime: form.preferredTime,
    });
    setConfirmed({ reference: appt.reference });
  };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <Check className="w-12 h-12 mx-auto mb-4" style={{ color: CF.teal }} />
        <h1 className="text-2xl font-bold mb-2">Appointment Requested</h1>
        <p className="opacity-60 mb-1">Your reference number:</p>
        <p className="font-mono text-lg font-semibold mb-6">{confirmed.reference}</p>
        <p className="text-sm bg-amber-50 border border-amber-200 rounded p-3 mb-6">Demo booking — no real appointment has been scheduled. Our staff would normally confirm by phone or email within a few hours.</p>
        <Link to="/clinic/appointments" className="underline text-sm">View My Appointments</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-5 gap-10">
      <div className="md:col-span-2">
        <img src={doctor.image} alt={doctor.name} className="w-full aspect-square object-cover rounded-2xl mb-5" />
        <h1 className="text-2xl font-bold">{doctor.name}</h1>
        <p className="opacity-60 mb-3">{doctor.specialty}</p>
        <div className="flex items-center gap-1 text-sm mb-4" style={{ color: CF.teal }}><Star className="w-4 h-4 fill-current" /> {doctor.rating} rating</div>
        <p className="text-sm opacity-80 mb-4">{doctor.bio}</p>
        <div className="space-y-2 text-sm">
          <p className="flex items-center gap-2"><GraduationCap className="w-4 h-4 opacity-50" /> {doctor.qualifications} · {doctor.experienceYears} years experience</p>
          <p className="flex items-center gap-2"><Languages className="w-4 h-4 opacity-50" /> {doctor.languages.join(', ')}</p>
        </div>
        <p className="mt-4 text-sm font-medium">Available: {doctor.availableDays.join(', ')}</p>
        <p className="text-sm opacity-60">Consultation fee: ${doctor.consultationFee} (demo rate)</p>
      </div>

      <div className="md:col-span-3 p-6 rounded-2xl border" style={{ borderColor: CF.line, backgroundColor: CF.card }}>
        <h2 className="text-lg font-semibold mb-5">Request an Appointment</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <Input label="Full Name" value={form.patientName} onChange={(e) => set('patientName', e.target.value)} error={errors.patientName} />
          <Input label="Age" value={form.patientAge} onChange={(e) => set('patientAge', e.target.value)} error={errors.patientAge} />
          <Input label="Phone" value={form.patientPhone} onChange={(e) => set('patientPhone', e.target.value)} error={errors.patientPhone} />
          <Input label="Email" type="email" value={form.patientEmail} onChange={(e) => set('patientEmail', e.target.value)} error={errors.patientEmail} />
          <Input label="Preferred Date" type="date" value={form.preferredDate} onChange={(e) => set('preferredDate', e.target.value)} error={errors.preferredDate} />
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="cf-time">Preferred Time</label>
            <select id="cf-time" value={form.preferredTime} onChange={(e) => set('preferredTime', e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" style={{ borderColor: CF.line }}>
              {['9:00 AM', '10:00 AM', '11:15 AM', '2:30 PM', '4:00 PM'].map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="mb-5">
          <label className="block text-sm font-medium mb-1.5" htmlFor="cf-reason">Reason for Visit</label>
          <textarea id="cf-reason" rows={3} value={form.reason} onChange={(e) => set('reason', e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" style={{ borderColor: errors.reason ? '#dc2626' : CF.line }} />
          {errors.reason && <p className="text-xs text-red-600 mt-1">{errors.reason}</p>}
        </div>
        <button onClick={handleSubmit} className="w-full py-3 rounded-full text-sm font-semibold text-white" style={{ backgroundColor: CF.teal }}>Request Appointment (Demo)</button>
      </div>
    </div>
  );
}
