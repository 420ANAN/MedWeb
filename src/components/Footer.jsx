export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="col-span-2">
            <h1 className="text-xl font-bold text-slate-900">Dr. Neelum Gupta</h1>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              Transforming lives through clinical nutrition and evidence-based lifestyle consultation. Empowering you to make better food choices every day.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Navigation</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li><a href="#services" className="hover:text-green-600">Services</a></li>
              <li><a href="#about" className="hover:text-green-600">About</a></li>
              <li><a href="#testimonials" className="hover:text-green-600">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-green-600">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Connect</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-green-600">Instagram</a></li>
              <li><a href="#" className="hover:text-green-600">LinkedIn</a></li>
              <li><a href="mailto:doctor@example.com" className="hover:text-green-600">Email</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">© 2026 CodeOrbit. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-slate-400">
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
