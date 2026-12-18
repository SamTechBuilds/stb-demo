import { Link } from 'react-router-dom';

export function WsNotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <p className="text-5xl font-bold text-slate-300 mb-2">404</p>
        <h1 className="text-xl font-semibold text-slate-800 mb-2">Page Not Found</h1>
        <p className="text-slate-500 mb-6">This page doesn't exist in TradeLink B2B.</p>
        <Link to="/wholesale" className="px-5 py-2.5 rounded text-sm font-semibold text-white bg-blue-600">Back to Home</Link>
      </div>
    </div>
  );
}
