import { Link } from 'react-router-dom';

export function RsNotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#faf8f4]">
      <div className="text-center">
        <p className="text-5xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>404</p>
        <h1 className="text-xl mb-2">Page Not Found</h1>
        <p className="opacity-60 mb-6">This page doesn't exist in RetailSphere.</p>
        <Link to="/retail" className="px-6 py-3 text-sm uppercase tracking-wide text-white bg-[#191714] inline-block">Back to Home</Link>
      </div>
    </div>
  );
}
