import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useRestaurantStore = create(
  persist(
    (set) => ({
      // --- ESTADO DE USUARIO Y ROLES ---
      currentUser: null,

      login: (username, password) => {
        const users = [
          { id: 1, user: 'admin', pass: '123', name: 'Administrador', role: 'admin' },
          { id: 2, user: 'mesero1', pass: '123', name: 'Carlos Mesero', role: 'waiter' },
          { id: 3, user: 'mesero2', pass: '123', name: 'Juan Mesero', role: 'waiter' },
          { id: 4, user: 'mesero3', pass: '123', name: 'Daniel Mesero', role: 'waiter' },
          { id: 5, user: 'loquillo', pass: '123', name: 'Sebastian Mesero', role: 'waiter' },
          { id: 6, user: 'cocina', pass: '123', name: 'Chef Carlos', role: 'chef' }
        ];

        const found = users.find(u => u.user === username && u.pass === password);
        
        if (found) {
          set({ currentUser: found });
          return true;
        }
        return false;
      },

      logout: () => set({ currentUser: null }),

      // --- ESTADO DEL RESTAURANTE (EXPANDIDO A 8 MESAS) ---
      tables: [
        { id: 1, name: "Mesa 1", status: "free", orders: [], createdAt: null },
        { id: 2, name: "Mesa 2", status: "free", orders: [], createdAt: null },
        { id: 3, name: "Mesa 3", status: "free", orders: [], createdAt: null },
        { id: 4, name: "Mesa 4", status: "free", orders: [], createdAt: null },
        { id: 5, name: "Mesa 5", status: "free", orders: [], createdAt: null },
        { id: 6, name: "Mesa 6", status: "free", orders: [], createdAt: null },
        { id: 7, name: "Mesa 7", status: "free", orders: [], createdAt: null },
        { id: 8, name: "Mesa 8", status: "free", orders: [], createdAt: null },
      ],
      history: [],
      menu: [
        { id: 101, name: 'Ceviche Clásico', price: 35 },
        { id: 102, name: 'Lomo Saltado', price: 42 },
        { id: 103, name: 'Chicha Morada 1L', price: 15 },
      ],

      // --- ACCIONES DE OPERACIÓN ---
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
          const currentUser = state.currentUser; 

          if (!table || table.orders.length === 0) return state;

          newSale = {
            id: Date.now(),
            tableName: table.name,
            items: [...table.orders],
            total: table.orders.reduce((acc, item) => acc + item.price, 0),
            date: new Date().toLocaleString('es-PE'),
            processedBy: currentUser ? currentUser.name : 'Sistema', 
          };

          return {
            history: [newSale, ...state.history],
            tables: state.tables.map((t) => 
              t.id === tableId ? { ...t, status: 'free', orders: [], createdAt: null } : t
            )
          };
        });
        return newSale;
      },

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
// memoria de restaurante
    }),
    { 
      name: 'restaurant-storage-v2', // Cambiamos el nombre para resetear la memoria
      version: 1, // Añadimos una versión para asegurar el cambio
    }
  )
);