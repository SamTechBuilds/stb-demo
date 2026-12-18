import { Link } from 'react-router-dom';

export function BcNotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#eceae5]">
      <div className="text-center">
        <p className="text-5xl font-bold uppercase mb-2">404</p>
        <h1 className="text-xl mb-2">Page Not Found</h1>
        <p className="opacity-60 mb-6">This page doesn't exist in BuildCraft.</p>
        <Link to="/construction" className="px-6 py-3 text-sm font-bold uppercase bg-[#d85d2a] text-white inline-block">Back to Home</Link>
      </div>
    </div>
  );
}
