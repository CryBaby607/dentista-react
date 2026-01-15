// Componente de tarjeta de equipo
const TeamCard = ({ image, name, role, description }) => (
  <div className="group bg-white p-4 hover:shadow-xl transition-all duration-500 ease-out">
    <div className="aspect-[4/5] overflow-hidden bg-slate-200 mb-6">
      <img
        alt={name}
        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        src={image}
      />
    </div>
    <div className="text-left px-2">
      <h3 className="text-2xl font-serif text-slate-900 mb-1">{name}</h3>
      <p className="text-blue-500 text-sm font-medium uppercase tracking-wider mb-3">{role}</p>
      <p className="text-slate-500 font-light text-sm leading-relaxed border-t border-slate-100 pt-3">
        {description}
      </p>
    </div>
  </div>
);

const TeamSection = () => {
  const team = [
    {
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBstmhDqN0xo0pb95Nj_b-ZXF7id9Ju4sTtIMLyKEoAKitIuYjmIDPsssn4fesgay3DMJg3LjImh2WueCL6kuZ2sIuRfhEBpwx2mUKdC8nqchTTv29Xhdbdy-kH96nHtlEhDAA2JBFAANaFS1XRZko4bfCgj-fQpaxQy0tz9Y-V32A54ytqClaTd5NHKaMv4S79hXfxPOkaNafyNorYptK9ZGGVolMD37Ugi4-zcNbLyVHg5ktu9JM4jBgdLqOwIuw7z2DoFieLOVw',
      name: 'Dr. Sarah Johnson',
      role: 'Directora Médica',
      description: 'Visión integral de la salud bucal con más de 15 años de experiencia clínica.'
    },
    {
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYHg8ARTwEf9wQyvQ6THEtzeBn5RlGOhjPwtthxqQZH_wOL9l0mQpefYGkShaJMGjaXokDTjWwnzJxocDb4C_gjl-kq0bJQovmOD4TEfmFzbPTvEr7ldFshzch0CoGT_MjNuE-klCFBCcsQDdrcJWQZLR1E70ms-x8Iub851_e-0BkraZ725YUtx5Mk196FEQlIRAeAetUQgX6FdzH6ZEp3zriT5eKPIcmeYdnMF4CAeA3ncSJRdv4s2dsebt9esUGlY7M2l-b6TU',
      name: 'Dr. Michael Chen',
      role: 'Ortodoncia Avanzada',
      description: 'Especialista en alineación invisible y corrección estructural compleja.'
    },
    {
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAk8lfLFBsQQ9wksDRcw4tMmYs5dBgPCPYPn3yIysN4sFm9XqXmQgmweKUGBrTVrnxi9e27oSRa_b8ijLcMfJunhf7dv0bC0Z9q9s2-sO83G7dlGDwAohEOsW_8gxK5Eibx0DXmt28OyG7SAzsoC9YPFSxOHtmcNlX14xhOU9N31e4_JRlDP__mt1dlynvB_vG01ctGGynxYqBmATnI8YQv9RiI14TBGTMAigvx7gREQkWKp7oS2KTo4OePjJnev8SJuXSwI16IqJ4',
      name: 'Dr. Emily Rodriguez',
      role: 'Periodoncia',
      description: 'Experta en la salud de las encías y estética gingival.'
    }
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-gray-50" id="team">
      <div className="max-w-[1400px] mx-auto text-center mb-20">
        <h2 className="text-slate-900 text-4xl md:text-5xl font-serif mb-4">Especialistas</h2>
        <p className="text-slate-500 font-light text-lg max-w-2xl mx-auto">
          Un equipo multidisciplinario dedicado a la perfección estética y funcional.
        </p>
      </div>
      
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {team.map((member, index) => (
          <TeamCard key={index} {...member} />
        ))}
      </div>
    </section>
  );
};

export default TeamSection;