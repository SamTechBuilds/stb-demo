import { Link } from 'react-router-dom';

export function StyNotFoundPage() {
  return (
    <div className="max-w-xl mx-auto px-5 pt-32 pb-16 text-center">
      <h1 className="text-3xl mb-3">Page not found</h1>
      <p className="opacity-60 mb-6">That page doesn't exist in this demo.</p>
      <Link to="/hospitality" className="underline font-semibold">Back to StayBook</Link>
    </div>
  );
}
