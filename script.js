const formulario = document.getElementById('formularioRegistro');
const usuarioInput = document.getElementById('usuario');
const correoInput = document.getElementById('correo');
const paisSelect = document.getElementById('pais');
const codigoTelefonoInput = document.getElementById('codigoTelefono');
const numeroTelefonoInput = document.getElementById('numeroTelefono');
const passwordInput = document.getElementById('password');
const confirmarPasswordInput = document.getElementById('confirmarPassword');

const codigosPorPais = {
    VE: '+58',
    CO: '+57',
    AR: '+54',
    MX: '+52',
    ES: '+34',
    US: '+1',
    CL: '+56',
    PE: '+51',
    EC: '+593',
    BO: '+591',
    PY: '+595',
    UY: '+598',
    BR: '+55',
    PA: '+507',
    CR: '+506',
    DO: '+1',
    GT: '+502',
    HN: '+504',
    SV: '+503',
    NI: '+505',
    CA: '+1',
    GB: '+44',
    DE: '+49',
    FR: '+33',
    IT: '+39',
    PT: '+351',
    JP: '+81',
    KR: '+82'
};

const dominiosPermitidos = [
    'gmail.com', 'googlemail.com',
    'outlook.com', 'hotmail.com', 'live.com', 'msn.com',
    'yahoo.com', 'ymail.com', 'rocketmail.com',
    'icloud.com', 'me.com', 'mac.com',
    'zohomail.com', 'zoho.com',
    'aol.com', 'aim.com'
];

const contrasenasDebiles = [
    '123456', '1234567', '12345678', '123456789',
    'abc123', 'password', 'qwerty', 'qwerty123', 'admin123'
];

const camposTocados = {
    usuario: false,
    correo: false,
    pais: false,
    telefono: false,
    password: false,
    confirmarPassword: false
};

function mostrarResultado(input, errorElemento, mensajeError) {
    if (mensajeError === '') {
        input.classList.remove('error');
        input.classList.add('valido');
        errorElemento.textContent = '';
        errorElemento.classList.remove('visible');
        return true;
    } else {
        input.classList.remove('valido');
        input.classList.add('error');
        errorElemento.textContent = mensajeError;
        errorElemento.classList.add('visible');
        return false;
    }
}

function validarUsuario() {
    const valor = usuarioInput.value;

    if (valor.length === 0) {
        return 'Escribe un nombre de usuario.';
    }
    if (valor.length > 16) {
        return 'Maximo 16 caracteres';
    }
    if (!/^[A-Za-z0-9]+$/.test(valor)) {
        return 'Debe estar unido y sin caracteres como ,.+/*\'¿ ni espacios.';
    }
    if (!/[A-Za-z]/.test(valor) || !/\d/.test(valor)) {
        return 'Debe incluir 1 numero y 1 letra. Maximo 16 caracteres';
    }
    if (!/[a-z]/.test(valor)) {
        return 'No puede estar todo en mayúsculas. Debe incluir minúsculas.';
    }
    return '';
}

function validarCorreo() {
    const correo = correoInput.value.trim();

    if (correo === '') {
        return 'Escribe un correo electrónico.';
    }
    if (correo.length > 254) {
        return 'El correo no puede pasar de 254 caracteres.';
    }

    const partes = correo.split('@');
    if (partes.length !== 2) {
        return 'El correo debe tener exactamente una @.';
    }

    const local = partes[0];
    const dominio = partes[1].toLowerCase();

    if (local === '' || dominio === '') {
        return 'Falta la parte antes o después de la @.';
    }
    if (local.length > 64) {
        return 'La parte antes de la @ tiene máximo 64 caracteres.';
    }
    if (/\s/.test(local)) {
        return 'El correo no puede tener espacios.';
    }
    if (local.startsWith('-') || local.startsWith('.') || local.endsWith('.')) {
        return 'No puede empezar con guion o punto ni terminar con punto.';
    }
    if (local.includes('..')) {
        return 'No puede tener dos puntos seguidos (..).';
    }
    if (!/^[A-Za-z0-9._%+-]+$/.test(local)) {
        return 'La parte antes de la @ tiene caracteres no permitidos.';
    }
    if (dominio.length > 255 || !dominio.includes('.')) {
        return 'El dominio del correo no es válido.';
    }

    const trozosDominio = dominio.split('.');
    for (let i = 0; i < trozosDominio.length; i++) {
        const trozo = trozosDominio[i];
        if (trozo.length === 0 || trozo.length > 63) {
            return 'Cada parte del dominio debe tener entre 1 y 63 caracteres.';
        }
        if (trozo.startsWith('-') || trozo.endsWith('-') || !/^[a-z0-9-]+$/.test(trozo)) {
            return 'El dominio tiene caracteres o guiones no válidos.';
        }
    }

    const tld = trozosDominio[trozosDominio.length - 1];
    if (tld.length < 2 || !/^[a-z]+$/.test(tld)) {
        return 'La terminación del dominio debe tener al menos 2 letras.';
    }

    if (!dominiosPermitidos.includes(dominio)) {
        return 'Solo se aceptan correos de Gmail, Outlook/Hotmail, Yahoo, iCloud, Zoho o AOL.';
    }

    return '';
}

function validarPais() {
    if (paisSelect.value === '') {
        return 'Selecciona un país.';
    }
    return '';
}

