/*   Registro y Login */

"use strict";

/*  Simula petición a servidor */
function fakeRequest(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), 1000);
  });
}

/*  Utilidades de localStorage */
function getUsuarios() {
  return JSON.parse(localStorage.getItem("usuarios") || "[]");
}

function saveUsuarios(usuarios) {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

/*  Utilidades de mensajes en pantalla */
function setMsg(el, texto, tipo) {
  el.textContent = texto;
  el.className = "msg " + (tipo || "");
}

function clearMsg(el) {
  el.textContent = "";
  el.className = "msg";
}

/* Mostrar / limpiar error de campo */
function setError(inputEl, spanEl, mensaje) {
  spanEl.textContent = mensaje;
  inputEl.classList.add("invalid");
}

function clearError(inputEl, spanEl) {
  spanEl.textContent = "";
  inputEl.classList.remove("invalid");
}

/* Validaciones de registro */
function validarRegistro(campos) {
  let valido = true;

  // Nombre
  if (!campos.nombre.value.trim()) {
    setError(campos.nombre, campos.errores.nombre, "El nombre y apellido son obligatorios.");
    valido = false;
  } else {
    clearError(campos.nombre, campos.errores.nombre);
  }

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!campos.email.value.trim()) {
    setError(campos.email, campos.errores.email, "El email es obligatorio.");
    valido = false;
  } else if (!emailRegex.test(campos.email.value.trim())) {
    setError(campos.email, campos.errores.email, "El formato del email no es válido.");
    valido = false;
  } else {
    clearError(campos.email, campos.errores.email);
  }

  /* Contraseña: mínimo 8 caracteres + al menos un número*/
  const pwRegex = /^(?=.*\d).{8,}$/;
  if (!campos.password.value) {
    setError(campos.password, campos.errores.password, "La contraseña es obligatoria.");
    valido = false;
  } else if (!pwRegex.test(campos.password.value)) {
    setError(campos.password, campos.errores.password, "La contraseña debe tener al menos 8 caracteres e incluir un número.");
    valido = false;
  } else {
    clearError(campos.password, campos.errores.password);
  }

  /* Confirmación de contraseña */
  if (!campos.confirmPw.value) {
    setError(campos.confirmPw, campos.errores.confirmPw, "Debés confirmar la contraseña.");
    valido = false;
  } else if (campos.confirmPw.value !== campos.password.value) {
    setError(campos.confirmPw, campos.errores.confirmPw, "Las contraseñas no coinciden.");
    valido = false;
  } else {
    clearError(campos.confirmPw, campos.errores.confirmPw);
  }

  /* Fecha de nacimiento → mayor de 18 años */
  if (!campos.fechaNac.value) {
    setError(campos.fechaNac, campos.errores.fechaNac, "La fecha de nacimiento es obligatoria.");
    valido = false;
  } else {
    const hoy = new Date();
    const nac = new Date(campos.fechaNac.value);
    // Calcular edad exacta
    let edad = hoy.getFullYear() - nac.getFullYear();
    const mes = hoy.getMonth() - nac.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nac.getDate())) edad--;

    if (edad < 18) {
      setError(campos.fechaNac, campos.errores.fechaNac, "Debés ser mayor de 18 años para registrarte.");
      valido = false;
    } else {
      clearError(campos.fechaNac, campos.errores.fechaNac);
    }
  }

  /* Términos y condiciones */
  if (!campos.terminos.checked) {
    campos.errores.terminos.textContent = "Debés aceptar los términos y condiciones.";
    valido = false;
  } else {
    campos.errores.terminos.textContent = "";
  }

  return valido;
}

