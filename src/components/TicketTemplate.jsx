export const printTicket = (sale) => {
  const ticketWindow = window.open('', 'PRINT', 'height=600,width=400');

  ticketWindow.document.write(`
    <html>
      <head>
        <title>Ticket - ${sale.tableName}</title>
        <style>
          body { font-family: 'Courier New', Courier, monospace; width: 80mm; padding: 10px; }
          .text-center { text-align: center; }
          .border-b { border-bottom: 1px dashed black; margin: 10px 0; }
          .flex { display: flex; justify-content: space-between; }
          .total { font-size: 1.2rem; font-weight: bold; }
        </style>
      </head>
      <body>
        <h2 class="text-center">RestoSoft</h2>
        <p class="text-center">S.J.M, Lima - Perú</p>
        <div class="border-b"></div>
        <p>FECHA: ${sale.date}</p>
        <p>MESA: ${sale.tableName}</p>
        <div class="border-b"></div>
        ${sale.items.map(item => `
          <div class="flex">
            <span>1 x ${item.name}</span>
            <span>S/ ${item.price.toFixed(2)}</span>
          </div>
        `).join('')}
        <div class="border-b"></div>
        <div class="flex total">
          <span>TOTAL:</span>
          <span>S/ ${sale.total.toFixed(2)}</span>
        </div>
        <p class="text-center" style="margin-top:20px;">¡Gracias por su visita!</p>
      </body>
    </html>
  `);

  ticketWindow.document.close();
  ticketWindow.focus();
  ticketWindow.print();
  ticketWindow.close();
};