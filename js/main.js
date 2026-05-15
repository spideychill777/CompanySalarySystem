import { crearGestor } from './gestor.js';
import { mostrarNotificacion, limpiarFormulario, renderizarLista, actualizarEstadisticas, actualizarHistorial, resetearReporte } from './ui.js';

const gestor = crearGestor();
const listaEmpleadosEl = document.getElementById('listaEmpleados');
const btnAgregar = document.getElementById('btnAgregar');
const btnLimpiarFormulario = document.getElementById('btnLimpiarFormulario');
const btnLimpiarHistorial = document.getElementById('btnLimpiarHistorial');
const btnGenerar = document.getElementById('btnGenerar');
const btnReset = document.getElementById('btnReset');
const inputBuscar = document.getElementById('inputBuscar');
const filtroMin = document.getElementById('filtroMin');
const filtroMax = document.getElementById('filtroMax');
const filtrosDept = document.querySelectorAll('.filtro-btn');

function actualizarVista() {
  renderizarLista(gestor.obtenerEmpleados());
  actualizarEstadisticas(gestor.estadisticas());
  actualizarHistorial(gestor.obtenerHistorial());
}

function agregarEmpleado() {
  const nombre = document.getElementById('inputNombre').value.trim();
  const dept = document.getElementById('inputDept').value;
  const salario = parseFloat(document.getElementById('inputSalario').value);
  const antiguedad = parseInt(document.getElementById('inputAntiguedad').value) || 0;

  if (!nombre || !dept || Number.isNaN(salario) || salario <= 0 || antiguedad < 0) {
    mostrarNotificacion('Completa todos los campos y usa un salario mayor a 0', 'error');
    return;
  }

  gestor.agregar({ nombre, departamento: dept, salario, antiguedad });
  mostrarNotificacion(`✓ ${nombre} agregado correctamente`, 'ok');
  limpiarFormulario();
  actualizarVista();
}

function eliminarEmpleado(id) {
  const empleado = gestor.obtenerEmpleados().find(e => e.id === id);
  if (!empleado) return;
  if (!confirm(`¿Eliminar a ${empleado.nombre}?`)) return;
  gestor.eliminar(id);
  mostrarNotificacion(`⚠ ${empleado.nombre} eliminado`, 'warning');
  actualizarVista();
}

function buscarEmpleados(texto) {
  const resultados = gestor.buscar(texto);
  renderizarLista(resultados);
}

function filtrarPorDept(dept, button) {
  filtrosDept.forEach(btn => btn.classList.remove('activo'));
  button.classList.add('activo');
  renderizarLista(gestor.filtrarDept(dept));
}

function generarReporte() {
  const min = parseFloat(filtroMin.value) || 0;
  const max = parseFloat(filtroMax.value) || Infinity;
  const empleados = gestor.obtenerEmpleados();
  const filtrados = empleados.filter(e => e.salario >= min && e.salario <= max);

  if (filtrados.length === 0) {
    document.getElementById('tablaReporte').innerHTML = '<div class="estado-vacio">Sin resultados en rango</div>';
    document.getElementById('totalNomina').style.display = 'none';
    return;
  }

  const totalNomina = filtrados.reduce((sum, e) => sum + e.salario, 0);
  const filas = filtrados.map(emp => {
    const porcentaje = ((emp.salario / totalNomina) * 100).toFixed(1);
    return `
      <tr>
        <td>${emp.nombre}</td>
        <td><span class="badge-dept dept-${emp.departamento}">${emp.departamento}</span></td>
        <td>$${emp.salario.toLocaleString()}</td>
        <td>${emp.antiguedad}</td>
        <td>${porcentaje}%</td>
      </tr>
    `;
  }).join('');

  document.getElementById('tablaReporte').innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Departamento</th>
          <th>Salario</th>
          <th>Antigüedad</th>
          <th>% Total</th>
        </tr>
      </thead>
      <tbody>
        ${filas}
      </tbody>
    </table>
  `;

  document.getElementById('totalNomina').textContent = `Total Nómina: $${totalNomina.toLocaleString()}`;
  document.getElementById('totalNomina').style.display = 'block';
}

function limpiarHistorialUI() {
  gestor.limpiarHistorial();
  mostrarNotificacion('Historial limpiado', 'info');
  actualizarHistorial(gestor.obtenerHistorial());
}

function setupEventListeners() {
  btnAgregar.addEventListener('click', agregarEmpleado);
  btnLimpiarFormulario.addEventListener('click', limpiarFormulario);
  btnLimpiarHistorial.addEventListener('click', limpiarHistorialUI);
  btnGenerar.addEventListener('click', generarReporte);
  btnReset.addEventListener('click', () => {
    resetearReporte();
    renderizarLista(gestor.obtenerEmpleados());
  });
  inputBuscar.addEventListener('input', e => buscarEmpleados(e.target.value));

  filtrosDept.forEach(btn => {
    btn.addEventListener('click', () => filtrarPorDept(btn.dataset.dept, btn));
  });

  listaEmpleadosEl.addEventListener('click', event => {
    const eliminarBoton = event.target.closest('.btn-eliminar');
    if (!eliminarBoton) return;
    eliminarEmpleado(Number(eliminarBoton.dataset.id));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  actualizarVista();
  resetearReporte();
});
