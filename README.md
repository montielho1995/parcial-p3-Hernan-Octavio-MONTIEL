# Parcial P3 – Módulo de Registro y Login

**Materia:** Programación III – Desarrollo Frontend  
**Institución:** CENT 35 – Tecnicatura Superior en Desarrollo de Software  
**Entrega:** 26-06-2026
**Profesora:** Silvana PAEZ JIMENEZ
**Alumno:** Hernan Octavio MONTIEL

---

## Descripción del proyecto

Módulo de registro y autenticación de usuarios construido con **HTML, CSS y JavaScript puro** (sin frameworks ni backend). Permite registrar nuevos usuarios con validaciones completas y simula la comunicación con un servidor usando `async/await`. Los datos se persisten en `localStorage`.

---

## Instrucciones para ejecutar

1. Clonar o descargar el repositorio.
2. Abrir el archivo `index.html` directamente en el navegador (doble clic o arrastrar al browser).
3. No se requiere instalación adicional ni servidor.

---



## Estructura del proyecto

```
/parcial-p3
│── index.html   → Estructura HTML: formularios de registro y login con tabs
│── styles.css   → Estilos con Flexbox, variables CSS, diseño responsivo
│── app.js       → Lógica: validaciones, async/await, localStorage, DOM
│── README.md    → Este archivo
```

---

## Funciones principales (esquema del código)

| Función | Responsabilidad |
|---|---|
| `fakeRequest(data)` | Simula una petición a servidor con `Promise` + `setTimeout` |
| `getUsuarios()` | Lee el array de usuarios desde `localStorage` |
| `saveUsuarios(arr)` | Guarda el array de usuarios en `localStorage` |
| `setMsg(el, texto, tipo)` | Muestra mensajes de estado (loading / success / error) en la UI |
| `setError(input, span, msg)` | Marca un campo como inválido y muestra el mensaje debajo |
| `clearError(input, span)` | Limpia el estado de error de un campo |
| `validarRegistro(campos)` | Valida todos los campos del formulario de registro; retorna `true/false` |
| `registrar(event)` | Manejador `async` del submit de registro: valida → simula request → persiste |
| `validarLogin(...)` | Valida email y contraseña del formulario de login |
| `login(event)` | Manejador `async` del submit de login: valida → simula request → autentica |
| `initTabs()` | Gestiona el cambio entre paneles Registro/Login |
| `initTogglePw()` | Activa los botones de mostrar/ocultar contraseña |

---

## Diagrama de flujo

### Proceso de Registro

https://miro.com/app/board/uXjVHF0WZZY=/?moveToWidget=3458764676640728741&cot=14

### Proceso de Login

https://miro.com/app/board/uXjVHF0WZZY=/?moveToWidget=3458764676678024566&cot=14


## Tecnologías utilizadas

- HTML5 semántico
- CSS3 con Flexbox y variables personalizadas
- JavaScript ES6+ (`async/await`, `Promise`, `localStorage`, `arrow functions`)
- Sin frameworks, sin instalaciones, sin backend
