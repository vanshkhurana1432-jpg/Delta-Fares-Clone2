import { useEffect, useState } from "react";
import { Link } from "wouter";
import { MapPin, Calendar } from "lucide-react";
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

const usaDestinations = [
  {
    name: "New York",
    country: "USA",
    image: "https://images.unsplash.com/photo-1672831199889-8ac0f7a07f63?w=800&auto=format&fit=crop",
    highlights: ["Statue of Liberty", "Times Square", "Central Park", "Broadway shows"],
    bestTime: "April to June, September to November",
  },
  {
    name: "Las Vegas",
    country: "USA",
    image: "https://images.unsplash.com/photo-1478653875445-f6fec606a37e?w=800&auto=format&fit=crop",
    highlights: ["The Strip", "Grand Canyon day trips", "World-class entertainment", "Luxury resorts"],
    bestTime: "March to May, September to November",
  },
  {
    name: "Miami",
    country: "USA",
    image: "https://images.unsplash.com/photo-1593791245080-dfd667d720cc?w=800&auto=format&fit=crop",
    highlights: ["South Beach", "Art Deco District", "Everglades National Park", "Cuban cuisine"],
    bestTime: "December to May",
  },
  {
    name: "California",
    country: "USA",
    image: "https://images.unsplash.com/photo-1596363263365-4eb8f8c315b0?w=800&auto=format&fit=crop",
    highlights: ["Golden Gate Bridge", "Hollywood", "Yosemite National Park", "Pacific Coast Highway"],
    bestTime: "March to May, September to November",
  },
  {
    name: "Grand Canyon",
    country: "USA",
    image: "https://images.unsplash.com/photo-1690851812350-1ee6a3fc346c?w=800&auto=format&fit=crop",
    highlights: ["South Rim views", "Hiking trails", "Helicopter tours", "Sunrise viewpoints"],
    bestTime: "March to May, September to November",
  },
];

const canadaDestinations = [
  {
    name: "Niagara Falls",
    country: "Canada",
    image: "https://images.unsplash.com/photo-1610225059763-d779a7aa544d?w=800&auto=format&fit=crop",
    highlights: ["Maid of the Mist boat tour", "Cave of the Winds", "Niagara-on-the-Lake", "Wine country"],
    bestTime: "June to August",
  },
  {
    name: "Banff",
    country: "Canada",
    image: "https://images.unsplash.com/photo-1478653875445-f6fec606a37e?w=800&auto=format&fit=crop",
    highlights: ["Lake Louise", "Moraine Lake", "Banff Gondola", "Hot springs"],
    bestTime: "June to August, December to March",
  },
  {
    name: "Vancouver",
    country: "Canada",
    image: "https://images.unsplash.com/photo-1593791245080-dfd667d720cc?w=800&auto=format&fit=crop",
    highlights: ["Stanley Park", "Granville Island", "Capilano Suspension Bridge", "Grouse Mountain"],
    bestTime: "March to May, September to November",
  },
  {
    name: "Toronto",
    country: "Canada",
    image: "https://images.unsplash.com/photo-1596363263365-4eb8f8c315b0?w=800&auto=format&fit=crop",
    highlights: ["CN Tower", "Royal Ontario Museum", "Distillery District", "Toronto Islands"],
    bestTime: "April to October",
  },
];

function DestinationCard({ dest, delay = 0 }: { dest: typeof usaDestinations[0]; delay?: number }) {
  const { ref, visible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
      className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={dest.image}
          alt={dest.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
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
            Explore breathtaking destinations
          </h1>
          <p
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s",
            }}
            className="text-gray-500 max-w-xl mx-auto"
          >
            From iconic cities to natural wonders, discover the best of North America
          </p>
        </div>

        <section className="mb-14">
          <FadeUp>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">United States</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {usaDestinations.map((dest, i) => (
              <DestinationCard key={dest.name} dest={dest} delay={i * 80} />
            ))}
          </div>
        </section>

        <section>
          <FadeUp>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Canada</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {canadaDestinations.map((dest, i) => (
              <DestinationCard key={dest.name} dest={dest} delay={i * 80} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
