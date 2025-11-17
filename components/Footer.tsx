import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Column */}
          <div>
            <h3 className="text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-gray-300 hover:text-white transition-colors"
                  style={{ fontSize: '14px' }}
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-gray-300 hover:text-white transition-colors"
                  style={{ fontSize: '14px' }}
                >
                  Our Facility
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('clients')}
                  className="text-gray-300 hover:text-white transition-colors"
                  style={{ fontSize: '14px' }}
                >
                  Pop-Up Stores
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('clients')}
                  className="text-gray-300 hover:text-white transition-colors"
                  style={{ fontSize: '14px' }}
                >
                  Case Studies
                </button>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-white mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-300 hover:text-white transition-colors"
                  style={{ fontSize: '14px' }}
                >
                  Toy Wholesale
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-300 hover:text-white transition-colors"
                  style={{ fontSize: '14px' }}
                >
                  Custom & Industrial Printing
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-300 hover:text-white transition-colors"
                  style={{ fontSize: '14px' }}
                >
                  Sculptures & Mockups
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-300 hover:text-white transition-colors"
                  style={{ fontSize: '14px' }}
                >
                  Booth / Pop-up
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-1 text-[#363E92] flex-shrink-0" />
                <a
                  href="mailto:ezforge21@gmail.com"
                  className="text-gray-300 hover:text-white transition-colors"
                  style={{ fontSize: '14px' }}
                >
                  ezforge21@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-1 text-[#363E92] flex-shrink-0" />
                <a
                  href="tel:+60133603432"
                  className="text-gray-300 hover:text-white transition-colors"
                  style={{ fontSize: '14px' }}
                >
                  +60 13-360 3432
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 text-[#363E92] flex-shrink-0" />
                <span className="text-gray-300" style={{ fontSize: '14px' }}>
                  Sungai Long 43000 Kajang, Malaysia
                </span>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div>
            <h3 className="text-white mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/p/Ezforge-61558346716510/"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-[#363E92] flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/ezforge.3d/?hl=en"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-[#363E92] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://shopee.com.my/ezforge_malaysia?fbclid=PAZXh0bgNhZW0CMTEAAadh_OIWt1JeDYhVIXj1sAbGCphAJTSW8eZW7ksNojQ4TE6yNIc0xEoHeZfv7A_aem_uv4oNmG4WzUCdJVjOBHq1g&uls_trackid=54234c0i0022&utm_content=4LtgUo5khh6T2NPfD1fSkHYcCVwD"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-[#363E92] flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400" style={{ fontSize: '14px' }}>
            © 2025 EzForge. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button className="text-gray-400 hover:text-white transition-colors" style={{ fontSize: '14px' }}>
              Privacy Policy
            </button>
            <button className="text-gray-400 hover:text-white transition-colors" style={{ fontSize: '14px' }}>
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
