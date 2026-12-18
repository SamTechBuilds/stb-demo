import { Link } from 'react-router-dom';

export function SbNotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#121110] text-[#f3efe6]">
      <div className="text-center">
        <p className="text-5xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>404</p>
        <h1 className="text-xl mb-2">Page Not Found</h1>
        <p className="opacity-60 mb-6">This page doesn't exist in SkillBridge.</p>
        <Link to="/training" className="px-6 py-3 text-xs uppercase tracking-wide font-semibold bg-[#c9a15a] text-[#1a1611] inline-block">Back to Home</Link>
      </div>
    </div>
  );
}