/* Proceso de registro (async/await) */
async function registrar(event) {
  event.preventDefault();

  const campos = {
    nombre:    document.getElementById("nombre"),
    email:     document.getElementById("email-reg"),
    password:  document.getElementById("password-reg"),
    confirmPw: document.getElementById("confirm-pw"),
    fechaNac:  document.getElementById("fecha-nac"),
    terminos:  document.getElementById("terminos"),
    errores: {
      nombre:    document.getElementById("error-nombre"),
      email:     document.getElementById("error-email-reg"),
      password:  document.getElementById("error-password-reg"),
      confirmPw: document.getElementById("error-confirm-pw"),
      fechaNac:  document.getElementById("error-fecha-nac"),
      terminos:  document.getElementById("error-terminos"),
    },
  };

  const msgEl  = document.getElementById("msg-registro");
  const btnEl  = document.getElementById("btn-registro");

  // 1. Validar
  const esValido = validarRegistro(campos);
  if (!esValido) return;

  // 2. Verificar email duplicado
  const usuarios = getUsuarios();
  const emailNorm = campos.email.value.trim().toLowerCase();
  if (usuarios.find((u) => u.email === emailNorm)) {
    setError(campos.email, campos.errores.email, "Este email ya está registrado.");
    return;
  }

  // 3. Simular petición (async/await)
  btnEl.disabled = true;
  setMsg(msgEl, "Cargando...", "loading");

  const nuevoUsuario = {
    nombre:   campos.nombre.value.trim(),
    email:    emailNorm,
    password: campos.password.value,
    fechaNac: campos.fechaNac.value,
  };

  await fakeRequest(nuevoUsuario);

  // 4. Persistir
  usuarios.push(nuevoUsuario);
  saveUsuarios(usuarios);

  // 5. Feedback y reset
  setMsg(msgEl, "Cuenta creada exitosamente. Ya podés iniciar sesión.", "success");
  document.getElementById("form-registro").reset();
  btnEl.disabled = false;
}

/* Validaciones de login */
function validarLogin(emailEl, pwEl, errEmail, errPw) {
  let valido = true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailEl.value.trim()) {
    setError(emailEl, errEmail, "El email es obligatorio.");
    valido = false;
  } else if (!emailRegex.test(emailEl.value.trim())) {
    setError(emailEl, errEmail, "El formato del email no es válido.");
    valido = false;
  } else {
    clearError(emailEl, errEmail);
  }

  if (!pwEl.value) {
    setError(pwEl, errPw, "La contraseña es obligatoria.");
    valido = false;
  } else {
    clearError(pwEl, errPw);
  }

  return valido;
}

/* Proceso de login (async/await) */
async function login(event) {
  event.preventDefault();

  const emailEl  = document.getElementById("email-login");
  const pwEl     = document.getElementById("password-login");
  const errEmail = document.getElementById("error-email-login");
  const errPw    = document.getElementById("error-password-login");
  const msgEl    = document.getElementById("msg-login");
  const btnEl    = document.getElementById("btn-login");

  // 1. Validar campos
  const esValido = validarLogin(emailEl, pwEl, errEmail, errPw);
  if (!esValido) return;

  // 2. Simular petición
  btnEl.disabled = true;
  setMsg(msgEl, "Cargando...", "loading");

  const credenciales = {
    email:    emailEl.value.trim().toLowerCase(),
    password: pwEl.value,
  };

  await fakeRequest(credenciales);

  // 3. Verificar usuario
  const usuarios = getUsuarios();
  const usuario = usuarios.find(
    (u) => u.email === credenciales.email && u.password === credenciales.password
  );

  if (usuario) {
    setMsg(msgEl, ` Bienvenido/a, ${usuario.nombre}. Acceso correcto.`, "success");
    document.getElementById("form-login").reset();
  } else {
    setMsg(msgEl, " Email o contraseña incorrectos. Verificá tus datos.", "error");
  }

  btnEl.disabled = false;
}

/* Tabs */
function initTabs() {
  const tabs   = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("aria-controls");

      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      panels.forEach((p) => p.classList.add("hidden"));

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      document.getElementById(target).classList.remove("hidden");

      // Limpiar mensajes al cambiar de panel
      document.querySelectorAll(".msg").forEach((m) => clearMsg(m));
    });
  });
}

/* Mostrar/ocultar contraseña */
function initTogglePw() {
  document.querySelectorAll(".toggle-pw").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      if (input.type === "password") {
        input.type = "text";
        
        btn.setAttribute("aria-label", "Ocultar contraseña");
      } else {
        input.type = "password";
        btn.textContent = "👁";
        btn.setAttribute("aria-label", "Mostrar contraseña");
      }
    });
  });
}

/*Init */
document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  initTogglePw();

  document.getElementById("form-registro").addEventListener("submit", registrar);
  document.getElementById("form-login").addEventListener("submit", login);
});
