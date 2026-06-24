import { useEffect, useState, useRef } from "react";
import { Link } from "wouter";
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

const features = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path fillRule="evenodd" d="M8.161 2.58a1.875 1.875 0 011.678 0l4.993 2.498c.106.052.23.052.336 0l3.869-1.935A1.875 1.875 0 0121.75 4.82v12.485c0 .71-.401 1.36-1.037 1.677l-4.875 2.437a1.875 1.875 0 01-1.676 0l-4.994-2.497a.375.375 0 00-.336 0l-3.868 1.935A1.875 1.875 0 012.25 19.18V6.695c0-.71.401-1.36 1.036-1.677l4.875-2.437zM9 6a.75.75 0 01.75.75V15a.75.75 0 01-1.5 0V6.75A.75.75 0 019 6zm6.75 3a.75.75 0 00-1.5 0v8.25a.75.75 0 001.5 0V9z" clipRule="evenodd" />
      </svg>
    ),
    title: "Expert-Curated Routes",
    description: "Every itinerary is crafted by seasoned travel experts who know North America inside and out.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
      </svg>
    ),
    title: "Safe & Secure Travel",
    description: "Your safety is our priority. We ensure all experiences meet the highest safety standards.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643 4.875 4.875 0 00-6.957-4.611 8.586 8.586 0 011.71 5.157v.003z" />
      </svg>
    ),
    title: "Personalized Experience",
    description: "Every trip is tailored to your preferences, budget, and travel style.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
      </svg>
    ),
    title: "24/7 Support",
    description: "Our travel experts are available around the clock to assist you before, during, and after your trip.",
  },
];

const popularDestinations = [
  {
    name: "New York",
    country: "USA",
    image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&auto=format&fit=crop",
    description: "The city that never sleeps",
  },
  {
    name: "Banff",
    country: "Canada",
    image: "https://images.unsplash.com/photo-1609541580434-74f0b09d3d9c?w=800&auto=format&fit=crop",
    description: "Rocky Mountain paradise",
  },
  {
    name: "Las Vegas",
    country: "USA",
    image: "https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=800&auto=format&fit=crop",
    description: "Entertainment capital of the world",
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
            "url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1600&auto=format&fit=crop')",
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

      {/* Features Section */}
      <section className="bg-stone-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why travel with Deltazfares</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              We combine local expertise with personalized service to give you the trip of a lifetime
            </p>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <FadeUp key={f.title} delay={i * 100}>
                <div className="text-center">
                  <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-sky-500 mx-auto mb-4">
                    {f.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500">{f.description}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Popular destinations</h2>
              <p className="text-gray-500">Top-rated spots across North America</p>
            </div>
            <Link href="/destinations" className="text-sky-500 hover:text-sky-600 text-sm font-medium">
              View all →
            </Link>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularDestinations.map((dest, i) => (
              <FadeUp key={dest.name} delay={i * 120}>
                <div className="group rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 bg-white/90 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
                      {dest.country}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900">{dest.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{dest.description}</p>
                    <Link href="/destinations" className="mt-3 inline-block text-sm text-sky-500 hover:text-sky-600 font-medium">
                      Learn More
                    </Link>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <FadeUp>
        <section className="bg-sky-500 py-16 px-6 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to plan your trip?</h2>
          <p className="text-white/90 mb-8 max-w-md mx-auto">
            Get in touch with our travel experts today and start building your perfect itinerary.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-sky-600 font-semibold px-8 py-3 rounded-lg hover:bg-sky-50 transition-colors"
          >
            Contact Us
          </Link>
        </section>
      </FadeUp>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-sky-500 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
              </svg>
            </div>
            <span className="text-white font-semibold">Deltazfares</span>
          </div>
          <p className="text-sm">© 2024 Deltazfares. All rights reserved.</p>
          <div className="flex gap-4 text-sm">
            <Link href="/destinations" className="hover:text-white transition-colors">Destinations</Link>
            <Link href="/packages" className="hover:text-white transition-colors">Packages</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
