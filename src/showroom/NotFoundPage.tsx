import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function GlobalNotFoundPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-6xl font-semibold text-slate-200 mb-4">404</div>
        <h1 className="text-2xl font-semibold text-slate-900 mb-3 tracking-tight">Page Not Found</h1>
        <p className="text-sm text-slate-500 mb-8 leading-relaxed">
          The page you're looking for doesn't exist or may have been moved. Return to the STB Industry Demo Showroom to explore available demos.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-white bg-slate-900 px-5 py-2.5 hover:bg-slate-800 transition-colors"
          style={{ borderRadius: '2px' }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Showroom
        </Link>
      </div>
    </div>
  );
}
