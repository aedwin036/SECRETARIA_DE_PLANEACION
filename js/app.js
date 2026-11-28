
const form = document.getElementById('loginForm');

const password = document.getElementById('password');

const togglePassword =
    document.getElementById('togglePassword');

const feedback = document.getElementById('feedback');

const username = document.getElementById('username');

const remember = document.getElementById('remember');


// AÑO AUTOMÁTICO
document.getElementById('year').textContent =
    new Date().getFullYear();


// RECORDAR USUARIO
const savedUser = localStorage.getItem(
    'planeacion_usuario'
);

if (savedUser) {
    username.value = savedUser;
    remember.checked = true;
}


// MOSTRAR Y OCULTAR CONTRASEÑA
togglePassword.addEventListener('click', () => {

    const showing = password.type === 'text';

    password.type = showing ? 'password' : 'text';

    togglePassword.textContent =
        showing ? 'Mostrar' : 'Ocultar';

});


// EVENTO DE INGRESO
form.addEventListener('submit', (event) => {

    event.preventDefault();

    feedback.classList.remove('success');

    // VALIDAR CAMPOS
    if (
        !username.value.trim() ||
        !password.value
    ) {

        feedback.textContent =
            'Por favor, completa el usuario y la contraseña.';

        return;
    }


    // RECORDAR USUARIO
    if (remember.checked) {

        localStorage.setItem(
            'planeacion_usuario',
            username.value.trim()
        );

    } else {

        localStorage.removeItem(
            'planeacion_usuario'
        );

    }


    // MENSAJE DE DEMOSTRACIÓN
    feedback.textContent =
        'Diseño de demostración: conecta el login con un backend para validar el acceso.';

});


// RECUPERAR CONTRASEÑA
document.getElementById('forgotLink')
    .addEventListener('click', (event) => {

        event.preventDefault();

        feedback.classList.remove('success');

        feedback.textContent =
            'Solicita el restablecimiento de tu contraseña al administrador del sistema.';

    });
