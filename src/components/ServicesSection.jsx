import MaterialIcon from './MaterialIcon';

// Componente de tarjeta de servicio
const ServiceCard = ({ icon, title, description }) => (
  <div className="bg-white p-12 hover:bg-blue-50/30 transition-colors duration-500 group">
    <MaterialIcon name={icon} className="text-4xl text-slate-400 group-hover:text-blue-500 mb-6 transition-colors" />
    <h3 className="text-2xl font-serif text-slate-900 mb-4">{title}</h3>
    <p className="text-slate-500 font-light leading-relaxed">{description}</p>
  </div>
);

const ServicesSection = () => {
  const services = [
    {
      icon: 'clean_hands',
      title: 'Profilaxis',
      description: 'Higiene profunda y preventiva para mantener la pureza de su salud oral.'
    },
    {
      icon: 'face_retouching_natural',
      title: 'Ortodoncia',
      description: 'Alineación estética invisible y tradicional para una armonía facial perfecta.'
    },
    {
      icon: 'diamond',
      title: 'Estética',
      description: 'Blanqueamiento y carillas diseñadas para iluminar su expresión natural.'
    },
    {
      icon: 'medical_services',
      title: 'Restauración',
      description: 'Recuperación funcional completa con materiales de biocompatibilidad superior.'
    }
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-gray-50" id="services">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-slate-900 text-4xl md:text-5xl font-serif mb-6">Excelencia Clínica</h2>
            <p className="text-slate-500 font-light text-lg">Tratamientos personalizados ejecutados con precisión.</p>
          </div>
          <a className="group flex items-center gap-2 text-slate-900 font-medium pb-1 border-b border-slate-900 hover:text-blue-500 hover:border-blue-500 transition-colors" href="#">
            Ver todos los servicios
            <MaterialIcon name="arrow_forward" className="text-sm group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;