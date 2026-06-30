import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ZoomIn } from 'lucide-react';

// Dynamic import of all images inside the gallery folder
const galleryImageModules = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp,svg}', {
  eager: true
});

// Normalize glob keys and extract default URL string from module namespace for future maintainability
const galleryImages = Object.fromEntries(
  Object.entries(galleryImageModules).map(([path, module]) => {
    const filename = path.split('/').pop();
    const url = typeof module === 'string' ? module : (module && module.default) ? module.default : '';
    return [filename, url];
  })
);

// Map normalized files to build sorted array with robust data fallbacks
const galleryFiles = Object.keys(galleryImages)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
  .map((filename) => ({
    filename,
    url: galleryImages[filename] || ''
  }));

// Premium irregular border shapes for a handcrafted organic look
const borderShapes = [
  'rounded-[2.5rem_6rem_3rem_6rem]',
  'rounded-[6rem_2.5rem_6rem_3rem]',
  'rounded-t-[8rem] rounded-b-[3rem]',
  'rounded-[3rem_3rem_8rem_8rem]',
  'rounded-[4rem_3rem_8rem_3rem]',
  'rounded-[3rem_8rem_3rem_5rem]',
];

const galleryTitles = [
  'Wood Pressed Oil Production',
  'Cold Press Extraction',
  'Traditional Wooden Ghani',
  'Organic Processing',
  'Natural Farming',
  'Healthy Living',
  'Packaging Details',
  'Manufacturing Craft',
  'Customer Experience',
  'Rustic Ingredient Ritual',
  'Botanical Texture Study',
  'Glass Vessel Arrangement',
  'Crafted Oil Bottles',
  'Fields & Harvest',
  'Seed to Bottle',
  'Natural Extraction',
  'Pure Ingredient Palette',
  'Earthy Product Story',
  'Calm Organic Composition',
  'Sustainable Sourcing',
  'Artful Product Display',
  'Minimal Herbal Still-life',
  'Gentle Light & Shadow',
  'Detailed Craft Collection'
];

const getTitleFromIndex = (index) => galleryTitles[index % galleryTitles.length];
const getAltText = (title) => `Photo of ${title.toLowerCase()}, showcasing natural ingredients and handcrafted process.`;
const getCaption = (title) => `${title} presented in a soft, natural composition that feels premium and calm.`;

const getCategoryFromFilename = (filename) => {
  const lower = filename.toLowerCase();
  if (lower.includes('oil')) return 'Oil';
  if (lower.includes('press') || lower.includes('extraction') || lower.includes('ghani')) return 'Process';
  if (lower.includes('farm') || lower.includes('organic')) return 'Agriculture';
  return 'Gallery';
};

const galleryItems = galleryFiles.map((file, index) => {
  const title = getTitleFromIndex(index);
  return {
    id: file.filename,
    src: file.url,
    title,
    caption: getCaption(title),
    alt: getAltText(title),
    category: getCategoryFromFilename(file.filename),
    shapeClass: borderShapes[index % borderShapes.length]
  };
});

export default function Gallery() {
  const [visibleIds, setVisibleIds] = useState(new Set());
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleIds((current) => {
          const next = new Set(current);
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              next.add(entry.target.getAttribute('data-gallery-id'));
            }
          });
          return next;
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.gallery-reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-cream dark:bg-[#0c130e] text-charcoal dark:text-cream transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <header className="mb-14 text-left">
          <Link to="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-secondary dark:text-accent hover:text-primary dark:hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back Home
          </Link>

          <div className="mt-8 max-w-3xl space-y-4">
            <span className="text-[11px] uppercase tracking-[0.45em] text-secondary dark:text-accent font-bold">Gallery Showcase</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-primary dark:text-white font-heading leading-tight">
              A refined portfolio of natural textures, botanical light, and disciplined composition.
            </h1>
            <p className="text-sm text-charcoal/80 dark:text-cream/70 leading-relaxed max-w-2xl font-light">
              Every frame is curated with organic rhythm, soft curves, and premium spacing to showcase the authentic craftsmanship and agricultural heritage of Trinity Organics.
            </p>
          </div>
        </header>

        {/* Pinterest-inspired Masonry Columns Grid */}
        <section className="columns-1 sm:columns-2 lg:columns-3 gap-8 [column-fill:_balance] w-full">
          {galleryItems.map((item) => {
            const isVisible = visibleIds.has(item.id);

            return (
              <article
                key={item.id}
                data-gallery-id={item.id}
                className={`gallery-reveal break-inside-avoid mb-8 relative group cursor-pointer transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                onClick={() => setSelectedImage(item)}
              >
                {/* Irregular Premium Container */}
                <div className={`relative overflow-hidden bg-cream-dark/20 dark:bg-white/5 border border-cream-dark dark:border-white/10 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 ${item.shapeClass}`}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover transition-transform duration-700 will-change-transform group-hover:scale-105"
                  />

                  {/* Elegant Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="p-3 bg-white/90 text-primary rounded-full shadow-md backdrop-blur-sm transition-transform duration-300 transform scale-90 group-hover:scale-100">
                      <ZoomIn className="h-5 w-5" />
                    </span>
                  </div>
                </div>

                {/* Typography Metadata Below Container */}
                <div className="mt-4 px-2 text-left space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-secondary dark:text-accent font-bold">
                    {item.category}
                  </span>
                  <h2 className="text-base font-bold text-primary dark:text-white leading-tight">
                    {item.title}
                  </h2>
                  <p className="text-xs text-charcoal/70 dark:text-cream/60 leading-relaxed font-light line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </article>
            );
          })}
        </section>

        {/* Dynamic Lightbox Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-[90vh] bg-white dark:bg-[#0c130e] p-2 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
              <div className="max-w-2xl flex items-center justify-center bg-cream/10">
                <img 
                  src={selectedImage.src} 
                  alt={selectedImage.alt} 
                  className="max-h-[70vh] md:max-h-[80vh] w-auto object-contain"
                />
              </div>
              <div className="p-6 md:w-80 flex flex-col justify-center text-left space-y-4">
                <span className="text-[10px] uppercase tracking-[0.25em] text-secondary dark:text-accent font-bold">
                  {selectedImage.category}
                </span>
                <h3 className="text-2xl font-bold font-heading text-primary dark:text-white">
                  {selectedImage.title}
                </h3>
                <div className="h-0.5 w-12 bg-accent" />
                <p className="text-xs leading-relaxed text-charcoal/80 dark:text-cream/70 font-light">
                  {selectedImage.caption}
                </p>
                <p className="text-[10px] text-secondary font-light">
                  File: {selectedImage.id}
                </p>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="mt-4 px-6 py-2.5 bg-primary text-white hover:bg-accent hover:text-primary-dark font-bold text-xs uppercase tracking-wider rounded-full transition-colors self-start"
                >
                  Close View
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
