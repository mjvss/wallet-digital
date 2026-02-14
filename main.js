/* ================================================================
   CONFIGURACIÓN GLOBAL
   ================================================================ */
/* FUNCIÓN PARA LEER SALDO. POR DEFECTO, SI NO HAY NADA GUARDADO, SE INICIA EN 60000.
(Esto solo con fines de demostración del ejercicio) */
let saldoGuardado = localStorage.getItem('miSaldo');
var saldo = 60000;

if (saldoGuardado !== null && !isNaN(saldoGuardado)) {
  saldo = parseFloat(saldoGuardado);
} else {
  // Si es la primera vez, guardamos el base
  localStorage.setItem('miSaldo', saldo);
}

// Función para actualizar el texto del saldo en cualquier HTML que lo tenga
function actualizarVistaSaldo() {
  // Si existe el elemento saldo-cuenta (Menú)
  if ($('#saldo-cuenta').length) {
    $('#saldo-cuenta').text('$' + saldo);
  }
  // Si existe el elemento saldoDisplay (Depósito)
  if ($('#saldoDisplay').length) {
    $('#saldoDisplay').text('$' + saldo);
  }
}

$(document).ready(function () {
  // Apenas carga CUALQUIER página, actualizamos el saldo visual
  actualizarVistaSaldo();
});

/* MOSTRAR ALERTAS TIPO SUCCESS O DANGER EN BOOTSTRAP */
function mostrarAlerta(mensaje, tipo) {
  var alerta = $('#alerta-general');

  // Limpiamos clases previas y ponemos la nueva (success o danger)
  alerta.removeClass('alert-success alert-danger');
  alerta.addClass('alert-' + tipo);

  // Ponemos el mensaje y mostramos
  alerta.text(mensaje);
  alerta.show();

  // Ocultar después de 3 segundos
  setTimeout(function () {
    alerta.hide();
  }, 3000);
}

/* ================================================================
   LOGIN.HTML
   ================================================================ */

// Esperamos a que el DOM esté listo para asegurarnos de que los elementos existen antes de manipularlos
$(document).ready(function () {
  actualizarVistaSaldo();

  $('#loginForm').submit(function (event) {
    event.preventDefault();
    var email = $('#email').val();
    var password = $('#password').val();

    // Verificar las credenciales válidas, redirigir a la pantalla de wallet, o mostrar mensaje de error
    if (email === 'ejemplo@correo.com' && password === '12345') {
      window.location.href = '/menu.html';
    } else {
      mostrarAlerta('Usuario o contraseña inválidos. Inténtalo de nuevo.', 'danger');
    }
  });
});

/* ================================================================
   MENU.HTML
   ================================================================ */

// BOTONES
actualizarVistaSaldo();
const btnDepositar = document.getElementById('btn-depositar');
const btnEnviar = document.getElementById('btn-enviar');
const btnMovimientos = document.getElementById('btn-movimientos');

// TEXTO DE SALDO
const displaySaldo = document.getElementById('saldo-cuenta');

// MOSTRAR EL SALDO ACTUAL EN LA PANTALLA (Si el elemento existe)
if (displaySaldo) {
  displaySaldo.innerText = `$${saldo}`;
}

// AGREGAR EVENTOS A LOS BOTONES (Con verificación de existencia para evitar errores si el elemento no está presente)
if (btnDepositar) {
  btnDepositar.addEventListener('click', (e) => {
    e.preventDefault();
    navegar('Depositar', 'deposit.html');
  });
}
if (btnEnviar) {
  btnEnviar.addEventListener('click', (e) => {
    e.preventDefault();
    navegar('Enviar Dinero', 'sendmoney.html');
  });
}
if (btnMovimientos) {
  btnMovimientos.addEventListener('click', (e) => {
    e.preventDefault();
    navegar('Movimientos', 'transactions.html');
  });
}

// Navegación simple usada por los botones del menú
function navegar(titulo, url) {
  // `titulo` se deja por compatibilidad; navegamos a la ruta indicada
  window.location.href = url;
}

/* ================================================================
   DEPOSIT.HTML
   ================================================================ */

// Usamos .submit() para que funcione con Enter
$('#depositForm').submit(function (event) {
  event.preventDefault();

  var inputMonto = $('#amountInput').val();
  var monto = parseFloat(inputMonto);

  if (monto > 0) {
    // Lógica Matemática
    saldo = saldo + monto;

    // Persistencia (Guardar)
    localStorage.setItem('miSaldo', saldo);

    // Actualizar vista inmediatamente
    actualizarVistaSaldo();

    // Limpiar input y mostrar éxito
    $('#amountInput').val('');
    mostrarAlerta('Has depositado $' + monto + ' exitosamente.', 'success');
  } else {
    mostrarAlerta('Debes ingresar un monto válido.', 'danger');
  }
});

