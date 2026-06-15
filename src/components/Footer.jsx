import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="hero-gradient text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link
              to="/"
              className="text-3xl font-serif font-bold text-blush-300 tracking-tight"
            >
              Girlie
            </Link>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Your destination for beautiful hair and beauty services. We help
              you feel like your most authentic self.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "Gallery", path: "/services" },
                { name: "Join Our Team", path: "/register" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-blush-300 text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>No 4 Vongo Street, Umueze</li>
              <li>Aba, Abia State</li>
              <li>
                <a
                  href="tel:+2347064764178"
                  className="hover:text-blush-300 transition-colors"
                >
                  07064764178
                </a>
              </li>
              <li>
                <a
                  href="mailto:girliebeauty@gmail.com"
                  className="hover:text-blush-300 transition-colors"
                >
                  girliebeauty@gmail.com
                </a>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="text-gray-400 hover:text-blush-300 transition-colors"
                aria-label="Facebook"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blush-300 transition-colors"
                aria-label="Instagram"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.11 2.525c.636-.247 1.363-.416 2.427-.465C8.88 2.013 9.235 2 11.67 2h.645zm-.022 1.803h-.51c-2.362 0-2.659.01-3.585.052-.965.044-1.49.205-1.84.34-.43.167-.728.34-1.003.606-.275.266-.44.562-.607 1.003-.136.35-.296.875-.34 1.84-.043.926-.053 1.223-.053 3.585v.51c0 2.362.01 2.659.053 3.585.044.965.204 1.49.34 1.84.168.43.34.728.607 1.003.266.275.562.44 1.003.607.35.136.875.296 1.84.34.926.043 1.223.053 3.585.053h.51c2.362 0 2.659-.01 3.585-.053.965-.044 1.49-.204 1.84-.34.43-.168.728-.34 1.003-.607.275-.266.44-.562.607-1.003.136-.35.296-.875.34-1.84.043-.926.053-1.223.053-3.585v-.51c0-2.362-.01-2.659-.053-3.585-.044-.965-.204-1.49-.34-1.84-.168-.43-.34-.728-.607-1.003-.266-.275-.562-.44-1.003-.607-.35-.136-.875-.296-1.84-.34-.926-.043-1.223-.053-3.585-.053zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blush-300 transition-colors"
                aria-label="Pinterest"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.087-.79-.166-2.004.035-2.868.183-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.776 0 3.143-1.873 3.143-4.576 0-2.394-1.72-4.066-4.177-4.066-2.845 0-4.515 2.134-4.515 4.34 0 .86.33 1.78.744 2.282a.3.3 0 01.07.286c-.076.316-.245.996-.278 1.135-.044.183-.146.222-.335.134-1.25-.58-2.03-2.405-2.03-3.872 0-3.15 2.29-6.045 6.6-6.045 3.464 0 6.157 2.47 6.157 5.772 0 3.445-2.172 6.22-5.186 6.22-1.012 0-1.964-.527-2.29-1.15l-.623 2.376c-.226.87-.835 1.958-1.243 2.622.935.288 1.928.445 2.956.445 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blush-300 transition-colors"
                aria-label="Twitter"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} Girlie Beauty Lounge. 123 Beauty
            St. Your City, ON L4N 8X1. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