function validarTelefono() {
    const pais = paisSelect.value;
    const numero = numeroTelefonoInput.value.trim();

    if (pais === '') {
        return 'Selecciona primero un país.';
    }
    if (numero === '') {
        return 'Escribe un número de teléfono.';
    }
    if (!/^\d+$/.test(numero)) {
        return 'Solo se aceptan números.';
    }
    if (/^(\d)\1+$/.test(numero)) {
        return 'No se aceptan números repetidos de un solo dígito.';
    }

    if (pais === 'VE') {
        if (numero.length !== 10) {
            return 'En Venezuela debe tener exactamente 10 números.';
        }
        const inicio = numero.slice(0, 3);
        const prefijosValidos = ['212', '414', '412', '416', '422', '424', '426'];
        if (!prefijosValidos.includes(inicio)) {
            return 'Debe comenzar por 212, 414, 412, 416, 422, 424 o 426.';
        }
        const resto = numero.slice(3);
        if (/^(\d)\1+$/.test(resto)) {
            return 'El resto del número no puede ser un solo dígito repetido.';
        }
        return '';
    }

    if (numero.length < 7 || numero.length > 15) {
        return 'Ingresa un número entre 7 y 15 dígitos.';
    }

    return '';
}

function validarPassword() {
    const pass = passwordInput.value;

    if (pass === '') {
        return 'Escribe una contraseña.';
    }
    if (pass.length < 6) {
        return 'La contraseña debe tener mínimo 6 caracteres.';
    }
    if (contrasenasDebiles.includes(pass.toLowerCase())) {
        return 'Esa contraseña es muy fácil de adivinar.';
    }
    return '';
}

function validarConfirmarPassword() {
    const confirmar = confirmarPasswordInput.value;
    const pass = passwordInput.value;

    if (confirmar === '') {
        return 'Confirma tu contraseña.';
    }
    if (confirmar !== pass) {
        return 'La confirmación debe ser igual a la contraseña.';
    }
    return '';
}

function revisarUsuario(forzar = false) {
    if (!forzar && !camposTocados.usuario) return true;
    return mostrarResultado(usuarioInput, document.getElementById('errorUsuario'), validarUsuario());
}

function revisarCorreo(forzar = false) {
    if (!forzar && !camposTocados.correo) return true;
    return mostrarResultado(correoInput, document.getElementById('errorCorreo'), validarCorreo());
}

function revisarPais(forzar = false) {
    if (!forzar && !camposTocados.pais) return true;
    return mostrarResultado(paisSelect, document.getElementById('errorPais'), validarPais());
}

function revisarTelefono(forzar = false) {
    if (!forzar && !camposTocados.telefono) return true;
    return mostrarResultado(numeroTelefonoInput, document.getElementById('errorTelefono'), validarTelefono());
}

function revisarPassword(forzar = false) {
    if (!forzar && !camposTocados.password) return true;
    const ok = mostrarResultado(passwordInput, document.getElementById('errorPassword'), validarPassword());
    if (camposTocados.confirmarPassword || forzar) {
        revisarConfirmarPassword(true);
    }
    return ok;
}

function revisarConfirmarPassword(forzar = false) {
    if (!forzar && !camposTocados.confirmarPassword) return true;
    return mostrarResultado(confirmarPasswordInput, document.getElementById('errorConfirmarPassword'), validarConfirmarPassword());
}

paisSelect.addEventListener('change', () => {
    codigoTelefonoInput.value = codigosPorPais[paisSelect.value] || '';
    camposTocados.pais = true;
    revisarPais(true);
    if (camposTocados.telefono) {
        revisarTelefono(true);
    }
});

usuarioInput.addEventListener('blur', () => {
    if (usuarioInput.value.length > 0) {
        camposTocados.usuario = true;
        revisarUsuario(true);
    }
});
usuarioInput.addEventListener('input', () => {
    if (camposTocados.usuario) revisarUsuario(true);
});

correoInput.addEventListener('blur', () => {
    if (correoInput.value.length > 0) {
        camposTocados.correo = true;
        revisarCorreo(true);
    }
});
correoInput.addEventListener('input', () => {
    if (camposTocados.correo) revisarCorreo(true);
});

numeroTelefonoInput.addEventListener('blur', () => {
    if (numeroTelefonoInput.value.length > 0) {
        camposTocados.telefono = true;
        revisarTelefono(true);
    }
});
numeroTelefonoInput.addEventListener('input', () => {
    if (camposTocados.telefono) revisarTelefono(true);
});

passwordInput.addEventListener('blur', () => {
    if (passwordInput.value.length > 0) {
        camposTocados.password = true;
        revisarPassword(true);
    }
});
passwordInput.addEventListener('input', () => {
    if (camposTocados.password) revisarPassword(true);
});

confirmarPasswordInput.addEventListener('blur', () => {
    if (confirmarPasswordInput.value.length > 0) {
        camposTocados.confirmarPassword = true;
        revisarConfirmarPassword(true);
    }
});
confirmarPasswordInput.addEventListener('input', () => {
    if (camposTocados.confirmarPassword) revisarConfirmarPassword(true);
});

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    camposTocados.usuario = true;
    camposTocados.correo = true;
    camposTocados.pais = true;
    camposTocados.telefono = true;
    camposTocados.password = true;
    camposTocados.confirmarPassword = true;

    const todoBien =
        revisarUsuario(true) &&
        revisarCorreo(true) &&
        revisarPais(true) &&
        revisarTelefono(true) &&
        revisarPassword(true) &&
        revisarConfirmarPassword(true);

    if (todoBien) {
        alert('Registro completado correctamente.');
    }
});