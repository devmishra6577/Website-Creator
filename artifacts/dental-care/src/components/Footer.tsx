import React from "react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-900 pt-16 pb-8 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-8 w-8 text-primary"
              >
                <path d="M10 21c-2.2 0-4-1.8-4-4v-3c0-2.2-1.8-4-4-4V8c0-2.2 1.8-4 4-4h12c2.2 0 4 1.8 4 4v2c-2.2 0-4 1.8-4 4v3c0 2.2-1.8 4-4 4h-4z" />
                <path d="M12 12v3" />
                <path d="M8 12v3" />
                <path d="M16 12v3" />
              </svg>
              <span className="text-xl font-bold tracking-tight">
                Dental Care <span className="text-primary">Centre</span>
              </span>
            </div>
            <p className="text-slate-400 mb-6 max-w-xs">
              Providing exceptional dental care to families in Rudrapur with a focus on comfort, quality, and long-lasting smiles.
            </p>
            <p className="text-sm font-medium text-slate-300 italic border-l-2 border-primary pl-3">
              "Your Smile, Our Priority."
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" onClick={(e) => scrollToSection(e, "#home")} className="text-slate-400 hover:text-primary transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => scrollToSection(e, "#about")} className="text-slate-400 hover:text-primary transition-colors">About Us</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => scrollToSection(e, "#services")} className="text-slate-400 hover:text-primary transition-colors">Our Services</a>
              </li>
              <li>
                <a href="#appointment" onClick={(e) => scrollToSection(e, "#appointment")} className="text-slate-400 hover:text-primary transition-colors">Book Appointment</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-slate-400">
              <li>Teeth Cleaning</li>
              <li>Root Canal Treatment</li>
              <li>Dental Implants</li>
              <li>Braces & Aligners</li>
              <li>Teeth Whitening</li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-lg font-bold mb-6">Connect With Us</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors" aria-label="Twitter">
                <FaXTwitter />
              </a>
            </div>
            <div>
              <p className="text-slate-400 mb-1">Emergency Call:</p>
              <a href="tel:+918272070801" className="text-xl font-bold text-primary hover:underline">+91 82720 70801</a>
            </div>
          </div>
          
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>&copy; {currentYear} Dental Care Centre. All rights reserved.</p>
          <p>Made with care for your smile.</p>
        </div>
      </div>
    </footer>
  );
}
