import { useRef, useEffect, useState } from "react";
import { useScrollAnimation, useCountUp } from "@/hooks/useScrollAnimation";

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

function StatCounter({ value, label, delay = 0 }: { value: string; label: string; delay?: number }) {
  const { ref, visible } = useScrollAnimation(0.3);

  const isPercent = value.includes("%");
  const isComma = value.includes(",");
  const numericPart = parseFloat(value.replace(/[^0-9.]/g, ""));
  const decimals = value.includes(".") ? value.split(".")[1]?.replace(/[^0-9]/g, "").length : 0;

  const counted = useCountUp(numericPart, 2000, visible);

  function formatValue(n: number) {
    if (isComma) return n.toLocaleString();
    if (decimals > 0) return n.toFixed(decimals);
    return n.toString();
  }

  return (
    <div
      ref={ref}
      className="text-center"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      <div className="text-4xl font-bold text-sky-500 mb-2">
        {visible ? formatValue(counted) : "0"}
        {isPercent ? "%" : ""}
      </div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  );
}

const whyChooseUs = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
      </svg>
    ),
    title: "Expert planning",
    description: "Our travel specialists have firsthand knowledge of every destination we offer",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
      </svg>
    ),
    title: "Personalized service",
    description: "Every itinerary is tailored to match your interests, budget, and travel style",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
      </svg>
    ),
    title: "Trusted by thousands",
    description: "Join over 12,000 satisfied travelers who have explored with us",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM6.262 6.072a8.25 8.25 0 1010.562-.766 4.5 4.5 0 01-1.318 1.357L14.25 7.5l.165.33a.809.809 0 01-1.086 1.085l-.604-.302a1.125 1.125 0 00-1.298.21l-.132.131c-.439.44-.439 1.152 0 1.591l.296.296c.256.257.622.374.98.314l1.17-.195c.323-.054.654.036.905.245l1.33 1.108c.32.267.46.694.358 1.1a8.7 8.7 0 01-2.288 4.04l-.723.724a1.125 1.125 0 01-1.298.21l-.153-.076a1.125 1.125 0 01-.622-1.006v-1.089c0-.298-.119-.585-.33-.796l-1.347-1.347a1.125 1.125 0 01-.21-1.298L9.75 12l-1.64-1.64a6 6 0 01-1.676-3.257l-.172-1.03z" clipRule="evenodd" />
      </svg>
    ),
    title: "Comprehensive coverage",
    description: "From iconic cities to hidden gems across the USA and Canada",
  },
];


export default function About() {
  const [heroVisible, setHeroVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="pt-14 min-h-screen bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
            }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Creating memories that last a lifetime
          </h1>
          <p
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s",
            }}
            className="text-gray-500 max-w-2xl mx-auto"
          >
            Since 2021, we have been helping travelers discover the beauty and wonder of North America
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          <StatCounter value="12,847" label="Happy travelers" delay={0} />
          <StatCounter value="47" label="Destinations" delay={100} />
          <StatCounter value="8" label="Years of experience" delay={200} />
          <StatCounter value="97.2%" label="Customer satisfaction" delay={300} />
        </div>

        {/* Story */}
        <FadeUp className="mb-14">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Our story</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed max-w-3xl">
            <p>
              Deltazfares was born from a simple belief: travel should be more than just visiting places. It should be about creating connections, discovering new perspectives, and building memories that enrich your life.
            </p>
            <p>
              Founded in 2021 by a team of passionate travelers, we started with a mission to make premium travel experiences accessible and personalized. What began as a small operation has grown into a trusted name in North American travel, serving thousands of happy travelers each year.
            </p>
            <p>
              Today, we continue to uphold our founding values: expert knowledge, personalized service, and a genuine commitment to making every journey extraordinary. Whether you are seeking adventure in the Grand Canyon, luxury in New York, or family fun at Niagara Falls, we are here to turn your travel dreams into reality.
            </p>
          </div>
        </FadeUp>

        {/* Why Choose Us */}
        <div className="mb-16">
          <FadeUp>
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Why choose Deltazfares</h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyChooseUs.map((item, i) => (
              <FadeUp key={item.title} delay={i * 100}>
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex gap-4 h-full">
                  <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-sky-500 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
