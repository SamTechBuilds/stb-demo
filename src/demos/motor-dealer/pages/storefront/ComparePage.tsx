import { Link } from 'react-router-dom';
import { X, GitCompare } from 'lucide-react';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { formatCurrency } from '@/shared/utils/format';
import { MD, serif } from '@/demos/motor-dealer/layouts/StorefrontLayout';

export function ComparePage() {
  const { vehicles, compareIds, toggleCompare, clearCompare } = useStore();
  const selected = vehicles.filter((v) => compareIds.includes(v.id));

  const specKeys = Array.from(new Set(selected.flatMap((v) => Object.keys(v.specifications))));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl" style={serif}>Compare Vehicles</h1>
          <p className="text-sm text-white/50 mt-1">Select up to 3 vehicles from the inventory to compare side by side.</p>
        </div>
        {selected.length > 0 && (
          <button onClick={clearCompare} className="text-sm underline" style={{ color: MD.accentLight }}>
            Clear comparison
          </button>
        )}
      </div>

      {selected.length === 0 ? (
        <div className="text-center py-20">
          <GitCompare className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <h2 className="text-white font-medium mb-1">No vehicles selected</h2>
          <p className="text-sm text-white/50 mb-6">Browse the inventory and tap the compare icon on any vehicle card.</p>
          <Link
            to="/motor-dealer/inventory"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
            style={{ backgroundColor: MD.accent }}
          >
            Browse Inventory
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr>
                <th className="w-40" />
                {selected.map((v) => (
                  <th key={v.id} className="text-left p-3 align-top" style={{ borderBottom: `1px solid ${MD.border}` }}>
                    <div className="relative rounded-xl overflow-hidden mb-3" style={{ backgroundColor: MD.panel }}>
                      <img src={v.images[0]} alt={v.name} className="w-full h-32 object-cover" />
                      <button
                        onClick={() => toggleCompare(v.id)}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 flex items-center justify-center"
                        aria-label={`Remove ${v.name}`}
                      >
                        <X className="w-3.5 h-3.5 text-white" />
                      </button>
                    </div>
                    <p className="text-white font-medium text-sm">{v.name}</p>
                    <p className="text-sm font-semibold text-white mt-1">{formatCurrency(v.price)}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 text-sm text-white/40" style={{ borderBottom: `1px solid ${MD.border}` }}>Condition</td>
                {selected.map((v) => (
                  <td key={v.id} className="p-3 text-sm text-white" style={{ borderBottom: `1px solid ${MD.border}` }}>
                    {v.condition === 'new' ? 'New' : `Used · ${v.mileageKm?.toLocaleString()} km`}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 text-sm text-white/40" style={{ borderBottom: `1px solid ${MD.border}` }}>Year</td>
                {selected.map((v) => (
                  <td key={v.id} className="p-3 text-sm text-white" style={{ borderBottom: `1px solid ${MD.border}` }}>{v.year}</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 text-sm text-white/40" style={{ borderBottom: `1px solid ${MD.border}` }}>Colour</td>
                {selected.map((v) => (
                  <td key={v.id} className="p-3 text-sm text-white" style={{ borderBottom: `1px solid ${MD.border}` }}>{v.color}</td>
                ))}
              </tr>
              {specKeys.map((key) => (
                <tr key={key}>
                  <td className="p-3 text-sm text-white/40" style={{ borderBottom: `1px solid ${MD.border}` }}>{key}</td>
                  {selected.map((v) => (
                    <td key={v.id} className="p-3 text-sm text-white" style={{ borderBottom: `1px solid ${MD.border}` }}>
                      {v.specifications[key] ?? '—'}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-3" />
                {selected.map((v) => (
                  <td key={v.id} className="p-3">
                    <Link
                      to={`/motor-dealer/test-drive?vehicle=${v.id}`}
                      className="inline-block px-4 py-2 rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: MD.accent }}
                    >
                      Book Test Drive
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
