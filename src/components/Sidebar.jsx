import { LayoutDashboard, Utensils, ClipboardList, Settings } from 'lucide-react';

// Recibimos setView para cambiar la pantalla y currentView para saber cuál resaltar
export const Sidebar = ({ setView, currentView }) => {
  
  const menuItems = [
    { 
      id: 'dashboard', 
      icon: <LayoutDashboard />, 
      label: 'Salón / Mesas' 
    },
    { 
      id: 'kitchen', 
      icon: <Utensils />, 
      label: 'Vista Cocina' 
    },
    { 
      id: 'orders', 
      icon: <ClipboardList />, 
      label: 'Historial' 
    },
    { 
      id: 'settings', 
      icon: <Settings />, 
      label: 'Ajustes' 
    },
  ];

  return (
    <div className="h-screen w-64 bg-slate-900 text-white p-4 flex flex-col fixed z-20">
      <div className="flex items-center gap-2 mb-10 px-2">
        <div className="bg-orange-500 p-1.5 rounded-lg">
          <Utensils size={24} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Resto<span className="text-orange-500">Soft</span></h1>
      </div>

      <nav className="space-y-2 flex-1">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          
          return (
            <div 
              key={item.id} 
              onClick={() => setView(item.id)}
              className={`
                flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 group
                ${isActive 
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-900/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }
              `}
            >
              <div className={`${isActive ? 'text-white' : 'group-hover:text-orange-400'}`}>
                {item.icon}
              </div>
              <span className="font-medium">{item.label}</span>
              
              {/* Indicador visual activo lateral */}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer del Sidebar con info del sistema */}
      <div className="mt-auto p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Usuario</p>
        <p className="text-sm font-medium text-slate-200">Administrador</p>
      </div>
    </div>
  );
};