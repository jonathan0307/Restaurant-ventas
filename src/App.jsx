import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TableGrid } from './components/TableGrid';
import { OrderModal } from './components/OrderModal';
import { KitchenView } from './components/KitchenView';
import { HistoryView } from './components/HistoryView';
import { MenuView } from './components/MenuView';
import { Login } from './components/Login'; // Importamos el nuevo componente de Login
import { useRestaurantStore } from './store/useRestaurantStore'; // Necesario para leer el usuario

function App() {
  const user = useRestaurantStore((state) => state.currentUser);
  const [view, setView] = useState('dashboard');
  const [selectedTable, setSelectedTable] = useState(null);

  // Redirección automática si el rol no tiene acceso a la vista actual
  useEffect(() => {
    if (user) {
      if (user.role === 'chef' && view !== 'kitchen') {
        setView('kitchen');
      } else if (user.role === 'waiter' && (view === 'orders' || view === 'settings')) {
        setView('dashboard');
      }
    }
  }, [user, view]);

  // Si no hay usuario logueado, mostramos la pantalla de Login
  if (!user) {
    return <Login />;
  }

  return (
    <div className="flex bg-slate-50 min-h-screen">
      {/* El Sidebar ahora recibe la info del usuario para mostrar/ocultar botones */}
      <Sidebar setView={setView} currentView={view} />
      
      <main className="ml-64 p-8 w-full">
        {/* LÓGICA DE NAVEGACIÓN PROTEGIDA POR ROLES */}
        
        {/* VISTA SALÓN/MESAS: Acceso para Admin y Meseros */}
        {view === 'dashboard' && (user.role === 'admin' || user.role === 'waiter') && (
          <>
            <header className="mb-8 animate-in fade-in duration-500">
              <h2 className="text-3xl font-bold text-slate-800">Panel de Control</h2>
              <p className="text-slate-500">Bienvenido, {user.name} - Gestión de salón</p>
            </header>
            
            <section className="animate-in zoom-in-95 duration-300">
              <TableGrid onTableClick={(table) => setSelectedTable(table)} />
            </section>
          </>
        )}

        {/* VISTA COCINA: Acceso para Admin y Cocineros */}
        {view === 'kitchen' && (user.role === 'admin' || user.role === 'chef') && (
          <KitchenView />
        )}

        {/* VISTA HISTORIAL: Solo Acceso para Admin */}
        {view === 'orders' && user.role === 'admin' && (
          <HistoryView />
        )}

        {/* VISTA AJUSTES: Solo Acceso para Admin */}
        {view === 'settings' && user.role === 'admin' && (
          <MenuView />
        )}

        {/* MENSAJE DE SEGURIDAD: Si el usuario intenta acceder a una ruta no permitida */}
        {((view === 'orders' || view === 'settings') && user.role !== 'admin') && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
            <p className="italic text-lg font-medium text-center">
              Acceso restringido. <br /> Solo el administrador puede ver esta sección.
            </p>
            <button 
              onClick={() => setView(user.role === 'chef' ? 'kitchen' : 'dashboard')}
              className="mt-4 text-orange-500 hover:underline font-bold"
            >
              Ir a mi panel principal
            </button>
          </div>
        )}

        {/* MODAL DE PEDIDOS (Mantenido) */}
        {selectedTable && (
          <OrderModal 
            table={selectedTable} 
            onClose={() => setSelectedTable(null)} 
          />
        )}
      </main>
    </div>
  );
}

export default App;