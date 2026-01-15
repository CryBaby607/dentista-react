// Componente reutilizable para iconos de Material Symbols
const MaterialIcon = ({ name, className = '' }) => (
  <span className={`material-symbols-outlined ${className}`}>{name}</span>
);

export default MaterialIcon;