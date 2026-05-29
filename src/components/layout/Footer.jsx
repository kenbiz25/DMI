import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ExternalLink, Linkedin } from 'lucide-react';

const DMI_LOGO = "/dmi_logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#0a2d45] text-white/80">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={DMI_LOGO} alt="DMI" className="h-12 w-12 object-contain bg-white rounded-full p-0.5" />
              <div>
                <h3 className="text-white font-bold text-sm">DMI CENTRE</h3>
                <p className="text-[10px] text-white/50">Kenya Diabetes Management<br/>& Information Centre</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              DMI Centre provides services to people and children with diabetes, their caregivers, healthcare providers, and the general public. Est. 1999.
            </p>
            <a
              href="https://www.linkedin.com/company/kdmi-centre/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-[#2596be] hover:text-white text-xs font-medium transition-colors"
            >
              <Linkedin className="w-4 h-4" /> Follow us on LinkedIn
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', path: '/AboutUs' },
                { label: 'About Diabetes', path: '/AboutDiabetes' },
                { label: 'Projects', path: '/Projects' },
                { label: 'Activities & Events', path: '/Activities' },
                { label: 'Opportunities', path: '/Opportunities' },
                { label: 'Contact Us', path: '/Contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm hover:text-[#2596be] transition-colors flex items-center gap-1.5">
                    <ExternalLink className="w-3 h-3" /> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-[#2596be] shrink-0" />
                Jadala Place, 2nd Floor, Ngong Lane, off Ngong Road, Nairobi, Kenya
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Phone className="w-4 h-4 text-[#2596be] shrink-0" />
                <a href="tel:+254722755828" className="hover:text-white transition-colors">+254 722 755 828</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Mail className="w-4 h-4 text-[#2596be] shrink-0" />
                <a href="mailto:info@dmi.or.ke" className="hover:text-white transition-colors">info@dmi.or.ke</a>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <Clock className="w-4 h-4 mt-0.5 text-[#2596be] shrink-0" />
                Mon – Fri: 8:00 AM – 4:00 PM
              </li>
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Our Partners</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>World Diabetes Foundation</li>
              <li>Novo Nordisk</li>
              <li>Ministry of Health, Kenya</li>
              <li>Safaricom Foundation</li>
              <li>NCDAK</li>
              <li>AIHD</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap justify-between items-center gap-2 text-xs text-white/40">
          <span>© 2025 DMI Centre – Kenya Diabetes Management and Information Centre. All rights reserved.</span>
          <span>Committed to a diabetes-free Kenya</span>
        </div>
      </div>
    </footer>
  );
}
