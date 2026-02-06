import { useState } from 'react';
import { useRestaurantStore } from '../store/useRestaurantStore';
import { Lock, User, UtensilsCrossed, AlertCircle } from 'lucide-react';

export const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  
  // Extraemos la función login del Store
  const login = useRestaurantStore((state) => state.login);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(false);

    // Intentamos autenticar con las credenciales ingresadas
    const success = login(username, password);

    if (!success) {
      setError(true);
      // Efecto de vibración simple o alerta
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white p-10 rounded-[3rem] w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-500">
        
        {/* ENCABEZADO DEL LOGIN */}
        <div className="text-center mb-10">
          <div className="bg-orange-500 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-orange-500/30 rotate-3">
            <UtensilsCrossed className="text-white" size={40} />
          </div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter italic">RestoSoft</h1>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">
            Sistema de Gestión Gastronómica
          </p>
        </div>
        
        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-500 transition-colors">
              <User size={22} />
            </div>
            <input 
              required
              className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent rounded-3xl outline-none focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all text-slate-700 font-medium" 
              placeholder="Usuario" 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
            />
          </div>

          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-500 transition-colors">
              <Lock size={22} />
            </div>
            <input 
              required
              type="password" 
              className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent rounded-3xl outline-none focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all text-slate-700 font-medium" 
              placeholder="Contraseña" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
            />
          </div>

          {/* MENSAJE DE ERROR */}
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center gap-3 animate-in slide-in-from-top-2 duration-300">
              <AlertCircle size={18} />
              <p className="text-xs font-bold uppercase">Credenciales incorrectas</p>
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-3xl font-black text-sm uppercase tracking-widest transition-all active:scale-95 shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2 mt-4"
          >
            Ingresar al Sistema
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">
            Acceso restringido para personal autorizado
          </p>
        </div>
      </div>
    </div>
  );
};