import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';

const MD_ACCENT = '#b4232f';

export function MdNotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: '#101014' }}>
      <div className="text-center">
        <p className="text-7xl font-bold text-white/10 mb-2" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>404</p>
        <h1 className="text-xl font-semibold mb-2 text-white" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
          Vehicle Not Found
        </h1>
        <p className="text-white/50 mb-6">The page you're looking for doesn't exist in MotorDealer.</p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/motor-dealer" className="px-5 py-2.5 rounded-full text-white text-sm font-semibold flex items-center gap-2" style={{ backgroundColor: MD_ACCENT }}>
            <Home className="w-4 h-4" /> Home
          </Link>
          <button onClick={() => navigate(-1)} className="px-5 py-2.5 rounded-full border border-white/20 text-white/70 text-sm font-semibold flex items-center gap-2 hover:border-white/40 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
