import { Link } from 'react-router-dom';

export function PcNotFoundPage() {
  return (
    <div className="max-w-xl mx-auto px-5 py-24 text-center">
      <h1 className="text-3xl font-bold mb-3">Page not found</h1>
      <p className="opacity-60 mb-6">That page doesn't exist in this demo.</p>
      <Link to="/professional" className="underline font-semibold">Back to ProConnect</Link>
    </div>
  );
}
