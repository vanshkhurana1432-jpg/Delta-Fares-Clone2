import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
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

const destinations = [
  "New York",
  "Las Vegas",
  "Miami",
  "Grand Canyon",
  "San Francisco",
  "Niagara Falls",
  "Banff",
  "Vancouver",
  "California Coastal Drive",
  "Other",
];

export default function Contact() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    destination: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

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
            Let's plan your next adventure
          </h1>
          <p
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s",
            }}
            className="text-gray-500 max-w-xl mx-auto"
          >
            Get in touch with our travel experts to start creating your perfect itinerary
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <FadeUp className="lg:col-span-3" delay={100}>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 h-full">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-sky-500">
                      <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h2>
                  <p className="text-gray-500 mb-6">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ fullName: "", email: "", phone: "", destination: "", message: "" }); }}
                    className="text-sky-500 hover:text-sky-600 font-medium text-sm"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Send us a message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                      <input
                        type="text"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-shadow"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-shadow"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-shadow"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Destination Interest</label>
                      <select
                        name="destination"
                        value={form.destination}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent appearance-none bg-white transition-shadow"
                      >
                        <option value="">Select a destination</option>
                        {destinations.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your travel plans..."
                        rows={5}
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent resize-none transition-shadow"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-sky-500 hover:bg-sky-600 active:bg-sky-700 text-white font-medium py-3 rounded-lg transition-colors"
                    >
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </FadeUp>

          {/* Info Column */}
          <div className="lg:col-span-2 space-y-4">
            <FadeUp delay={0}>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Contact information</h2>
            </FadeUp>

            {[
              { icon: <Mail className="w-5 h-5" />, title: "Email", body: "deltaz.fares@gmail.com", delay: 50 },
              { icon: <Phone className="w-5 h-5" />, title: "Phone", body: "+1 888-400-7154", delay: 100 },
              { icon: <MapPin className="w-5 h-5" />, title: "Service areas", body: "USA & Canada", delay: 150 },
            ].map((item) => (
              <FadeUp key={item.title} delay={item.delay}>
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-start gap-4">
                  <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center text-sky-500 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                    <p className="text-sm text-gray-500">{item.body}</p>
                  </div>
                </div>
              </FadeUp>
            ))}

            <FadeUp delay={200}>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-start gap-4">
                <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center text-sky-500 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Business hours</p>
                  <p className="text-sm text-gray-500">Monday – Friday: 9:00 AM – 6:00 PM EST</p>
                  <p className="text-sm text-gray-500">Saturday: 10:00 AM – 4:00 PM EST</p>
                  <p className="text-sm text-gray-500">Sunday: Closed</p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={250}>
              <div className="bg-sky-50 border border-sky-100 rounded-xl p-5">
                <h3 className="text-sm font-bold text-gray-900 mb-2">Quick response guarantee</h3>
                <p className="text-sm text-gray-500">
                  We typically respond to all inquiries within 24 hours during business days. For urgent travel needs, please call us directly.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={300}>
              <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
                <div className="bg-sky-50 h-36 flex flex-col items-center justify-center gap-2">
                  <MapPin className="w-8 h-8 text-sky-500" />
                  <p className="text-sm font-semibold text-gray-700">Service Coverage Map</p>
                  <p className="text-xs text-gray-400">USA & Canada</p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </div>
  );
}
