import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-medical-light via-medical-peach to-medical-soft pb-20 pt-10">
      {/* Decorative Blur Elements */}
      <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-green-200/30 blur-3xl" />
      <div className="absolute -right-20 top-20 h-64 w-64 rounded-full bg-orange-200/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10 lg:pt-16">
        <div className="flex flex-col items-start space-y-8">
          <span className="inline-flex items-center rounded-full bg-green-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-green-700 ring-1 ring-inset ring-green-700/10">
            ✨ Holistic Health Solutions
          </span>
          <h2 className="text-4xl font-extrabold leading-[1.1] text-slate-900 md:text-6xl lg:text-7xl">
            Real Food. <br />
            <span className="bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">Real Results.</span>
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-slate-600">
            Sustainable nutrition plans designed for your unique lifestyle. No fad diets, just science-backed guidance to help you thrive.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link to="/appointment" className="btn-primary flex items-center gap-2">
              Start Your Journey
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
            </Link>
            <a href="#services" className="btn-outline">
              View Programs
            </a>
          </div>
          
          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-slate-200" />
              ))}
            </div>
            <p className="text-sm font-medium text-slate-600">
              <span className="font-bold text-slate-900">100+</span> Happy Clients
            </p>
          </div>
        </div>

        <div className="relative lg:ml-10">
          <div className="relative z-10 overflow-hidden rounded-[2.5rem] bg-white p-3 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] ring-1 ring-black/5">
            <img 
              src="/Image/WhatsApp Image 2026-04-21 at 11.00.34 PM.jpeg" 
              alt="Dr. Neelum Gupta - Professional Nutritionist" 
              className="h-full w-full rounded-[2rem] object-cover"
              style={{ minHeight: '500px' }}
            />
          </div>
          {/* Accent Card */}
          <div className="absolute -bottom-6 -left-6 z-20 hidden rounded-2xl bg-white p-5 shadow-2xl md:block lg:-left-12">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20m10-10H2"/></svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Success Rate</p>
                <p className="text-xl font-black text-slate-900">98.5%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
