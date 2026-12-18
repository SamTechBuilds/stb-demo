import { useState } from 'react';
import { useManufacturingStore } from '../../hooks/useManufacturingStore';
import { Database, RefreshCw, CheckCircle } from 'lucide-react';

const IC = { blue: '#2563EB', carbon: '#0C0C0C' } as const;

export function MfgSettingsPage() {
  const { products, rfqs, customers, resetDemo } = useManufacturingStore();
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const handleReset = () => {
    resetDemo();
    setConfirmReset(false);
    setResetDone(true);
    setTimeout(() => setResetDone(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>
          Settings
        </h1>
        <p className="font-mono text-xs tracking-[0.15em] uppercase text-zinc-500 mt-1">IndustryConnect demo configuration</p>
      </div>

      {/* Store info */}
      <div className="bg-white border-2 border-zinc-200 p-5">
        <h3 className="text-sm font-semibold flex items-center gap-2 mb-4" style={{ color: IC.carbon }}>
          <Database className="w-4 h-4" style={{ color: IC.blue }} /> Demo Store
        </h3>
        <p className="text-sm text-zinc-600 mb-4">
          IndustryConnect — Manufacturing & Industrial B2B Platform Demo
        </p>
        <div className="grid grid-cols-3 gap-4 text-center border-2 border-zinc-200 p-4 bg-zinc-50">
          <div>
            <p className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>{products.length}</p>
            <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-500">Products</p>
          </div>
          <div>
            <p className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>{rfqs.length}</p>
            <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-500">RFQs</p>
          </div>
          <div>
            <p className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>{customers.length}</p>
            <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-500">Customers</p>
          </div>
        </div>
      </div>

      {/* Platform info */}
      <div className="bg-white border-2 border-zinc-200 p-5">
        <h3 className="text-sm font-semibold mb-3" style={{ color: IC.carbon }}>Platform Information</h3>
        <div className="space-y-2 text-sm">
          {[
            ['Platform', 'STB Industry Demo Platform'],
            ['Demo', 'IndustryConnect (Project 02)'],
            ['Storage', 'LocalStorage (mfg.* keys)'],
            ['Currency', 'INR (Indian Rupee)'],
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between border-b border-zinc-100 pb-1">
              <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-400">{label}</span>
              <span className="text-zinc-800">{val}</span>
            </div>
          ))}
          <div className="flex justify-between pt-1">
            <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-400">Built by</span>
            <span style={{ color: IC.blue }} className="font-semibold">Sam Tech Builds</span>
          </div>
        </div>
      </div>

      {/* Reset */}
      <div className="bg-white border-2 border-red-200 p-5">
        <h3 className="text-sm font-semibold flex items-center gap-2 mb-2" style={{ color: IC.carbon }}>
          <RefreshCw className="w-4 h-4 text-red-500" /> Reset Demo Data
        </h3>
        <p className="text-sm text-zinc-500 mb-4">
          This will clear all changes you've made and restore the original demo data for IndustryConnect. This action cannot be undone.
        </p>
        {resetDone ? (
          <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
            <CheckCircle className="w-4 h-4" /> Demo data reset successfully
          </div>
        ) : confirmReset ? (
          <div className="flex items-center gap-3">
            <button onClick={handleReset}
              className="px-4 py-2 bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors">
              Yes, Reset Data
            </button>
            <button onClick={() => setConfirmReset(false)}
              className="px-4 py-2 border-2 border-zinc-200 text-zinc-600 text-sm font-semibold hover:border-zinc-400 transition-colors">
              Cancel
            </button>
          </div>
        ) : (
          <button onClick={() => setConfirmReset(true)}
            className="px-4 py-2 border-2 border-red-300 text-red-600 text-sm font-semibold hover:bg-red-50 transition-colors">
            Reset Demo Data
          </button>
        )}
      </div>

      <p className="text-[10px] font-mono text-zinc-400">All data is fictional and stored in your browser's localStorage.</p>
    </div>
  );
}
