const galleryImages = [
  '/Image/WhatsApp Image 2026-04-21 at 11.00.34 PM (2).jpeg',
  '/Image/WhatsApp Image 2026-04-21 at 11.00.34 PM (3).jpeg',
  '/Image/WhatsApp Image 2026-04-21 at 11.00.34 PM (4).jpeg',
  '/Image/WhatsApp Image 2026-04-21 at 11.00.34 PM (5).jpeg',
  '/Image/WhatsApp Image 2026-04-21 at 11.00.35 PM (4).jpeg',
  '/Image/WhatsApp Image 2026-04-21 at 11.00.35 PM (5).jpeg',
  '/Image/WhatsApp Image 2026-04-21 at 11.00.35 PM (6).jpeg',
  '/Image/WhatsApp Image 2026-04-21 at 11.00.35 PM.jpeg',
];

export default function Gallery() {
  // Double the images for seamless infinite scroll
  const doubledImages = [...galleryImages, ...galleryImages];

  return (
    <section id="gallery" className="py-20 bg-white overflow-hidden">
      <div className="mb-12 text-center px-6">
        <h2 className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">Visual Insights</h2>
        <h3 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-5xl">Our Clinical Journey</h3>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6">
        {/* Edge Fades */}
        <div className="absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-white to-transparent" />
        <div className="absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-white to-transparent" />

        <div className="relative flex overflow-hidden rounded-[3rem]">
          <div className="animate-marquee flex gap-6">
            {doubledImages.map((src, index) => (
              <div
                key={index}
                className="w-[300px] shrink-0 overflow-hidden rounded-[2rem] bg-slate-50 ring-1 ring-black/5"
              >
                <img
                  src={src}
                  alt={`Clinic view ${index + 1}`}
                  className="h-[400px] w-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>


    </section>
  );
}