/* ================================================================
   SENDMONEY.HTML
   ================================================================ */

// MOSTRAR/OCULTAR FORMULARIO NUEVO CONTACTO CON SELECTORES JQUERY
$('#btnNuevoContacto').click(function () {
  $('#formNuevoContacto').toggle();
});

// GUARDAR NUEVO CONTACTO SIMULADO
$('#btnGuardarContacto').click(function () {
  var nombre = $('#nuevoNombre').val();
  if (nombre !== '') {
    mostrarAlerta('Contacto ' + nombre + ' agregado.', 'success');
    $('#nuevoNombre').val(''); // Limpiar
    $('#formNuevoContacto').hide();
  } else {
    mostrarAlerta('El nombre es obligatorio', 'danger');
  }
});

// BUSCADOR DE CONTACTOS CON JQUERY
$('#searchContact').on('keyup', function () {
  var valor = $(this).val().toLowerCase();

  $('#contact-list li').filter(function () {
    // indexOf devuelve -1 si no encuentra el texto
    var textoLinea = $(this).text().toLowerCase();
    var coincide = textoLinea.indexOf(valor) > -1;

    // toggle(true) muestra, toggle(false) oculta
    $(this).toggle(coincide);
  });
});

// JQUERY PARA SELECCIONAR CONTACTO Y MOSTRAR BOTÓN DE ENVIAR DINERO
// Seleccionar Contacto
$('#contact-list li').click(function () {
  // Quitamos clase a todos, ponemos al clickeado
  $('#contact-list li').removeClass('seleccionado');
  $(this).addClass('seleccionado');
  // Mostramos el botón de enviar
  $('#sendMoneyBtn').show();
});

// ENVIAR DINERO A CONTACTO SELECCIONADO CON VALIDACIONES

$('#sendMoneyBtn').click(function () {
  // Verificar que hay alguien seleccionado
  var contacto = $('.seleccionado').find('.contact-name').text();
  if (!contacto) {
    mostrarAlerta('Por favor selecciona un contacto primero.', 'danger');
    return;
  }

  // Solicitar monto a enviar
  var montoStr = prompt('¿Cuánto deseas enviar a ' + contacto + '?');
  var monto = parseFloat(montoStr);

  if (monto > 0 && monto <= saldo) {
    saldo = saldo - monto;
    localStorage.setItem('miSaldo', saldo);
    actualizarVistaSaldo();
    alert('Transferencia exitosa. Nuevo saldo: $' + saldo);
    window.location.href = 'menu.html';
  } else if (monto > saldo) {
    mostrarAlerta('Fondos insuficientes.', 'danger');
  } else {
    mostrarAlerta('Monto inválido.', 'danger');
  }
});

/* ================================================================
   TRANSACTIONS.HTML
   ================================================================ */

// ARRAY DE DATOS (BBDD FICTICIA)
var movimientos = [
  { id: 1, nombre: 'Arriendo', monto: 400000, tipo: 'gasto', fecha: '2024-02-01' },
  { id: 2, nombre: 'Luz', monto: 100000, tipo: 'gasto', fecha: '2024-02-05' },
  { id: 3, nombre: 'Supermercado', monto: 100000, tipo: 'gasto', fecha: '2024-02-10' },
  { id: 4, nombre: 'Transferencia Recibida', monto: 20000, tipo: 'ingreso', fecha: '2024-02-12' },
  {
    id: 5,
    nombre: 'Sueldo de Programador Front End',
    monto: 5000000,
    tipo: 'ingreso',
    fecha: '2024-02-15',
  },
];

// MOSTRAR LISTA DE MOVIMIENTOS CON FILTRO
function pintarMovimientos(filtro) {
  var lista = $('#lista-movimientos');
  if (lista.length === 0) return;
  lista.empty();

  // Recorrer array
  movimientos.forEach(function (mov) {
    if (filtro === 'todos' || mov.tipo === filtro) {
      // Definir colores y signos
      var color = mov.tipo === 'ingreso' ? 'text-success' : 'text-danger';
      var signo = mov.tipo === 'ingreso' ? '+' : '-';

      // Crear HTML con concatenación
      var html =
        '<li class="list-group-item d-flex justify-content-between align-items-center">' +
        '<span>' +
        mov.nombre +
        '</span>' +
        '<span class="font-weight-bold ' +
        color +
        '">' +
        signo +
        ' $' +
        mov.monto +
        '</span>' +
        '</li>';
      lista.append(html);
    }
  });
}

// Inicializar lista si estamos en transactions.html
pintarMovimientos('todos');

// Evento cambio de filtro
$('#filtro-tipo').change(function () {
  var seleccion = $(this).val();
  pintarMovimientos(seleccion);
});
