import { useRestaurantStore } from '../store/useRestaurantStore';

export const TableGrid = ({ onTableClick }) => {
  // Leemos las 8 mesas directamente del Store actualizado
  const tables = useRestaurantStore((state) => state.tables); 

  const getStatusColor = (status) => {
    switch(status) {
      case 'occupied': 
        return 'bg-red-50 border-red-500 text-red-700 shadow-red-100'; // Comiendo
      case 'ready': 
        return 'bg-yellow-50 border-yellow-500 text-yellow-700 font-bold animate-pulse shadow-yellow-100'; // ¡Listo para cobrar!
      default: 
        return 'bg-green-50 border-green-500 text-green-700 shadow-green-100'; // Libre
    }
  };

  return (
    // Ajustamos la cuadrícula: 2 columnas en móvil, 4 en escritorio para las 8 mesas
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-in fade-in zoom-in duration-500">
      {tables.map(table => (
        <div 
          key={table.id} 
          onClick={() => onTableClick(table)}
          className={`
            p-8 border-2 rounded-4xl cursor-pointer transition-all duration-300 
            hover:shadow-xl active:scale-95 flex flex-col items-center justify-center text-center
            ${getStatusColor(table.status)}
          `}
        >
          <div className={`w-12 h-12 rounded-full mb-3 flex items-center justify-center border-2 ${
            table.status === 'free' ? 'border-green-200' : 
            table.status === 'ready' ? 'border-yellow-300' : 'border-red-200'
          }`}>
            <span className="text-xl font-black">{table.id}</span>
          </div>
          
          <h3 className="font-black text-lg uppercase tracking-tight">{table.name}</h3>
          
          <p className="text-[10px] font-bold uppercase mt-2 opacity-70 tracking-widest">
            {table.status === 'free' ? 'Disponible' : `${table.orders.length} productos`}
          </p>

          {/* Indicador visual de mesa lista para cobrar */}
          {table.status === 'ready' && (
            <span className="mt-2 text-[10px] bg-yellow-500 text-white px-2 py-0.5 rounded-md">
              COBRAR
            </span>
          )}
        </div>
      ))}
    </div>
  );
};