const AboutSection = () => (
  <section className="py-32 px-6 md:px-12 bg-white" id="about">
    <div className="max-w-[1000px] mx-auto text-center flex flex-col items-center">
      <span className="text-blue-500 text-sm font-bold tracking-widest uppercase mb-4">
        Nuestra Filosofía
      </span>
      
      <h2 className="text-slate-900 font-serif text-4xl md:text-5xl leading-tight mb-8">
        Diseñamos experiencias, <br />no solo sonrisas.
      </h2>
      
      <div className="w-px h-16 bg-slate-200 mb-8"></div>
      
      <p className="text-slate-500 text-lg md:text-xl font-light leading-relaxed max-w-3xl">
        En un mundo lleno de ruido, ofrecemos claridad. Nuestra clínica es un santuario de salud donde la estética clínica se encuentra con la calidez humana. Cada detalle, desde la iluminación hasta el aroma, está curado para su tranquilidad.
      </p>
    </div>
  </section>
);

export default AboutSection;