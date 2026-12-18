import { Link } from 'react-router-dom';

export function LcNotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-white">
      <div className="text-center">
        <p className="text-5xl font-bold mb-2">404</p>
        <h1 className="text-xl mb-2">Page Not Found</h1>
        <p className="opacity-60 mb-6">This page doesn't exist in LabConnect.</p>
        <Link to="/lab" className="px-6 py-3 text-sm font-semibold text-white bg-[#1557c0] inline-block">Back to Home</Link>
      </div>
    </div>
  );
}
