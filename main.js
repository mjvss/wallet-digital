/* ================================================================
   CONFIGURACIÓN GLOBAL
   ================================================================ */
/* FUNCIÓN PARA GUARDAR EL SALDO INICIAL EN LOCALSTORAGE SI NO EXISTE (60000) */
let saldo = localStorage.getItem('miSaldo') ? parseFloat(localStorage.getItem('miSaldo')) : 60000;
localStorage.setItem('miSaldo', saldo);

/* A: FUNCIÓN REUTILIZABLE PARA MOSTRAR ALERTAS TIPO SUCCESS O DANGER EN BOOTSTRAP */
function mostrarAlerta(mensaje, tipo) {
  var alerta = $('#alerta-general');

  // Resetear clases para asegurar que el color sea correcto
  alerta.removeClass('alert-success alert-danger');

  // Agregar la clase sucess o danger según el tipo
  alerta.addClass('alert-' + tipo);

  // Cambiar el texto
  alerta.text(mensaje);

  // Mostrar la alerta con jQuery
  alerta.show();

  // Ocultar automáticamente después de 3 segundos (Opcional pero recomendado)
  setTimeout(function () {
    alerta.hide();
  }, 3000);
}

/* ================================================================
   LOGIN.HTML
   ================================================================ */
// Esperamos a que el DOM esté listo para asegurarnos de que los elementos existen antes de manipularlos
$(document).ready(function () {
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
const btnDepositar = document.getElementById('btn-depositar');
const btnEnviar = document.getElementById('btn-enviar');
const btnMovimientos = document.getElementById('btn-movimientos');

// TEXTO DE SALDO
const displaySaldo = document.getElementById('saldo-cuenta');

// MOSTRAR EL SALDO ACTUAL EN LA PANTALLA (Si el elemento existe)
if (displaySaldo) {
  displaySaldo.innerText = `$${saldo}`;
}

// FUNCION DE NAVEGACIÓN REUTILIZABLE
function navegar(nombrePantalla, rutaArchivo) {
  alert(`Redirigiendo a: ${nombrePantalla}`);
  window.location.href = rutaArchivo;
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

/* ================================================================
   DEPOSIT.HTML
   ================================================================ */

// FUNCION JQUERY PARA ACTUALIZAR EL SALDO EN PANTALLA
$(document).ready(function () {
  function updateBalance() {
    $('#saldoDisplay').text(saldo.toFixed(2));
  }

  // Llamamos a esta función al cargar la página para mostrar el saldo actual
  updateBalance();

  // EVENTO DEL BOTÓN DEPOSITAR
  $(document).ready(function () {
    function updateBalance() {
      $('#saldoDisplay').text(saldo.toFixed(2));
    }

    updateBalance();
    $('#depositBtn').click(function () {
      var amount = parseFloat($('#amountInput').val());

      // Validamos que el monto sea un número positivo
      if (!isNaN(amount) && amount > 0) {
        // Unimos: "Texto" + variable + "Texto"
        mostrarAlerta('Has depositado $' + amount + ' exitosamente. Redirigiendo...', 'success');

        // Redirigir después de 2 segundos
        setTimeout(function () {
          window.location.href = 'menu.html';
        }, 2000);
      } else {
        // Caso de error
        mostrarAlerta('Monto inválido. Por favor ingrese un número positivo.', 'danger');
      }
    });
  });

  // EVENTO DEL BOTÓN RETIRAR
  $('#withdrawBtn').click(function () {
    var amount = parseFloat($('#amountInput').val());
    if (!isNaN(amount) && amount > 0 && amount <= saldo) {
      saldo -= amount;
      updateBalance();
      $('#amountInput').val('');
      mostrarAlerta('Retiro exitoso!', 'success');
    } else {
      mostrarAlerta('Cantidad no válida. Ingrese un número válido dentro de su saldo.', 'danger');
    }
  });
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
  const nombre = $('#nuevoNombre').val();
  if (nombre.trim() !== '') {
    mostrarAlerta(`Contacto "${nombre}" agregado correctamente.`, 'success');
    $('#formNuevoContacto').hide();
    $('#nuevoNombre').val(''); // Limpiar campo
  } else {
    mostrarAlerta('El nombre es obligatorio.', 'danger');
  }
});

// JQUERY PARA FILTRAR CONTACTOS
$(document).ready(function () {
  $('#searchContact').on('keyup', function () {
    var value = $(this).val().toLowerCase();
    $('#contact-list li').filter(function () {
      $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
    });
  });
});

// JQUERY PARA SELECCIONAR CONTACTO Y MOSTRAR BOTÓN DE ENVIAR DINERO
$(document).ready(function () {
  // Al hacer click en un contacto
  $('#contact-list li').on('click', function () {
    // A. Gestionar estilo visual
    $('#contact-list li').removeClass('seleccionado'); // Desmarcar todos
    $(this).addClass('seleccionado'); // Marcar el clickeado

    // Mostrar el botón de enviar
    $('#sendMoneyBtn').show();

    // Log para verificar
    console.log('Seleccionaste a: ' + $(this).text().trim());
  });
});

// ENVIAR DINERO A CONTACTO SELECCIONADO CON VALIDACIONES

$('#sendMoneyBtn').click(function () {
  // Verificar que hay alguien seleccionado
  var contactoSeleccionado = $('.seleccionado').find('.contact-name').text();
  if (!contactoSeleccionado) {
    mostrarAlerta('Por favor selecciona un contacto primero.', 'danger');
    return;
  }

  // Pedir monto
  let montoTexto = prompt(`¿Cuánto dinero deseas enviar a ${contactoSeleccionado}?`);

  // Si el usuario cancela el prompt, montoTexto es null
  if (montoTexto === null) return;
  let monto = parseFloat(montoTexto);

  // Validaciones
  if (isNaN(monto) || monto <= 0) {
    mostrarAlerta('Monto inválido.', 'danger');
    return;
  }

  if (monto > saldo) {
    mostrarAlerta(`Fondos insuficientes. Solo tienes $${saldo}`, 'danger');
    return;
  }

  // Proceso exitoso
  saldo -= monto;
  localStorage.setItem('miSaldo', saldo); // GUARDAR EL NUEVO SALDO

  // Mostrar mensaje de éxito
  mostrarAlerta(`Transferencia de $${monto} a ${contactoSeleccionado} exitosa.`, 'success');

  // Actualizar saldo visualmente si existe el elemento en esta pantalla
  if (typeof updateBalance === 'function') updateBalance();
});

/* ================================================================
   TRANSACTIONS.HTML
   ================================================================ */

// ARRAY DE DATOS (BBDD FICTICIA)
const movimientos = [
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

$(document).ready(function () {
  // Solo ejecutamos esto si existe la lista en la pantalla actual
  if ($('#lista-movimientos').length > 0) {
    // FUNCIÓN PARA MOSTRAR MOVIMIENTOS
    function cargarMovimientos(filtro) {
      // Limpiar la lista actual para no duplicar
      $('#lista-movimientos').empty();
      // Recorrer el array
      movimientos.forEach(function (mov) {
        // Si el filtro es "todos" O coincide con el tipo
        if (filtro === 'todos' || mov.tipo === filtro) {
          // Verde para ingresos, Rojo para gastos
          let claseColor = mov.tipo === 'ingreso' ? 'text-success' : 'text-danger';
          let signo = mov.tipo === 'ingreso' ? '+' : '-';

          // Crear el HTML del item
          // Usamos "Template Strings" (las comillas invertidas ` `) para hacerlo fácil
          let htmlItem = `
                        <li class="list-group-item d-flex justify-content-between align-items-center">
                            <div>
                                <strong>${mov.nombre}</strong><br>
                                <small class="text-muted">${mov.fecha}</small>
                            </div>
                            <span class="font-weight-bold ${claseColor}">
                                ${signo} $${mov.monto}
                            </span>
                        </li>
                    `;
          // Insertarlo en el HTML
          $('#lista-movimientos').append(htmlItem);
        }
      });
    }

    // CARGA INICIAL
    // Al entrar a la página, cargamos "todos"
    cargarMovimientos('todos');

    // EVENTO DE FILTRO
    // Cuando el usuario cambia el select, recargamos la lista
    $('#filtro-tipo').change(function () {
      var valorSeleccionado = $(this).val(); // 'todos', 'ingreso' o 'gasto'
      cargarMovimientos(valorSeleccionado);
    });
  }
});
