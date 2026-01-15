import MaterialIcon from './MaterialIcon';

const TopBanner = () => (
  <div className="bg-slate-900 text-white py-3 px-4 text-center relative z-50">
    <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-xs md:text-sm font-medium tracking-wide uppercase">
      <MaterialIcon name="info" className="text-base" />
      <p>Aviso: Agenda en línea próximamente. Sitio informativo.</p>
    </div>
  </div>
);

export default TopBanner;