import { useParams, useNavigate } from 'react-router-dom';
import { Check, Clock } from 'lucide-react';
import { useStore } from '@/demos/travel/hooks/useStore';
import { TM, playfair } from '@/demos/travel/layouts/StorefrontLayout';

export function TripDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getTrip } = useStore();
  const trip = getTrip(slug ?? '');

  if (!trip) {
    return (
      <div className="max-w-3xl mx-auto px-5 pt-32 pb-16 text-center">
        <p className="text-lg mb-4">Trip not found.</p>
        <button onClick={() => navigate('/travel/trips')} className="underline">Browse trips</button>
      </div>
    );
  }

  return (
    <div>
      <div className="relative h-[55vh] min-h-[380px]">
        <img src={trip.heroImage} alt={trip.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-5 sm:px-8 text-white">
          <p className="text-xs uppercase tracking-wider opacity-80 mb-2">{trip.region}</p>
          <h1 className="text-4xl sm:text-5xl mb-2" style={playfair}>{trip.name}</h1>
          <div className="flex items-center gap-1 text-sm"><Clock className="w-4 h-4" /> {trip.durationDays} days · {trip.difficulty}</div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <p className="text-lg max-w-2xl mb-8 opacity-80">{trip.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
            {trip.gallery.map((g, i) => <img key={i} src={g} alt="" className="w-full h-32 object-cover rounded-xl" />)}
          </div>

          <h2 className="text-2xl mb-5" style={playfair}>Highlights</h2>
          <div className="flex flex-wrap gap-x-8 gap-y-2 mb-12 text-sm">
            {trip.highlights.map((h) => (
              <span key={h} className="flex items-center gap-2"><Check className="w-4 h-4" style={{ color: TM.terracotta }} /> {h}</span>
            ))}
          </div>

          <h2 className="text-2xl mb-6" style={playfair}>Day by Day</h2>
          <div className="space-y-6">
            {trip.itinerary.map((d) => (
              <div key={d.day} className="flex gap-5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-white text-sm" style={{ backgroundColor: TM.forest }}>{d.day}</div>
                <div>
                  <p className="font-semibold mb-1">{d.title}</p>
                  <p className="text-sm opacity-70">{d.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="p-6 rounded-2xl border bg-white sticky top-28" style={{ borderColor: TM.line }}>
            <p className="text-sm opacity-60 mb-1">From</p>
            <p className="text-3xl font-bold mb-1">${trip.pricePerPerson.toLocaleString()}</p>
            <p className="text-xs opacity-60 mb-6">per person, land only</p>
            <button
              onClick={() => navigate(`/travel/book/${trip.slug}`)}
              className="w-full py-3.5 rounded-full text-sm font-semibold text-white"
              style={{ backgroundColor: TM.terracotta }}
            >
              Request to Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
