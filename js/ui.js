import { crearNotificador } from './notificador.js';

export const mostrarNotificacion = crearNotificador();

export function limpiarFormulario() {
  document.getElementById('inputNombre').value = '';
  document.getElementById('inputDept').value = '';
  document.getElementById('inputSalario').value = '';
  document.getElementById('inputAntiguedad').value = '';
  document.getElementById('inputNombre').focus();
}

export function resetearReporte() {
  document.getElementById('filtroMin').value = '';
  document.getElementById('filtroMax').value = '';
  document.getElementById('tablaReporte').innerHTML = '<div class="estado-vacio">Ingresa un rango de salarios</div>';
  document.getElementById('totalNomina').style.display = 'none';
}

export function renderizarLista(empleados) {
  const listContainer = document.getElementById('listaEmpleados');
  if (empleados.length === 0) {
    listContainer.innerHTML = '<div class="estado-vacio"><div class="icono">👥</div>Agrega empleados con el formulario</div>';
    return;
  }

  const maxSalario = Math.max(...empleados.map(e => e.salario));
  listContainer.innerHTML = empleados.map(emp => {
    const porcentaje = maxSalario > 0 ? (emp.salario / maxSalario) * 100 : 0;
    const deptClass = `dept-${emp.departamento}`;
    return `
      <div class="empleado-item">
        <div class="emp-info">
          <h3>${emp.nombre}</h3>
          <div class="empleado-detalle">
            <span class="badge-dept ${deptClass}">${emp.departamento.toUpperCase()}</span>
            · $${emp.salario.toLocaleString()} · ${emp.antiguedad} año${emp.antiguedad !== 1 ? 's' : ''}
          </div>
          <div class="barra-salario">
            <div class="barra-relleno" style="width: ${porcentaje}%"></div>
          </div>
        </div>
        <div class="empleado-acciones">
          <button class="btn-eliminar" data-id="${emp.id}">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

export function actualizarEstadisticas(stats) {
  document.getElementById('statTotal').textContent = stats.total;
  document.getElementById('statPromSalario').textContent = `$${stats.promSalario.toLocaleString('es-ES', {maximumFractionDigits: 0})}`;
  document.getElementById('statMasAntiguo').textContent = stats.masAntiguo;
  document.getElementById('statMayorSalario').textContent = stats.mayorSalario;
}

export function actualizarHistorial(historial) {
  const historialLista = document.getElementById('historialLista');
  if (historial.length === 0) {
    historialLista.innerHTML = '<div class="estado-vacio">Sin eventos</div>';
    return;
  }
  historialLista.innerHTML = historial.map(item => `
    <div class="historial-item">
      <span class="hist-dot">●</span>
      <span>${item.descripcion}</span>
      <span class="hist-hora">${item.hora}</span>
    </div>
  `).join('');
}
