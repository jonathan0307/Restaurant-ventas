import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TableGrid } from './components/TableGrid';
import { OrderModal } from './components/OrderModal';
import { KitchenView } from './components/KitchenView';
import { HistoryView } from './components/HistoryView';
import { MenuView } from './components/MenuView'; // 1. Importamos la nueva vista de gestión

function App() {
  // Estado para controlar la navegación
  const [view, setView] = useState('dashboard');
  
  // Estado para la mesa seleccionada
  const [selectedTable, setSelectedTable] = useState(null);

  return (
    <div className="flex bg-slate-50 min-h-screen">
      {/* El Sidebar controla: dashboard, kitchen, orders y settings */}
      <Sidebar setView={setView} currentView={view} />
      
      <main className="ml-64 p-8 w-full">
        {/* LÓGICA DE NAVEGACIÓN INTEGRADA */}
        {view === 'dashboard' ? (
          <>
            <header className="mb-8 animate-in fade-in duration-500">
              <h2 className="text-3xl font-bold text-slate-800">Panel de Control</h2>
              <p className="text-slate-500">Gestión de salón en tiempo real</p>
            </header>
            
            <section className="animate-in zoom-in-95 duration-300">
              <TableGrid onTableClick={(table) => setSelectedTable(table)} />
            </section>
          </>
        ) : view === 'kitchen' ? (
          <KitchenView />
        ) : view === 'orders' ? (
          <HistoryView />
        ) : view === 'settings' ? ( // 2. Condición para mostrar la Gestión de Carta
          <MenuView />
        ) : (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
            <p className="italic text-lg font-medium">Esta sección aún está en desarrollo.</p>
            <button 
              onClick={() => setView('dashboard')}
              className="mt-4 text-orange-500 hover:underline font-bold"
            >
              Volver al Dashboard
            </button>
          </div>
        )}

        {/* MODAL DE PEDIDOS */}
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