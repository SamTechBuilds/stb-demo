import { Link } from 'react-router-dom';

export function EmNotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#fbf9f5]">
      <div className="text-center">
        <p className="text-5xl font-bold mb-2">404</p>
        <h1 className="text-xl mb-2">Page Not Found</h1>
        <p className="opacity-60 mb-6">This page doesn't exist in EduManage.</p>
        <Link to="/education" className="px-6 py-3 rounded-2xl text-sm font-semibold text-white bg-[#4338ca] inline-block">Back to Home</Link>
      </div>
    </div>
  );
}
