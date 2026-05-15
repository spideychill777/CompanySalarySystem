export function crearNotificador() {
  let contador = 0;

  return function(mensaje, tipo = 'info') {
    contador++;
    const notif = document.createElement('div');
    notif.className = `notif notif-${tipo}`;
    notif.textContent = mensaje;
    notif.id = `notif-${contador}`;
    document.getElementById('notifArea').appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
  };
}
