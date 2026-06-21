import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Funiro.</h3>
            <p className="text-gray-dark text-sm leading-relaxed">
              400 University Drive Suite 200 Coral Gables,<br />
              FL 33134 USA
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-gray mb-6 font-medium">Links</h4>
            <ul className="space-y-4">
              {['Home', 'Shop', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <Link
                    to={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                    className="text-dark hover:text-primary transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-gray mb-6 font-medium">Help</h4>
            <ul className="space-y-4">
              {['Payment Options', 'Returns', 'Privacy Policies'].map((link) => (
                <li key={link}>
                  <Link to="#" className="text-dark hover:text-primary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-gray mb-6 font-medium">Newsletter</h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="flex-1 border-b border-gray pb-2 focus:outline-none focus:border-primary text-sm"
              />
              <button className="text-dark font-medium border-b border-dark pb-2 hover:text-primary hover:border-primary transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        <div className="border-t pt-8">
          <p className="text-sm text-gray-dark">
            2023 furniro. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;