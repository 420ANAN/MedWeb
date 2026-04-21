export default function About() {
  return (
    <section id="about" className="section-padding bg-medical-soft/30">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">The Expert</h2>
            <h3 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-5xl">Clinical Excellence in Nutrition</h3>
            <p className="mt-8 text-lg leading-relaxed text-slate-600">
              Dr. Neelum Gupta is a certified clinical nutritionist with over a decade of experience in metabolic health. Her philosophy centers on "Functional Nutrition"—treating the root cause rather than just the symptoms.
            </p>
            <div className="mt-10 space-y-6">
              {[
                { title: 'Personalized Attention', text: 'No generic plans. Every consultation starts with a deep dive into your metabolic profile.' },
                { title: 'Evidence-Based', text: 'Methods backed by the latest clinical research in nutrition and dietetics.' },
                { title: 'Sustainable Habits', text: 'Focus on lifestyle integration that lasts a lifetime, not just a few weeks.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="relative z-10 overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl">
                <img 
                  src="/Image/WhatsApp Image 2026-04-21 at 11.00.34 PM (1).jpeg" 
                  alt="Professional consultation" 
                  className="h-full w-full rounded-[1.5rem] object-cover"
                />
              </div>
              {/* Decorative Background for Image */}
              <div className="absolute -bottom-10 -right-10 -z-10 h-full w-full rounded-[2rem] bg-green-600/5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
