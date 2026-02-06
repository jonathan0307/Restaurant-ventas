import { useState, useEffect } from 'react';
import { useRestaurantStore } from '../store/useRestaurantStore';
import { Clock, Check, AlertCircle } from 'lucide-react';

// Sub-componente para cada Ticket de cocina
const KitchenCard = ({ table, onServe }) => {
  const calculateElapsed = () => {
    if (!table.createdAt) return 0;
    return Math.floor((Date.now() - table.createdAt) / 1000);
  };

  const [seconds, setSeconds] = useState(calculateElapsed());

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(calculateElapsed());
    }, 1000);
    return () => clearInterval(interval);
  }, [table.createdAt]);

  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const getTimerColor = () => {
    if (seconds > 900) return 'text-red-600 font-black animate-pulse';
    if (seconds > 450) return 'text-orange-500 font-bold';
    return 'text-slate-500';
  };

  return (
    <div className={`bg-white rounded-2xl shadow-xl overflow-hidden border-t-8 transition-all ${seconds > 900 ? 'border-red-500 ring-2 ring-red-200' : 'border-orange-500'}`}>
      <div className="p-4 bg-slate-50 border-b flex justify-between items-center">
        <span className="font-bold text-lg text-slate-800 uppercase tracking-tight">{table.name}</span>
        <div className={`flex items-center gap-1.5 text-sm ${getTimerColor()}`}>
          {seconds > 900 ? <AlertCircle size={16} /> : <Clock size={16} />}
          <span>{formatTime(seconds)}</span>
        </div>
      </div>
      
      <div className="p-5 min-h-37.5">
        <ul className="space-y-3">
          {table.orders.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-slate-700 border-b border-slate-50 pb-2 last:border-0">
              <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs font-black">1</span>
              <span className="font-medium text-sm capitalize">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4 bg-slate-50">
        <button 
          onClick={() => onServe(table.id)} // <--- Llamamos a la función de servir
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-100 active:scale-95"
        >
          <Check size={20} /> Marcar como Servido
        </button>
      </div>
    </div>
  );
};

export const KitchenView = () => {
  const tables = useRestaurantStore((state) => state.tables);
  const serveTable = useRestaurantStore((state) => state.serveTable); // <--- Importamos serveTable

  // FILTRO CLAVE: Solo mostramos mesas con pedidos que NO estén en estado 'ready' (listas para cobrar)
  const activeOrders = tables.filter(t => t.orders.length > 0 && t.status !== 'ready');

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Ordenes de Cocina</h2>
          <p className="text-slate-500">Pedidos pendientes de preparación</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tickets en Cola</span>
          <p className="text-2xl font-black text-orange-500">{activeOrders.length}</p>
        </div>
      </header>

      {activeOrders.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-4xl p-20 text-center flex flex-col items-center justify-center gap-4">
          <div className="bg-green-50 p-6 rounded-full text-green-500">
            <Check size={48} />
          </div>
          <div className="max-w-xs">
            <h3 className="text-slate-800 font-bold text-lg">¡Cocina al día!</h3>
            <p className="text-slate-400">No hay pedidos pendientes. El personal puede descansar.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeOrders.map((table) => (
            <KitchenCard 
              key={table.id} 
              table={table} 
              onServe={(id) => serveTable(id)} 
            />
          ))}
        </div>
      )}
    </div>
  );
};