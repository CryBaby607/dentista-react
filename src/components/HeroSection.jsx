const HeroSection = () => (
  <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img
        alt="Interior de clínica dental de lujo luminosa"
        className="h-full w-full object-cover"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuASI7cgOd7fL0fo2IPSIAQ6ZUMk7oscaY6Kv4fN5EGObrEvqtfexcCAgOV-R7jYKWgTF5vMkP5ybQh0iZvPF062xxZSh_47e7f-osydjf98NGGhAUWbeKio8DySlQze1X9fIaZ_vBCayiXGB8KnxlMx59czOZVQehMsV5UvDEQth6LVh4iLB1xz16Cy66nN9vKep83VIMwyNBK4Gch6oTbcSO6lQ1mIO3DDNex4paAAaGv_WBWY3nCKtEWpckw9-k54xov_MRNuEvI"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-transparent"></div>
    </div>
    
    <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 py-20">
      <div className="max-w-3xl flex flex-col gap-8 text-left">
        <span className="inline-block py-1 px-3 border border-slate-300 rounded-full text-xs font-semibold tracking-widest uppercase text-slate-500 w-fit bg-white/50 backdrop-blur-sm">
          Odontología Premium
        </span>
        
        <h1 className="text-slate-900 text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.1] tracking-tight">
          El arte de una <br />
          <i className="font-light italic text-slate-700">sonrisa perfecta.</i>
        </h1>
        
        <p className="text-slate-600 text-lg md:text-xl font-light leading-relaxed max-w-xl border-l-2 border-slate-900 pl-6">
          Redefiniendo la experiencia dental con un enfoque minimalista, tecnología de vanguardia y un confort absoluto.
        </p>
        
        <div className="pt-6 flex gap-4">
          <button className="h-14 px-8 bg-slate-900 hover:bg-slate-800 text-white text-base font-medium transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
            Conocer más
          </button>
          <button className="h-14 px-8 bg-white border border-slate-200 hover:border-slate-900 text-slate-900 text-base font-medium transition-all">
            Ver tratamientos
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;