import MaterialIcon from './MaterialIcon';

const WhyUsSection = () => {
  const features = [
    {
      icon: 'verified_user',
      title: 'Seguridad Absoluta',
      description: 'Protocolos de esterilización de grado hospitalario que superan los estándares internacionales.'
    },
    {
      icon: 'psychology',
      title: 'Tecnología Inteligente',
      description: 'Diagnóstico digital 3D y tratamientos asistidos para máxima precisión y mínimo discomfort.'
    },
    {
      icon: 'favorite',
      title: 'Trato Humano',
      description: 'Entendemos a la persona detrás de la sonrisa. Su comodidad es nuestra prioridad innegociable.'
    }
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-white" id="why-us">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Imagen con quote */}
          <div className="relative h-[600px] overflow-hidden bg-slate-100">
            <img
              alt="Doctora explicando tratamiento a paciente sonriente"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBstmhDqN0xo0pb95Nj_b-ZXF7id9Ju4sTtIMLyKEoAKitIuYjmIDPsssn4fesgay3DMJg3LjImh2WueCL6kuZ2sIuRfhEBpwx2mUKdC8nqchTTv29Xhdbdy-kH96nHtlEhDAA2JBFAANaFS1XRZko4bfCgj-fQpaxQy0tz9Y-V32A54ytqClaTd5NHKaMv4S79hXfxPOkaNafyNorYptK9ZGGVolMD37Ugi4-zcNbLyVHg5ktu9JM4jBgdLqOwIuw7z2DoFieLOVw"
            />
            <div className="absolute bottom-8 left-8 bg-white p-6 max-w-xs shadow-2xl">
              <p className="font-serif text-2xl italic text-slate-900 mb-2">"La atención al detalle es nuestra firma."</p>
              <p className="text-sm text-slate-500 uppercase tracking-wide">— Dra. Sarah Johnson</p>
            </div>
          </div>
          
          {/* Contenido */}
          <div className="flex flex-col gap-12">
            <div>
              <h2 className="text-slate-900 text-4xl md:text-5xl font-serif mb-6">Por qué elegirnos</h2>
              <p className="text-slate-500 font-light text-lg">Más que una clínica, un estándar de calidad.</p>
            </div>
            
            <div className="space-y-10">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0 mt-1">
                    <MaterialIcon name={feature.icon} className="text-3xl text-blue-500 font-light" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-slate-500 font-light leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;