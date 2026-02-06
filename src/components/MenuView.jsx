import { useState } from 'react';
import { useRestaurantStore } from '../store/useRestaurantStore';
import { Edit2, Plus, Trash2, Save, X, Utensils } from 'lucide-react';

export const MenuView = () => {
  const { menu, updateMenuItem, deleteMenuItem } = useRestaurantStore();
  
  // Estado para controlar qué plato se está editando (o si es uno nuevo)
  const [editingId, setEditingId] = useState(null);
  
  // Estado temporal para los campos del formulario
  const [tempItem, setTempItem] = useState({ name: '', price: '' });

  const handleEdit = (item) => {
    setEditingId(item.id);
    setTempItem({ name: item.name, price: item.price });
  };

  const handleAddNew = () => {
    setEditingId('new');
    setTempItem({ name: '', price: '' });
  };

  const handleSave = () => {
    if (!tempItem.name || !tempItem.price) {
      alert("Por favor, completa todos los campos.");
      return;
    }
    
    updateMenuItem({
      id: editingId === 'new' ? Date.now() : editingId,
      name: tempItem.name,
      price: parseFloat(tempItem.price)
    });
    
    setEditingId(null);
    setTempItem({ name: '', price: '' });
  };

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Gestión de Carta</h2>
          <p className="text-slate-500">Administra los platos y precios disponibles</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-orange-200 transition-all active:scale-95"
        >
          <Plus size={20} /> Nuevo Plato
        </button>
      </header>

      {/* FORMULARIO PARA NUEVO PLATO (Solo aparece si editingId es 'new') */}
      {editingId === 'new' && (
        <div className="mb-8 bg-orange-50 border-2 border-dashed border-orange-200 p-6 rounded-3xl animate-in zoom-in-95">
          <h3 className="font-bold text-orange-800 mb-4 flex items-center gap-2">
            <Utensils size={18} /> Registrar Nuevo Producto
          </h3>
          <div className="flex flex-wrap gap-4">
            <input 
              type="text"
              placeholder="Nombre del plato"
              className="flex-1 min-w-50 p-3 rounded-xl border-none ring-2 ring-orange-100 focus:ring-orange-500 outline-none"
              value={tempItem.name}
              onChange={(e) => setTempItem({...tempItem, name: e.target.value})}
            />
            <input 
              type="number"
              placeholder="Precio (S/)"
              className="w-32 p-3 rounded-xl border-none ring-2 ring-orange-100 focus:ring-orange-500 outline-none"
              value={tempItem.price}
              onChange={(e) => setTempItem({...tempItem, price: e.target.value})}
            />
            <div className="flex gap-2">
              <button onClick={handleSave} className="bg-orange-500 text-white p-3 rounded-xl hover:bg-orange-600 transition-colors">
                <Save size={20} />
              </button>
              <button onClick={() => setEditingId(null)} className="bg-slate-200 text-slate-600 p-3 rounded-xl hover:bg-slate-300 transition-colors">
                <X size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menu.map((item) => (
          <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            {editingId === item.id ? (
              <div className="space-y-3">
                <input 
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none" 
                  value={tempItem.name} 
                  onChange={e => setTempItem({...tempItem, name: e.target.value})}
                />
                <div className="flex gap-2">
                  <input 
                    className="flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none" 
                    type="number"
                    value={tempItem.price} 
                    onChange={e => setTempItem({...tempItem, price: e.target.value})}
                  />
                  <button onClick={handleSave} className="bg-green-500 text-white px-3 rounded-lg"><Save size={18}/></button>
                  <button onClick={() => setEditingId(null)} className="bg-slate-100 text-slate-400 px-3 rounded-lg"><X size={18}/></button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-800">{item.name}</h4>
                  <p className="text-orange-600 font-black tracking-tight">S/ {item.price.toFixed(2)}</p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => handleEdit(item)}
                    className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit2 size={18}/>
                  </button>
                  <button 
                    onClick={() => { if(window.confirm('¿Eliminar plato?')) deleteMenuItem(item.id) }}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={18}/>
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};