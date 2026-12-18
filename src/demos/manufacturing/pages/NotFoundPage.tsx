import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';

const IC = { forge: '#E8540C', carbon: '#0C0C0C' } as const;

export function MfgNotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-7xl font-bold text-zinc-200 mb-2" style={{ fontFamily: "'Space Grotesk', system-ui" }}>404</p>
        <h1 className="text-xl font-bold mb-2" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>
          Page Not Found
        </h1>
        <p className="text-zinc-500 mb-6">The page you're looking for doesn't exist in IndustryConnect.</p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/manufacturing"
            className="px-5 py-2.5 text-white text-sm font-semibold flex items-center gap-2 transition-colors hover:opacity-90"
            style={{ backgroundColor: IC.forge }}>
            <Home className="w-4 h-4" /> Home
          </Link>
          <button onClick={() => navigate(-1)}
            className="px-5 py-2.5 border-2 border-zinc-200 text-zinc-600 text-sm font-semibold hover:border-zinc-400 transition-colors flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
        </div>
        <p className="text-[10px] font-mono text-zinc-400 mt-8">IndustryConnect — Manufacturing & Industrial B2B Platform Demo</p>
      </div>
    </div>
  );
}
