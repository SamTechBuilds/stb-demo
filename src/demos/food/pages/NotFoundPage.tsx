import { Link } from 'react-router-dom';

export function FoNotFoundPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold mb-3">Page not found</h1>
      <p className="opacity-60 mb-6">That page doesn't exist in this demo.</p>
      <Link to="/food" className="underline font-semibold">Back to FoodOrder</Link>
    </div>
  );
}
