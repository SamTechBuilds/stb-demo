import { useParams, useNavigate } from 'react-router-dom';
import { Star, Check } from 'lucide-react';
import { useStore } from '@/demos/hospitality/hooks/useStore';
import { STY, fraunces } from '@/demos/hospitality/layouts/StorefrontLayout';

export function HotelDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getHotel } = useStore();
  const hotel = getHotel(slug ?? '');

  if (!hotel) {
    return (
      <div className="max-w-3xl mx-auto px-5 pt-32 pb-16 text-center">
        <p className="text-lg mb-4">Hotel not found.</p>
        <button onClick={() => navigate('/hospitality/hotels')} className="underline">Browse hotels</button>
      </div>
    );
  }

  return (
    <div>
      <div className="relative h-[55vh] min-h-[380px]">
        <img src={hotel.heroImage} alt={hotel.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-5 sm:px-8 text-white">
          <p className="text-xs uppercase tracking-wider opacity-80 mb-2">{hotel.location}, {hotel.country}</p>
          <h1 className="text-4xl sm:text-5xl mb-2" style={fraunces}>{hotel.name}</h1>
          <div className="flex items-center gap-1 text-sm"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {hotel.rating}</div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <p className="text-lg max-w-2xl mb-8 opacity-80">{hotel.description}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-14">
          {hotel.gallery.map((g, i) => <img key={i} src={g} alt="" className="w-full h-36 object-cover rounded-xl" />)}
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-2 mb-14 text-sm">
          {hotel.amenities.map((a) => (
            <span key={a} className="flex items-center gap-2"><Check className="w-4 h-4" style={{ color: STY.gold }} /> {a}</span>
          ))}
        </div>

        <h2 className="text-2xl mb-6" style={fraunces}>Rooms &amp; Suites</h2>
        <div className="space-y-6">
          {hotel.rooms.map((r) => (
            <div key={r.id} className="flex flex-col sm:flex-row gap-5 p-5 rounded-2xl border bg-white" style={{ borderColor: STY.line }}>
              <img src={r.image} alt={r.name} className="w-full sm:w-56 h-40 object-cover rounded-xl shrink-0" />
              <div className="flex-1">
                <p className="text-lg" style={fraunces}>{r.name}</p>
                <p className="text-sm opacity-70 mb-2">{r.description}</p>
                <p className="text-xs opacity-60 mb-3">{r.size} · Up to {r.maxGuests} guests</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">${r.pricePerNight}<span className="text-sm font-normal opacity-60"> / night</span></span>
                  <button
                    onClick={() => navigate(`/hospitality/book/${hotel.slug}/${r.id}`)}
                    className="px-5 py-2.5 rounded-full text-sm font-semibold text-white"
                    style={{ backgroundColor: STY.ink }}
                  >
                    Book this room
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
