import { useEffect, useState } from "react";
import { Link } from "wouter";
import { MapPin, Clock, Quote, Star } from "lucide-react";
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

const featuredPackages = [
  {
    id: 1,
    name: "Grand Canyon Explorer",
    destination: "Arizona, USA",
    duration: "5 days",
    price: "$1,247",
    image: "https://images.unsplash.com/photo-1690851812350-1ee6a3fc346c?w=800&auto=format&fit=crop",
    highlights: ["South Rim tours", "Helicopter ride", "Hiking trails"],
  },
  {
    id: 2,
    name: "Niagara Falls Experience",
    destination: "Ontario, Canada",
    duration: "3 days",
    price: "$847",
    image: "https://images.unsplash.com/photo-1610225059763-d779a7aa544d?w=800&auto=format&fit=crop",
    highlights: ["Boat tour", "Cave exploration", "Wine tasting"],
  },
  {
    id: 3,
    name: "New York City Lights",
    destination: "New York, USA",
    duration: "4 days",
    price: "$1,089",
    image: "https://images.unsplash.com/photo-1672831199889-8ac0f7a07f63?w=800&auto=format&fit=crop",
    highlights: ["Broadway show", "Museum tours", "Central Park"],
  },
];

const testimonials = [
  {
    id: 1,
    name: "Maya Chen",
    location: "San Francisco, CA",
    rating: 5,
    text: "Deltazfares made our family trip to Niagara Falls unforgettable. The itinerary was perfectly planned, and every detail was taken care of. Highly recommend their services!",
  },
  {
    id: 2,
    name: "Raj Patel",
    location: "Austin, TX",
    rating: 5,
    text: "Exceptional service from start to finish. The Grand Canyon package exceeded all expectations. The guides were knowledgeable and the accommodations were top-notch.",
  },
  {
    id: 3,
    name: "Lucia Torres",
    location: "Miami, FL",
    rating: 5,
    text: "Best travel agency we have worked with. They customized our Vancouver trip to match our interests perfectly. Will definitely book with them again for our next adventure.",
  },
  {
    id: 4,
    name: "Kwame Asante",
    location: "Chicago, IL",
    rating: 5,
    text: "Professional, responsive, and genuinely care about creating memorable experiences. Our New York trip was seamless thanks to their attention to detail.",
  },
];

export default function Home() {
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="pt-14">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1624864005286-87dd57af16f3?w=1600&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(40px)",
              transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
            }}
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
          >
            Discover your next adventure across North America
          </h1>
          <p
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.8s ease 0.35s, transform 0.8s ease 0.35s",
            }}
            className="text-lg md:text-xl text-white/90 mb-10 max-w-xl mx-auto"
          >
            Expert-curated travel experiences to the most breathtaking destinations in the USA and Canada
          </p>
          <div
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.8s ease 0.55s, transform 0.8s ease 0.55s",
            }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-medium px-6 py-3 rounded-lg transition-colors"
            >
              Explore Destinations
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
              </svg>
            </Link>
            <Link
              href="/packages"
              className="inline-flex items-center bg-white/20 hover:bg-white/30 border border-white/50 text-white font-medium px-6 py-3 rounded-lg transition-colors"
            >
              View Packages
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="bg-stone-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured travel packages</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Handpicked experiences designed to create lasting memories
            </p>
          </FadeUp>

          {/* Top 2 cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {featuredPackages.slice(0, 2).map((pkg, i) => (
              <FadeUp key={pkg.id} delay={i * 100}>
                <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                    <div className="flex items-center gap-4 mb-3 text-sm">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{pkg.destination}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{pkg.duration}</span>
                      </div>
                    </div>
                    <ul className="space-y-1 mb-4">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="text-sm text-slate-200 flex items-center gap-2">
                          <span className="text-sky-400">•</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">{pkg.price}</span>
                      <Link
                        href="/packages"
                        className="bg-white/20 hover:bg-white/30 border border-white/40 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Bottom wide card */}
          <FadeUp delay={200}>
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="aspect-[21/9] overflow-hidden">
                <img
                  src={featuredPackages[2].image}
                  alt={featuredPackages[2].name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent" />
              <div className="absolute inset-0 flex items-center">
                <div className="p-8 text-white max-w-2xl">
                  <h3 className="text-3xl font-bold mb-3">{featuredPackages[2].name}</h3>
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{featuredPackages[2].destination}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPackages[2].duration}</span>
                    </div>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {featuredPackages[2].highlights.map((h) => (
                      <li key={h} className="text-base text-slate-200 flex items-center gap-2">
                        <span className="text-sky-400">•</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-4">
                    <span className="text-3xl font-bold">{featuredPackages[2].price}</span>
                    <Link
                      href="/packages"
                      className="bg-white/20 hover:bg-white/30 border border-white/40 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>

          <FadeUp className="text-center mt-10">
            <Link
              href="/packages"
              className="inline-block border border-sky-500 text-sky-500 hover:bg-sky-500 hover:text-white font-medium px-8 py-2.5 rounded-lg transition-colors"
            >
              View All Packages
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What our travelers say</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Real experiences from real travelers who trusted us with their adventures
            </p>
          </FadeUp>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={t.name} className="break-inside-avoid mb-6">
                <div className="bg-gray-100 rounded-xl p-6 relative">
                  <Quote className="w-8 h-8 text-sky-500/20 absolute top-4 right-4" />
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed mb-4">{t.text}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center font-semibold text-sky-500 flex-shrink-0">
                      {t.name.split(" ").map((n: string) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <FadeUp>
        <section className="bg-sky-500 py-16 px-6 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to start your journey?</h2>
          <p className="text-white/90 mb-8 max-w-md mx-auto">
            Let us help you plan the perfect trip to your dream destination
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-sky-600 font-semibold px-8 py-3 rounded-lg hover:bg-sky-50 transition-colors"
          >
            Get in Touch
          </Link>
        </section>
      </FadeUp>
    </div>
  );
}
