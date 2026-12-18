import { Link } from 'react-router-dom';

export function PhNotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#15130f] text-[#efe9db]">
      <div className="text-center">
        <p className="text-5xl mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>404</p>
        <h1 className="text-xl mb-2">Page Not Found</h1>
        <p className="opacity-60 mb-6">This page doesn't exist in PropertyHub.</p>
        <Link to="/real-estate" className="px-6 py-3 text-xs uppercase tracking-wide font-semibold bg-[#a9865b] text-[#15130f] inline-block">Back to Home</Link>
      </div>
    </div>
  );
}
