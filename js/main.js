function crearNotificador() {
let contador = 0 

return function(mensaje, tipo) {
    contador = contador + 1
    console.log("notificacion numero: " + contador) 

    let div = document.createElement("div")
    div.className = "notif notif-" + tipo
    div.textContent = mensaje

    let area = document.getElementById("notifArea")
    area.appendChild(div)

    setTimeout(function() {
    div.remove()
    }, 3000)
}
}

const mostrarNotificacion = crearNotificador()
function crearGestor() {
let _empleados = []
let _historial = []

function obtenerHora() {
    let ahora = new Date()
    let h = ahora.getHours()
    let m = ahora.getMinutes()
    let s = ahora.getSeconds()
    if (h < 10) h = "0" + h
    if (m < 10) m = "0" + m
    if (s < 10) s = "0" + s
    return h + ":" + m + ":" + s
}

return {
    agregar:function(empleado, callback) { 
    _empleados.push(empleado)

    _historial.push({
        texto: "Se agregó a " + empleado.nombre,
        hora: obtenerHora()
    })

    if (typeof callback == "function") {
        callback(empleado)
    }
    renderizarLista(this.obtenerEmpleados())
    actualizarEstadisticas()
    actualizarHistorial()
    }
}
    function eliminar(id, callback) {
    let encontrado = null
    for (let i = 0; i < _empleados.length; i++) {
        if (_empleados[i].id == id) {
        encontrado = _empleados[i]
        }
    }
    }
    // uso filter para crear un nuevo array sin ese empleado
    _empleados = _empleados.filter(function(emp) {
        return emp.id != id
    })

    if (encontrado != null) {
        _historial.push({
        texto: "Se eliminó a " + encontrado.nombre,
        hora: obtenerHora()
        })
    }

    if (typeof callback == "function") {
        callback(encontrado)
    }

    renderizarLista(this.obtenerEmpleados())
    actualizarEstadisticas()
    actualizarHistorial()
    }

    //Chicos vamos a intentar comentar las funciones lo mas que podamos para que sea legible el codigo, y podamos comprender mejor el codigo. att: Daniel.