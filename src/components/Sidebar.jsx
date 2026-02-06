import { LayoutDashboard, Utensils, History, Settings, LogOut, User as UserIcon } from 'lucide-react';
import { useRestaurantStore } from '../store/useRestaurantStore';

export const Sidebar = ({ setView, currentView }) => {
  // Extraemos el usuario actual y la función de logout del Store
  const user = useRestaurantStore((state) => state.currentUser);
  const logout = useRestaurantStore((state) => state.logout);

  // Definimos los botones del menú con sus restricciones de rol
  const menuItems = [
    { 
      id: 'dashboard', 
      label: 'Salón / Mesas', 
      icon: <LayoutDashboard size={20} />, 
      roles: ['admin', 'waiter'] 
    },
    { 
      id: 'kitchen', 
      label: 'Vista Cocina', 
      icon: <Utensils size={20} />, 
      roles: ['admin', 'chef'] 
    },
    { 
      id: 'orders', 
      label: 'Historial', 
      icon: <History size={20} />, 
      roles: ['admin'] 
    },
    { 
      id: 'settings', 
      label: 'Ajustes', 
      icon: <Settings size={20} />, 
      roles: ['admin'] 
    },
  ];

  const handleLogout = () => {
    if (window.confirm("¿Estás seguro de que deseas cerrar sesión?")) {
      logout();
    }
  };

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 h-screen fixed left-0 top-0 flex flex-col shadow-2xl z-40">
      {/* LOGO */}
      <div className="p-8 flex items-center gap-3">
        <div className="bg-orange-500 p-2 rounded-xl">
          <Utensils className="text-white" size={24} />
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight italic">RestoSoft</h1>
      </div>

      {/* NAVEGACIÓN DINÁMICA POR ROLES */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          // Si el rol del usuario no está en la lista permitida del item, no lo mostramos
          if (user && !item.roles.includes(user.role)) return null;

          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all ${
                currentView === item.id 
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              {item.label}
              {currentView === item.id && <div className="ml-auto w-2 h-2 bg-white rounded-full" />}
            </button>
          );
        })}
      </nav>

      {/* PERFIL DE USUARIO Y LOGOUT */}
      <div className="p-4 mt-auto border-t border-slate-800">
        <div className="bg-slate-800/50 p-4 rounded-3xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-slate-700 p-2 rounded-full">
              <UserIcon size={18} className="text-orange-400" />
            </div>
            <div className="overflow-hidden">
              <p className="text-white text-sm font-bold truncate">{user?.name}</p>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{user?.role}</p>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white py-3 rounded-xl text-xs font-bold transition-all border border-red-500/20"
          >
            <LogOut size={16} />
            CERRAR SESIÓN
          </button>
        </div>
      </div>
    </aside>
  );
};