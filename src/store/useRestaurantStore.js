import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useRestaurantStore = create(
  persist(
    (set) => ({
      tables: [
        { id: 1, name: "Mesa 1", status: "free", orders: [], createdAt: null },
        { id: 2, name: "Mesa 2", status: "free", orders: [], createdAt: null },
        { id: 3, name: "Mesa 3", status: "free", orders: [], createdAt: null },
        { id: 4, name: "Mesa 4", status: "free", orders: [], createdAt: null },
      ],
      history: [],
      // NUEVO: Array de menú inicial para evitar errores
      menu: [
        { id: 101, name: 'Ceviche Clásico', price: 35 },
        { id: 102, name: 'Lomo Saltado', price: 42 },
        { id: 103, name: 'Chicha Morada 1L', price: 15 },
      ],

      addOrderToTable: (tableId, newOrders) => set((state) => ({
        tables: state.tables.map((t) => 
          t.id === tableId ? { ...t, status: 'occupied', orders: [...t.orders, ...newOrders], createdAt: t.createdAt || Date.now() } : t
        )
      })),

      serveTable: (tableId) => set((state) => ({
        tables: state.tables.map((t) => t.id === tableId ? { ...t, status: 'ready' } : t)
      })),

      completeSale: (tableId) => {
        let newSale = null;
        set((state) => {
          const table = state.tables.find(t => t.id === tableId);
          if (!table || table.orders.length === 0) return state;
          newSale = {
            id: Date.now(),
            tableName: table.name,
            items: [...table.orders],
            total: table.orders.reduce((acc, item) => acc + item.price, 0),
            date: new Date().toLocaleString('es-PE'),
          };
          return {
            history: [newSale, ...state.history],
            tables: state.tables.map((t) => t.id === tableId ? { ...t, status: 'free', orders: [], createdAt: null } : t)
          };
        });
        return newSale;
      },

      // ACCIONES PARA EL MENÚ
      updateMenuItem: (newItem) => set((state) => {
        const exists = state.menu.find(i => i.id === newItem.id);
        return {
          menu: exists 
            ? state.menu.map(i => i.id === newItem.id ? newItem : i) 
            : [...state.menu, { ...newItem, id: Date.now() }]
        };
      }),

      deleteMenuItem: (id) => set((state) => ({
        menu: state.menu.filter(i => i.id !== id)
      })),

      clearTable: (tableId) => set((state) => ({
        tables: state.tables.map((t) => t.id === tableId ? { ...t, status: 'free', orders: [], createdAt: null } : t)
      })),
    }),
    { name: 'restaurant-storage' }
  )
);