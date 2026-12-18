import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/shared/ui';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-50 to-navy-100 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-8xl font-black text-navy-200 leading-none">404</p>
        <h1 className="text-2xl font-bold text-navy-900 mt-4">Page Not Found</h1>
        <p className="text-navy-500 mt-2">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-3 mt-6">
          <Link to="/auto-parts">
            <Button variant="primary">
              <Home className="w-4 h-4 mr-1.5" /> Go Home
            </Button>
          </Link>
          <button onClick={() => window.history.back()}>
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-1.5" /> Go Back
            </Button>
          </button>
        </div>
        <p className="text-xs text-navy-400 mt-8">AutoParts Pro — Demo Application</p>
      </div>
    </div>
  );
}
