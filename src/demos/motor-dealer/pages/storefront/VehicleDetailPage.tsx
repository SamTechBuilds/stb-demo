import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, GitCompare, CalendarCheck, Check } from 'lucide-react';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { formatCurrency } from '@/shared/utils/format';
import { MD, serif } from '@/demos/motor-dealer/layouts/StorefrontLayout';

export function VehicleDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getVehicle, vehicles, compareIds, toggleCompare } = useStore();
  const [activeImage, setActiveImage] = useState(0);

  const vehicle = slug ? getVehicle(slug) : undefined;

  if (!vehicle) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl text-white mb-3" style={serif}>Vehicle Not Found</h1>
        <Link to="/motor-dealer/inventory" className="text-sm" style={{ color: MD.accentLight }}>← Back to Inventory</Link>
      </div>
    );
  }

  const related = vehicles.filter((v) => v.id !== vehicle.id && v.category === vehicle.category && v.status === 'available').slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-white/50 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Gallery */}
        <div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-3" style={{ backgroundColor: MD.panel }}>
            <img src={vehicle.images[activeImage]} alt={vehicle.name} className="w-full h-full object-cover" />
          </div>
          {vehicle.images.length > 1 && (
            <div className="flex gap-2">
              {vehicle.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  className="w-20 h-16 rounded-lg overflow-hidden shrink-0"
                  style={{ border: activeImage === i ? `2px solid ${MD.accent}` : `1px solid ${MD.border}` }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-full text-white/60" style={{ border: `1px solid ${MD.border}` }}>
              {vehicle.condition === 'new' ? `New · ${vehicle.year}` : `Used · ${vehicle.year} · ${vehicle.mileageKm?.toLocaleString()} km`}
            </span>
            {vehicle.status === 'reserved' && (
              <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(180,35,47,0.2)', color: MD.accentLight }}>
                Reserved
              </span>
            )}
          </div>
          <p className="text-sm text-white/50 mb-1">{vehicle.brand} · {vehicle.category}</p>
          <h1 className="text-3xl sm:text-4xl text-white mb-4" style={serif}>{vehicle.name}</h1>
          <p className="text-2xl font-semibold text-white mb-5">{formatCurrency(vehicle.price)}</p>
          <p className="text-white/60 leading-relaxed mb-6">{vehicle.description}</p>

          <div className="flex flex-wrap gap-3 mb-8">
            <Link
              to={`/motor-dealer/test-drive?vehicle=${vehicle.id}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: MD.accent }}
            >
              <CalendarCheck className="w-4 h-4" /> Book a Test Drive
            </Link>
            <button
              onClick={() => toggleCompare(vehicle.id)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white border transition-colors"
              style={{ borderColor: MD.border, backgroundColor: compareIds.includes(vehicle.id) ? 'rgba(180,35,47,0.2)' : 'transparent' }}
            >
              <GitCompare className="w-4 h-4" /> {compareIds.includes(vehicle.id) ? 'Added to Compare' : 'Add to Compare'}
            </button>
          </div>

          {/* Specifications */}
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Specifications</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 text-sm">
              {Object.entries(vehicle.specifications).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-1.5" style={{ borderBottom: `1px solid ${MD.border}` }}>
                  <dt className="text-white/45">{k}</dt>
                  <dd className="text-white font-medium text-right">{v}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 py-1.5" style={{ borderBottom: `1px solid ${MD.border}` }}>
                <dt className="text-white/45">Colour</dt>
                <dd className="text-white font-medium text-right">{vehicle.color}</dd>
              </div>
            </dl>
          </div>

          {/* Features */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Features</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {vehicle.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-white/70">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: MD.accentLight }} /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16 pt-10" style={{ borderTop: `1px solid ${MD.border}` }}>
          <h2 className="text-2xl mb-6" style={serif}>Similar Vehicles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((v) => (
              <Link key={v.id} to={`/motor-dealer/vehicle/${v.slug}`} className="group rounded-xl overflow-hidden" style={{ backgroundColor: MD.panel, border: `1px solid ${MD.border}` }}>
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={v.images[0]} alt={v.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4">
                  <h3 className="text-white font-medium mb-1">{v.name}</h3>
                  <p className="text-sm font-semibold text-white">{formatCurrency(v.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
