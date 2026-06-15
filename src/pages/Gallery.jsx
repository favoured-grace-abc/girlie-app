import { Link } from "react-router-dom";
import hair1 from "../assets/elegant braid.jpg";
import hair2 from "../assets/cornrow briad.jpg";
import hair3 from "../assets/hair 3.jpg";
import nails1 from "../assets/gallery-nails-1.jpg";
import nails2 from "../assets/nail art.jpg";
import pedicure1 from "../assets/gallery-pedicure-1.jpg";
import pedicure2 from "../assets/pedicure treatment.jpg";
import makeup1 from "../assets/bridal-makeup-look.jpg";
import makeup2 from "../assets/Glamouro.jpg";
import makeup3 from "../assets/makeup.jpg";
import hair4 from "../assets/hair 1.jpg";
import hair5 from "../assets/hair 2.jpg";
import nails3 from "../assets/nail art 3.jpg";
import pedicure3 from "../assets/pedicure.jpg";
import hair6 from "../assets/locs hair.jpg";
import hair7 from "../assets/french curls.jpg";
import hair8 from "../assets/ghana weaving.jpg";
import hair9 from "../assets/ghana weaving 2.jpg";

const galleryImages = [
  { src: hair1, alt: "Elegant Braided Hairstyle", category: "Hair" },
  { src: makeup1, alt: "Professional Makeup Art", category: "Makeup" },
  { src: nails1, alt: "Beautiful Manicure Design", category: "Manicure" },
  { src: hair2, alt: "Trendy Cornrow Braids", category: "Hair" },
  { src: pedicure1, alt: "Relaxing Pedicure Session", category: "Pedicure" },
  { src: makeup2, alt: "Glamorous Makeup Look", category: "Makeup" },
  { src: hair3, alt: "Stylish Hair Styling", category: "Hair" },
  { src: nails2, alt: "Nail Art Manicure", category: "Manicure" },
  { src: pedicure2, alt: "Luxury Pedicure Treatment", category: "Pedicure" },
  { src: makeup3, alt: "Bridal Makeup Style", category: "Makeup" },
  { src: hair4, alt: "Classic Hair Styling", category: "Hair" },
  { src: hair5, alt: "Beautiful Braided Style", category: "Hair" },
  { src: nails3, alt: "Creative Nail Art", category: "Manicure" },
  { src: pedicure3, alt: "Fresh Pedicure Style", category: "Pedicure" },
  { src: hair6, alt: "Beautiful Locs Style", category: "Hair" },
  { src: hair7, alt: "French Curls Hairstyle", category: "Hair" },
  { src: hair8, alt: "Ghana Weaving Style", category: "Hair" },
  { src: hair9, alt: "Ghana Weaving Design", category: "Hair" },
];

const Gallery = () => {
  return (
    <div>
      <section className="relative hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-light text-sm tracking-[0.3em] uppercase mb-4">
            Our Work
          </p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">
            Gallery
          </h1>
          <p className="text-gray-300 mt-4 max-w-xl mx-auto">
            Browse through our collection of stunning transformations and
            beautiful moments.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className="relative group rounded-2xl overflow-hidden shadow-sm aspect-square"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                    <p className="text-white text-lg font-semibold">
                      {img.alt}
                    </p>
                    <span className="text-blush-300 text-sm uppercase tracking-wider">
                      {img.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-white mb-4">
            Are You Ready to Glow?
          </h2>
          <p className="text-gray-300 mb-8">
            Book your appointment today and let us create magic.
          </p>
          <Link
            to="/register"
            className="inline-block bg-blush-600 text-white px-10 py-4 rounded-full text-base font-semibold hover:bg-blush-700 transition-all uppercase tracking-wider"
          >
            Book Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
