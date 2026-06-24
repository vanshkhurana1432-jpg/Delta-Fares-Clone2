import { Link } from "wouter";
import { MapPin, Calendar } from "lucide-react";

const usaDestinations = [
  {
    name: "New York",
    country: "USA",
    image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&auto=format&fit=crop",
    highlights: ["Statue of Liberty", "Times Square", "Central Park", "Broadway shows"],
    bestTime: "April to June, September to November",
  },
  {
    name: "Las Vegas",
    country: "USA",
    image: "https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=800&auto=format&fit=crop",
    highlights: ["The Strip", "Grand Canyon day trips", "World-class entertainment", "Luxury resorts"],
    bestTime: "March to May, September to November",
  },
  {
    name: "Miami",
    country: "USA",
    image: "https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?w=800&auto=format&fit=crop",
    highlights: ["South Beach", "Art Deco District", "Everglades National Park", "Cuban cuisine"],
    bestTime: "December to May",
  },
  {
    name: "Grand Canyon",
    country: "USA",
    image: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=800&auto=format&fit=crop",
    highlights: ["South Rim viewpoints", "Bright Angel Trail", "Helicopter tours", "Desert View Watchtower"],
    bestTime: "March to May, September to November",
  },
  {
    name: "San Francisco",
    country: "USA",
    image: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800&auto=format&fit=crop",
    highlights: ["Golden Gate Bridge", "Alcatraz Island", "Fisherman's Wharf", "Chinatown"],
    bestTime: "September to November",
  },
];

const canadaDestinations = [
  {
    name: "Niagara Falls",
    country: "Canada",
    image: "https://images.unsplash.com/photo-1609951651556-5334e2706168?w=800&auto=format&fit=crop",
    highlights: ["Maid of the Mist boat tour", "Butterfly Conservatory", "Clifton Hill attractions", "Niagara SkyWheel"],
    bestTime: "June to August",
  },
  {
    name: "Banff",
    country: "Canada",
    image: "https://images.unsplash.com/photo-1609541580434-74f0b09d3d9c?w=800&auto=format&fit=crop",
    highlights: ["Lake Louise", "Moraine Lake", "Banff Upper Hot Springs", "Johnston Canyon"],
    bestTime: "June to August, December to March",
  },
  {
    name: "Vancouver",
    country: "Canada",
    image: "https://images.unsplash.com/photo-1559511260-66a654ae982a?w=800&auto=format&fit=crop",
    highlights: ["Stanley Park", "Granville Island", "Capilano Suspension Bridge", "Whistler day trip"],
    bestTime: "June to September",
  },
];

function DestinationCard({ dest }: { dest: typeof usaDestinations[0] }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
      <div className="relative h-52">
        <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-sky-500" />
            <span className="font-semibold text-gray-900">{dest.name}</span>
          </div>
          <span className="text-xs text-gray-500 font-medium">{dest.country}</span>
        </div>
        <ul className="space-y-1 mb-4">
          {dest.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
              <span className="text-sky-400 mt-0.5">•</span>
              {h}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
          <Calendar className="w-3.5 h-3.5" />
          <span>Best time: {dest.bestTime}</span>
        </div>
        <Link
          href="/contact"
          className="block w-full text-center bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
}

export default function Destinations() {
  return (
    <div className="pt-14 min-h-screen bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore breathtaking destinations</h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            From iconic cities to natural wonders, discover the best of North America
          </p>
        </div>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">United States</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {usaDestinations.map((dest) => (
              <DestinationCard key={dest.name} dest={dest} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Canada</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {canadaDestinations.map((dest) => (
              <DestinationCard key={dest.name} dest={dest} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
