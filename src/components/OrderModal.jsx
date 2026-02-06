import { X, Plus, Trash2, ShoppingBag, Search, CheckCircle, Printer } from 'lucide-react';
import { useState } from 'react';
import { useRestaurantStore } from '../store/useRestaurantStore';

export const OrderModal = ({ table, onClose }) => {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  
  // LEEMOS EL MENÚ DINÁMICO DESDE EL STORE
  const menu = useRestaurantStore((state) => state.menu); 
  
  // Extraemos las acciones del Store
  const addOrderToTable = useRestaurantStore((state) => state.addOrderToTable);
  const clearTable = useRestaurantStore((state) => state.clearTable);
  const completeSale = useRestaurantStore((state) => state.completeSale);

  // FILTRADO USANDO EL MENÚ DEL STORE
  const filteredMenu = menu.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- FUNCIÓN DE IMPRESIÓN MEJORADA (MANTENIDA) ---
  const printTicket = (sale) => {
    if (!sale) return;

    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.write(`
      <html>
        <head>
          <title>Ticket - ${sale.tableName}</title>
          <style>
            @media print {
              body { font-family: 'Courier New', monospace; width: 80mm; padding: 10px; }
              .text-center { text-align: center; }
              .divider { border-bottom: 1px dashed black; margin: 10px 0; }
              .item { display: flex; justify-content: space-between; margin-bottom: 5px; }
              .total { font-size: 1.2rem; font-weight: bold; display: flex; justify-content: space-between; }
            }
          </style>
        </head>
        <body>
          <h2 class="text-center">RestoSoft</h2>
          <p class="text-center">Ticket de Venta</p>
          <div class="divider"></div>
          <p>MESA: ${sale.tableName}</p>
          <p>FECHA: ${sale.date}</p>
          <div class="divider"></div>
          ${sale.items.map(i => `
            <div class="item">
              <span>1x ${i.name}</span>
              <span>S/ ${i.price.toFixed(2)}</span>
            </div>
          `).join('')}
          <div class="divider"></div>
          <div class="total">
            <span>TOTAL:</span>
            <span>S/ ${sale.total.toFixed(2)}</span>
          </div>
          <p class="text-center" style="margin-top:20px;">¡Gracias por su visita!</p>
        </body>
      </html>
    `);

    doc.close();
    iframe.contentWindow.focus();
    iframe.contentWindow.print();
    
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 1000);
  };

  const handleClearTable = (actionType) => {
    try {
      if (actionType === 'pay') {
        if (table.orders.length === 0 && cart.length === 0) {
          alert("No hay consumos registrados en esta mesa.");
          return;
        }

        if (window.confirm("¿Confirmar pago y generar ticket?")) {
          if (cart.length > 0) {
            addOrderToTable(table.id, cart);
          }
          
          const result = completeSale(table.id);
          
          if (result) {
            printTicket(result);
          }
          onClose();
        }
      } else {
        if (window.confirm("¿Seguro que quieres cancelar? No se guardará nada.")) {
          clearTable(table.id);
          onClose();
        }
      }
    } catch (error) {
      console.error("Error en el proceso de cobro:", error);
      alert("Hubo un error al procesar la venta. Revisa la consola.");
    }
  };

  const totalCart = cart.reduce((acc, item) => acc + item.price, 0);
  const totalExisting = table.orders.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-5xl h-[85vh] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-white/20">
        
        {/* LADO IZQUIERDO: MENÚ DINÁMICO */}
        <div className="flex-1 p-6 border-r overflow-y-auto bg-slate-50 flex flex-col">
          <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800 mb-4 uppercase">
            <ShoppingBag className="text-orange-500" /> Carta
          </h3>

          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text"
              placeholder="Buscar plato..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredMenu.map((item) => (
              <button 
                key={item.id}
                onClick={() => setCart([...cart, { ...item, cartId: Date.now() }])}
                className="flex justify-between items-center p-4 bg-white border border-slate-100 rounded-xl hover:border-orange-500 hover:shadow-md transition text-left group"
              >
                <div>
                  <p className="font-bold text-slate-800">{item.name}</p>
                  <p className="text-orange-600 font-bold text-sm">S/ {item.price.toFixed(2)}</p>
                </div>
                <Plus size={18} className="text-slate-400 group-hover:text-orange-600" />
              </button>
            ))}
          </div>
        </div>

        {/* LADO DERECHO: TOTALES */}
        <div className="w-full md:w-96 flex flex-col bg-white">
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="font-black text-2xl text-slate-800">{table.name}</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition"><X /></button>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {table.orders.length > 0 && (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">En Cocina</h4>
                <ul className="space-y-2">
                  {table.orders.map((item, i) => (
                    <li key={i} className="flex justify-between text-sm">
                      <span className="font-medium text-slate-600">{item.name}</span>
                      <span className="font-bold">S/ {item.price.toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-3">Nuevos items</h4>
              <ul className="space-y-2">
                {cart.map((item) => (
                  <li key={item.cartId} className="flex justify-between items-center bg-orange-50/30 p-3 rounded-xl border border-orange-100">
                    <span className="text-sm font-bold text-slate-700">{item.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-orange-600">S/ {item.price.toFixed(2)}</span>
                      <button onClick={() => setCart(cart.filter(c => c.cartId !== item.cartId))}>
                        <Trash2 size={16} className="text-slate-300 hover:text-red-500" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* FOOTER DE PAGO */}
          <div className="p-6 border-t bg-slate-900 text-white">
            <div className="flex justify-between items-center mb-6">
               <button onClick={() => handleClearTable('cancel')} className="text-red-400 text-xs font-bold hover:underline">
                 CANCELAR MESA
               </button>
               <div className="text-right">
                 <p className="text-[10px] text-slate-400 font-bold">TOTAL</p>
                 <p className="text-3xl font-black text-orange-400 tracking-tight">S/ {(totalCart + totalExisting).toFixed(2)}</p>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => { addOrderToTable(table.id, cart); setCart([]); onClose(); }}
                disabled={cart.length === 0}
                className="bg-slate-700 hover:bg-slate-600 disabled:opacity-30 py-4 rounded-2xl font-bold text-xs uppercase"
              >
                Comanda
              </button>
              <button 
                onClick={() => handleClearTable('pay')}
                className="bg-orange-500 hover:bg-orange-600 py-4 rounded-2xl font-bold text-xs uppercase shadow-lg shadow-orange-900/40"
              >
                Cobrar y Ticket
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};