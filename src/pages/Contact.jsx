import { useState } from "react";
import toast from "react-hot-toast";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", email: "", phone: "", message: "" });
      toast.success("Message sent! We'll get back to you soon.");
    }, 1000);
  };

  return (
    <div>
      <section className="relative hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-light text-sm tracking-[0.3em] uppercase mb-4">
            Get In Touch
          </p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">
            Contact Us
          </h1>
          <p className="text-gray-300 mt-4 max-w-xl mx-auto">
            We'd love to hear from you. Reach out for bookings, inquiries, or
            just to say hello.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-serif font-bold text-charcoal mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blush-500 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blush-500 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Your Phone"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blush-500 focus:border-transparent text-sm"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blush-500 focus:border-transparent text-sm resize-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-blush-600 text-white py-3 rounded-xl font-semibold hover:bg-blush-700 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-bold text-charcoal mb-6">
                  Visit Us
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <p className="font-semibold text-charcoal">Address</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm mt-1">
                        No 4 Vongo Street, Umueze
                        <br />
                        Aba, Abia State
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <p className="font-semibold text-charcoal">Phone</p>
                    </div>
                    <div>
                      <a
                        href="tel:+2347064764178"
                        className="text-gray-500 text-sm mt-1 hover:text-blush-600 transition-colors block"
                      >
                        07064764178
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <p className="font-semibold text-charcoal">Email</p>
                    </div>
                    <div>
                      <a
                        href="mailto:girliebeauty@gmail.com"
                        className="text-gray-500 text-sm mt-1 hover:text-blush-600 transition-colors block"
                      >
                        girliebeauty@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <p className="font-semibold text-charcoal">Hours</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm mt-1">
                        Mon - Fri: 9:00 AM - 7:00 PM
                        <br />
                        Sat: 10:00 AM - 6:00 PM
                        <br />
                        Sun: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="font-semibold text-charcoal mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-10 h-10 bg-blush-100 rounded-full flex items-center justify-center text-blush-600 hover:bg-blush-600 hover:text-white transition-all"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-blush-100 rounded-full flex items-center justify-center text-blush-600 hover:bg-blush-600 hover:text-white transition-all"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.11 2.525c.636-.247 1.363-.416 2.427-.465C8.88 2.013 9.235 2 11.67 2h.645zm-.022 1.803h-.51c-2.362 0-2.659.01-3.585.052-.965.044-1.49.205-1.84.34-.43.167-.728.34-1.003.606-.275.266-.44.562-.607 1.003-.136.35-.296.875-.34 1.84-.043.926-.053 1.223-.053 3.585v.51c0 2.362.01 2.659.053 3.585.044.965.204 1.49.34 1.84.168.43.34.728.607 1.003.266.275.562.44 1.003.607.35.136.875.296 1.84.34.926.043 1.223.053 3.585.053h.51c2.362 0 2.659-.01 3.585-.053.965-.044 1.49-.204 1.84-.34.43-.168.728-.34 1.003-.607.275-.266.44-.562.607-1.003.136-.35.296-.875.34-1.84.043-.926.053-1.223.053-3.585v-.51c0-2.362-.01-2.659-.053-3.585-.044-.965-.204-1.49-.34-1.84-.168-.43-.34-.728-.607-1.003-.266-.275-.562-.44-1.003-.607-.35-.136-.875-.296-1.84-.34-.926-.043-1.223-.053-3.585-.053zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-blush-100 rounded-full flex items-center justify-center text-blush-600 hover:bg-blush-600 hover:text-white transition-all"
                  >
                    <svg
                      className="w-4 h-4"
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
        </div>
      </section>
    </div>
  );
};

export default Contact;
