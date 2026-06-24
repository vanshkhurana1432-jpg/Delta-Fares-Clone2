import { useLocation, Link } from "wouter";
import { Plane } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 h-16 flex items-center px-6">
      <Link href="/" className="flex items-center gap-2 flex-shrink-0 font-bold text-xl">
        <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center text-white flex-shrink-0">
          <Plane className="w-5 h-5" />
        </div>
        <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
          Deltazfares
        </span>
      </Link>

      <div className="flex items-center gap-1 mx-auto">
        {navLinks.map((link) => {
          const isActive = location === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "text-sky-500 bg-sky-500/10"
                  : "text-gray-600 hover:text-sky-500 hover:bg-gray-50"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      <Link
        href="/contact"
        className="ml-auto flex-shrink-0 bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
      >
        Book Now
      </Link>
    </nav>
  );
}
