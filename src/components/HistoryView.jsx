import { useState } from 'react';
import { useRestaurantStore } from '../store/useRestaurantStore';
import { DollarSign, Calendar, Search, FileDown, Filter, X, User } from 'lucide-react';
// Mantenemos los imports por si la instalación local funciona
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const HistoryView = () => {
  const history = useRestaurantStore((state) => state.history);
  const [filterTable, setFilterTable] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // LÓGICA DE FILTRADO (POR MESA Y RANGO DE FECHAS)
  const filteredHistory = history.filter(sale => {
    const matchesTable = sale.tableName.toLowerCase().includes(filterTable.toLowerCase());
    if (!sale.date) return matchesTable;
    
    const datePart = sale.date.split(',')[0]; 
    const [day, month, year] = datePart.split('/').map(Number);
    const saleDateObj = new Date(year, month - 1, day);
    
    const start = startDate ? new Date(startDate + 'T00:00:00') : null;
    const end = endDate ? new Date(endDate + 'T23:59:59') : null;

    let matchesDate = true;
    if (start) matchesDate = matchesDate && saleDateObj >= start;
    if (end) matchesDate = matchesDate && saleDateObj <= end;

    return matchesTable && matchesDate;
  });

  const totalFiltered = filteredHistory.reduce((acc, sale) => acc + sale.total, 0);

  // --- FUNCIÓN DE EXPORTACIÓN BLINDADA CON SEGUIMIENTO DE PERSONAL ---
  const exportToPDF = () => {
    try {
      const SelectedjsPDF = window.jspdf ? window.jspdf.jsPDF : jsPDF;
      
      if (!SelectedjsPDF) {
        alert("Error: La librería PDF aún no carga. Revisa tu conexión.");
        return;
      }

      const doc = new SelectedjsPDF();
      
      doc.setFontSize(18);
      doc.setTextColor(40);
      doc.text("REPORTE DE VENTAS - RESTOSOFT", 14, 20);
      
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text(`Fecha de emisión: ${new Date().toLocaleString('es-PE')}`, 14, 30);
      doc.text(`Rango filtrado: ${startDate || 'Inicio'} hasta ${endDate || 'Hoy'}`, 14, 35);
      doc.text(`Monto Total Filtrado: S/ ${totalFiltered.toFixed(2)}`, 14, 40);

      // Agregamos "Atendido por" a las columnas del PDF
      const tableColumn = ["Fecha / Hora", "Mesa", "Atendido por", "Resumen", "Total"];
      const tableRows = filteredHistory.map(sale => [
        sale.date,
        sale.tableName,
        sale.processedBy || 'Sistema', // Nueva columna de personal
        `${sale.items.length} ítems`,
        `S/ ${sale.total.toFixed(2)}`
      ]);

      doc.autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: 45,
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [249, 115, 22], textColor: [255, 255, 255] },
        alternateRowStyles: { fillColor: [245, 245, 245] }
      });

      doc.save(`Reporte_Auditoria_RestoSoft_${new Date().toISOString().slice(0,10)}.pdf`);
    } catch (error) {
      console.error("Error al generar PDF:", error);
      alert("No se pudo generar el PDF. Revisa la consola.");
    }
  };

  const clearFilters = () => {
    setFilterTable('');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Historial de Ventas</h2>
          <p className="text-slate-500">Gestión de auditoría y reportes diarios</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <div className="bg-green-100 p-4 rounded-2xl flex items-center gap-4 border border-green-200">
            <div className="bg-green-500 p-2 rounded-lg text-white shadow-sm">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-[10px] text-green-700 font-black uppercase">Total en Filtro</p>
              <p className="text-2xl font-black text-green-800">S/ {totalFiltered.toFixed(2)}</p>
            </div>
          </div>
          
          <button 
            onClick={exportToPDF}
            className="bg-slate-900 hover:bg-slate-800 text-white px-8 rounded-2xl flex items-center gap-2 font-bold transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            <FileDown size={20} /> Exportar PDF
          </button>
        </div>
      </header>

      <div className="mb-8 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-slate-400 mb-2">
          <Filter size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">Filtros de búsqueda</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text"
              placeholder="Buscar mesa..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-orange-500 text-sm"
              value={filterTable}
              onChange={(e) => setFilterTable(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400">DESDE:</span>
            <input 
              type="date"
              className="bg-transparent border-none text-sm focus:ring-0 p-2 w-full"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400">HASTA:</span>
            <input 
              type="date"
              className="bg-transparent border-none text-sm focus:ring-0 p-2 w-full"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>

        {(filterTable || startDate || endDate) && (
          <button 
            onClick={clearFilters}
            className="text-xs font-bold text-orange-500 flex items-center gap-1 hover:text-orange-600 transition-colors"
          >
            <X size={14} /> Limpiar filtros
          </button>
        )}
      </div>

      <div className="bg-white rounded-4xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
            <tr>
              <th className="p-5">Fecha / Hora</th>
              <th className="p-5 text-center">Mesa</th>
              <th className="p-5">Atendido por</th>
              <th className="p-5">Resumen</th>
              <th className="p-5 text-right">Total Cobrado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filteredHistory.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-20 text-center text-slate-300 italic">
                  No se encontraron ventas con los criterios seleccionados.
                </td>
              </tr>
            ) : (
              filteredHistory.map((sale) => (
                <tr key={sale.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5 text-slate-600 font-medium">
                    <div className="flex items-center gap-3">
                      <Calendar size={16} className="text-slate-300" />
                      {sale.date}
                    </div>
                  </td>
                  <td className="p-5 text-center">
                    <span className="bg-slate-900 text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter">
                      {sale.tableName}
                    </span>
                  </td>
                  {/* NUEVA CELDA: Nombre del Personal */}
                  <td className="p-5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                        <User size={12} className="text-orange-600" />
                      </div>
                      <span className="text-xs font-bold text-slate-700">
                        {sale.processedBy || 'Sistema'}
                      </span>
                    </div>
                  </td>
                  <td className="p-5 text-slate-400 text-xs italic">
                    {sale.items.length} productos procesados
                  </td>
                  <td className="p-5 text-right font-black text-slate-800 text-lg tracking-tighter">
                    S/ {sale.total.toFixed(2)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};