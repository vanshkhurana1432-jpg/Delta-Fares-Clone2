const stats = [
  { value: "12,847", label: "Happy travelers" },
  { value: "47", label: "Destinations" },
  { value: "8", label: "Years of experience" },
  { value: "97.2%", label: "Customer satisfaction" },
];

const whyChooseUs = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
      </svg>
    ),
    title: "Passion for Travel",
    description: "Our team is made up of passionate travelers who live and breathe exploration. We bring that passion to every itinerary we craft.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813A3.75 3.75 0 007.466 7.89l.813-2.846A.75.75 0 019 4.5z" clipRule="evenodd" />
      </svg>
    ),
    title: "Local Expertise",
    description: "We have deep relationships with local guides and operators across North America, ensuring you get authentic, insider experiences.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
      </svg>
    ),
    title: "Best Value",
    description: "We negotiate the best rates with hotels, airlines, and tour operators so you can enjoy premium experiences without premium prices.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
      </svg>
    ),
    title: "Dedicated Support",
    description: "From the moment you book until you're back home, our team is available around the clock to ensure your trip goes smoothly.",
  },
];

const teamMembers = [
  {
    name: "Sarah Mitchell",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop",
    bio: "With 15 years of travel industry experience, Sarah founded Deltazfares to make premium North American travel accessible to everyone.",
  },
  {
    name: "James Chen",
    role: "Head of Operations",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
    bio: "James ensures every trip runs like clockwork, coordinating with our network of partners across the USA and Canada.",
  },
  {
    name: "Maria Rodriguez",
    role: "Lead Travel Consultant",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop",
    bio: "Maria has visited all 47 destinations in our catalog and brings firsthand expertise to every itinerary she designs.",
  },
];

export default function About() {
  return (
    <div className="pt-14 min-h-screen bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Creating memories that last a lifetime
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Since 2021, we have been helping travelers discover the beauty and wonder of North America
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold text-sky-500 mb-2">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Story */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 mb-14">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Our story</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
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
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Why choose Deltazfares</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex gap-4">
                <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-sky-500 flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Meet our team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <img src={member.image} alt={member.name} className="w-full h-48 object-cover object-top" />
                <div className="p-5">
                  <h3 className="font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-sky-500 mb-3">{member.role}</p>
                  <p className="text-sm text-gray-500">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
