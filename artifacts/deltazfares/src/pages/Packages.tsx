import { useEffect, useState } from "react";
import { Link } from "wouter";
import { MapPin, Clock, DollarSign } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

type PackageType = "Adventure" | "Luxury" | "Family" | "Cultural";

const packages: {
  name: string;
  location: string;
  type: PackageType;
  days: number;
  price: number;
  itinerary: string[];
}[] = [
  {
    name: "Grand Canyon Adventure",
    location: "Arizona, USA",
    type: "Adventure",
    days: 5,
    price: 1247,
    itinerary: [
      "Arrival and South Rim exploration",
      "Hiking Bright Angel Trail",
      "Helicopter tour over the canyon",
      "Sunset at Mather Point",
      "Visit to Desert View Watchtower",
    ],
  },
  {
    name: "New York Luxury Experience",
    location: "New York, USA",
    type: "Luxury",
    days: 4,
    price: 1847,
    itinerary: [
      "Five-star hotel accommodation",
      "Private Broadway show tickets",
      "Fine dining at Michelin-starred restaurants",
      "Helicopter tour of Manhattan",
      "Personal shopping experience",
    ],
  },
  {
    name: "Niagara Falls Family Fun",
    location: "Ontario, Canada",
    type: "Family",
    days: 3,
    price: 847,
    itinerary: [
      "Maid of the Mist boat tour",
      "Butterfly Conservatory visit",
      "Clifton Hill attractions",
      "Niagara SkyWheel ride",
      "Family-friendly dining experiences",
    ],
  },
  {
    name: "California Coastal Drive",
    location: "California, USA",
    type: "Adventure",
    days: 7,
    price: 2189,
    itinerary: [
      "San Francisco Golden Gate Bridge",
      "Big Sur scenic drive",
      "Monterey Bay Aquarium",
      "Santa Barbara wine tasting",
      "Los Angeles highlights",
      "Santa Monica Pier visit",
      "Hollywood studio tour",
    ],
  },
  {
    name: "Banff Mountain Retreat",
    location: "Alberta, Canada",
    type: "Luxury",
    days: 5,
    price: 1647,
    itinerary: [
      "Lake Louise canoeing",
      "Moraine Lake sunrise",
      "Banff Upper Hot Springs",
      "Gondola ride to Sulphur Mountain",
      "Johnston Canyon hike",
    ],
  },
  {
    name: "Miami Cultural Journey",
    location: "Florida, USA",
    type: "Cultural",
    days: 4,
    price: 1147,
    itinerary: [
      "Art Deco District walking tour",
      "Little Havana Cuban experience",
      "Wynwood Walls street art",
      "Vizcaya Museum and Gardens",
      "Everglades airboat tour",
    ],
  },
];

const typeColors: Record<PackageType, { bg: string; text: string }> = {
  Adventure: { bg: "bg-orange-100", text: "text-orange-600" },
  Luxury: { bg: "bg-purple-100", text: "text-purple-600" },
  Family: { bg: "bg-green-100", text: "text-green-600" },
  Cultural: { bg: "bg-blue-100", text: "text-blue-600" },
};

function PackageCard({ pkg, delay = 0 }: { pkg: typeof packages[0]; delay?: number }) {
  const { ref, visible } = useScrollAnimation();
  const colors = typeColors[pkg.type];

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
      className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-gray-900 text-lg">{pkg.name}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <MapPin className="w-3.5 h-3.5 text-sky-500" />
            <span className="text-sm text-gray-500">{pkg.location}</span>
          </div>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colors.bg} ${colors.text}`}>
          {pkg.type}
        </span>
      </div>

      <div className="flex items-center gap-6 mb-5 mt-4">
        <div className="flex items-center gap-1.5 text-gray-600">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{pkg.days} days</span>
        </div>
        <div className="flex items-center gap-1">
          <DollarSign className="w-4 h-4 text-gray-400" />
          <span className="text-xl font-bold text-gray-900">${pkg.price.toLocaleString()}</span>
        </div>
      </div>

      <div className="mb-5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Itinerary Highlights:</p>
        <ol className="space-y-1.5">
          {pkg.itinerary.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-sky-500 font-semibold flex-shrink-0 w-4">{i + 1}.</span>
              {item}
            </li>
          ))}
        </ol>
      </div>

      <Link
        href="/contact"
        className="block w-full text-center bg-sky-500 hover:bg-sky-600 text-white font-medium py-2.5 rounded-lg transition-colors"
      >
        Book Now
      </Link>
    </div>
  );
}

export default function Packages() {
  const [heroVisible, setHeroVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="pt-14 min-h-screen bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-14">
          <h1
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
            }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Curated travel packages
          </h1>
          <p
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s",
            }}
            className="text-gray-500 max-w-xl mx-auto"
          >
            Expertly designed itineraries for adventure, luxury, family fun, and cultural exploration
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.name} pkg={pkg} delay={(i % 3) * 100} />
          ))}
        </div>
      </div>
    </div>
  );
}
