

const registerForm = document.getElementById("registerForm");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const registerMessage = document.getElementById("registerMessage");

// INDICADOR DE SEGURIDAD DE CONTRASEÑA

password.addEventListener("input", () => {

    const value = password.value;
    let score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    const levels = [
        { width: "0%", text: "Seguridad de la contraseña" },
        { width: "20%", text: "Muy débil" },
        { width: "40%", text: "Débil" },
        { width: "60%", text: "Aceptable" },
        { width: "80%", text: "Buena" },
        { width: "100%", text: "Muy segura" }
    ];

    strengthBar.style.width = levels[score].width;
    strengthText.textContent = levels[score].text;

    const colors = [
        "#e74c3c",
        "#e74c3c",
        "#e67e22",
        "#f1c40f",
        "#27ae60",
        "#16845d"
    ];

    strengthBar.style.background = colors[score];

});


// VALIDACIÓN DEL FORMULARIO

registerForm.addEventListener("submit", (event) => {

    event.preventDefault();

    registerMessage.textContent = "";
    registerMessage.className = "register-message";

    const passwordValue = password.value;
    const confirmValue = confirmPassword.value;

    // Verificar coincidencia

    if (passwordValue !== confirmValue) {

        registerMessage.textContent =
            "Las contraseñas no coinciden. Verifique nuevamente.";

        registerMessage.classList.add("error");

        confirmPassword.focus();

        return;
    }

    // Verificar longitud

    if (passwordValue.length < 8) {

        registerMessage.textContent =
            "La contraseña debe tener mínimo 8 caracteres.";

        registerMessage.classList.add("error");

        password.focus();

        return;
    }

    // Simulación de registro

    registerMessage.textContent =
        "Solicitud validada correctamente. El registro está listo para conectarse al sistema.";

    registerMessage.classList.add("success");

    // No se guarda la contraseña ni se crea una cuenta real.
});
