const testimonials = [
  {
    name: 'Ritika Sharma',
    role: 'Weight Loss Client',
    feedback: 'The diet plan was very practical and easy to follow. I started seeing improvement in my energy and routine quickly.',
    image: '/Image/WhatsApp Image 2026-04-21 at 11.00.35 PM (1).jpeg',
  },
  {
    name: 'Amit Verma',
    role: 'Diabetes Management',
    feedback: 'I wanted results without extreme dieting. The consultation helped me make better daily choices with visible results.',
    image: '/Image/WhatsApp Image 2026-04-21 at 11.00.35 PM (2).jpeg',
  },
  {
    name: 'Neha Singh',
    role: 'Thyroid Support',
    feedback: 'The approach felt personal and professional. My thyroid diet became much more manageable after the sessions.',
    image: '/Image/WhatsApp Image 2026-04-21 at 11.00.35 PM (3).jpeg',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">Kind Words</h2>
          <h3 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-5xl">Success Stories</h3>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="relative rounded-[2.5rem] bg-medical-light p-8 ring-1 ring-black/5 transition-transform hover:-translate-y-2">
              {/* Quote Mark */}
              <div className="mb-6 text-4xl text-green-200">“</div>
              <p className="text-lg italic leading-relaxed text-slate-600 mb-8">
                {item.feedback}
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-sm">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{item.name}</h4>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
