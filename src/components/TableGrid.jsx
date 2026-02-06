import { useRestaurantStore } from '../store/useRestaurantStore';

export const TableGrid = ({ onTableClick }) => {
  const tables = useRestaurantStore((state) => state.tables); // Leemos del Store

    const getStatusColor = (status) => {
    switch(status) {
        case 'occupied': return 'bg-red-100 border-red-500 text-red-700'; // Comiendo
        case 'ready': return 'bg-yellow-100 border-yellow-500 text-yellow-700 font-bold animate-pulse'; // ¡Listo para cobrar!
        default: return 'bg-green-100 border-green-500 text-green-700'; // Libre
    }
    };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {tables.map(table => (
        <div 
          key={table.id} 
          onClick={() => onTableClick(table)}
          className={`p-6 border-2 rounded-2xl cursor-pointer transition active:scale-95 ${getStatusColor(table.status)}`}
        >
          <h3 className="font-bold text-lg">{table.name}</h3>
          <p className="text-sm">
            {table.status === 'free' ? 'Disponible' : `${table.orders.length} productos`}
          </p>
        </div>
      ))}
    </div>
  );
};