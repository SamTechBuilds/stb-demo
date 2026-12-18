import { useParams, Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useStore } from '@/demos/construction/hooks/useStore';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import { BC, condensed } from '@/demos/construction/layouts/StorefrontLayout';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { getProject } = useStore();
  const project = slug ? getProject(slug) : undefined;

  if (!project) {
    return <div className="max-w-xl mx-auto px-4 py-24 text-center"><p className="opacity-60">Project not found.</p><Link to="/construction/projects" className="underline text-sm mt-2 inline-block">Back to Projects</Link></div>;
  }

  return (
    <div>
      <div className="relative h-[45vh]"><img src={project.images[0]} alt={project.name} className="w-full h-full object-cover" /></div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-5 gap-10">
        <div className="md:col-span-3">
          <p className="text-xs uppercase font-semibold tracking-wide mb-2" style={{ color: BC.orange }}>{project.sector}</p>
          <h1 className="text-3xl uppercase mb-3" style={condensed}>{project.name}</h1>
          <p className="opacity-70 mb-6">{project.description}</p>
          <dl className="grid grid-cols-2 gap-4 mb-8 text-sm">
            <div><dt className="opacity-50 text-xs uppercase">Client</dt><dd className="font-semibold">{project.client}</dd></div>
            <div><dt className="opacity-50 text-xs uppercase">Location</dt><dd className="font-semibold">{project.location}</dd></div>
            <div><dt className="opacity-50 text-xs uppercase">Contract Value</dt><dd className="font-semibold">{formatCurrency(project.value)}</dd></div>
            <div><dt className="opacity-50 text-xs uppercase">Square Footage</dt><dd className="font-semibold">{project.sqft.toLocaleString()} sqft</dd></div>
          </dl>
          <h2 className="text-lg uppercase mb-3" style={condensed}>Scope of Work</h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.scope.map((s) => <span key={s} className="text-xs font-semibold uppercase px-3 py-1.5" style={{ border: `2px solid ${BC.line}` }}>{s}</span>)}
          </div>
          <h2 className="text-lg uppercase mb-4" style={condensed}>Milestones</h2>
          <div className="space-y-0">
            {project.milestones.map((m, i) => (
              <div key={m.label} className="flex items-center gap-4 py-3" style={{ borderTop: i > 0 ? `1px solid ${BC.line}` : undefined }}>
                <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: m.complete ? BC.orange : 'transparent', border: `2px solid ${m.complete ? BC.orange : BC.line}` }}>
                  {m.complete && <Check className="w-3.5 h-3.5 text-white" />}
                </span>
                <div className="flex-1 flex justify-between">
                  <span className="text-sm font-semibold">{m.label}</span>
                  <span className="text-sm opacity-60">{formatDate(m.date)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 p-6 h-fit" style={{ border: `3px solid ${BC.line}` }}>
          <h2 className="text-lg uppercase mb-3" style={condensed}>Have a Similar Project?</h2>
          <p className="text-sm opacity-70 mb-5">Tell us about your project and our team will follow up with a custom estimate.</p>
          <Link to="/construction/contact" className="w-full py-3 text-sm font-bold uppercase text-center block" style={{ backgroundColor: BC.orange, color: '#fff' }}>Request a Quote</Link>
        </div>
      </div>
    </div>
  );
}
