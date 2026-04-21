export default function ContactCTA() {
  return (
    <section id="contact" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[3rem] bg-slate-900 px-8 py-16 text-center text-white md:px-16 md:py-24">
          {/* Background Accents */}
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-green-500/20 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center space-y-8">
            <h3 className="text-3xl font-extrabold md:text-6xl">
              Ready to redefine your <br /> 
              <span className="text-green-400 font-serif italic font-normal">health journey?</span>
            </h3>
            <p className="mx-auto max-w-2xl text-lg text-slate-300">
              Join hundreds of others who have transformed their lives with clinical nutrition. Book your discovery call today.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
              <a 
                href="mailto:doctor@example.com" 
                className="btn-primary !bg-white !text-slate-900 border-none px-10 py-4 text-base"
              >
                Send an Email
              </a>
              <a 
                href="https://wa.me/910000000000" 
                className="btn-outline border-white/20 bg-transparent py-4 text-white hover:bg-white/10 hover:border-white px-10 text-base"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
