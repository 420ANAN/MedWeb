const services = [
  {
    title: 'Weight Loss Plans',
    desc: 'Personalized fat loss strategies that prioritize health over starvation.',
    icon: '⚖️',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Diabetes Management',
    desc: 'Regulate blood sugar through balanced nutrition and timing.',
    icon: '🩺',
    color: 'bg-red-100 text-red-600',
  },
  {
    title: 'Thyroid Diet Care',
    desc: 'Hormonal balance support with nutrient-dense food selections.',
    icon: '🦋',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Lifestyle Coaching',
    desc: 'Holistic routines for sleep, stress, and everyday energy.',
    icon: '🌱',
    color: 'bg-green-100 text-green-600',
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">Specializations</h2>
          <h3 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-5xl">Our Health Programs</h3>
          <p className="mt-4 mx-auto max-w-2xl text-slate-600 text-lg">
            Every body is different. Our clinical nutrition approach ensures you get the right plan for your specific needs.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div 
              key={service.title} 
              className="card-container group flex flex-col justify-between"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div>
                <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl shadow-sm ${service.color}`}>
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 group-hover:text-green-600 transition-colors">
                  {service.title}
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-slate-500 italic">
                  {service.desc}
                </p>
              </div>
              <div className="mt-8">
                <button className="text-sm font-bold text-green-600 flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <span className="text-lg">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
