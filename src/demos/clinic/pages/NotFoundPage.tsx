import { Link } from 'react-router-dom';

export function CfNotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#fbfaf7]">
      <div className="text-center">
        <p className="text-5xl font-bold mb-2">404</p>
        <h1 className="text-xl mb-2">Page Not Found</h1>
        <p className="opacity-60 mb-6">This page doesn't exist in ClinicFlow.</p>
        <Link to="/clinic" className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#1d6f64] inline-block">Back to Home</Link>
      </div>
    </div>
  );
}
