# Proyecto Multi-Vistas - Registro, Login y Dashboard

Aplicación web minimalista con sistema de registro, inicio de sesión y dashboard.

## 📁 Estructura del Proyecto

```
modulos-js/
├── css/
│   └── styles.css          # Estilos minimalistas compartidos
├── js/
│   ├── storage.js          # Módulo de almacenamiento (localStorage)
│   ├── validaciones.js     # Módulo de validaciones
│   ├── registro.js         # Lógica de registro
│   ├── login.js            # Lógica de login
│   └── dashboard.js        # Lógica del dashboard
├── registro.html           # Página de registro
├── login.html              # Página de inicio de sesión
└── dashboard.html          # Panel de control
```

## 🚀 Características

- ✅ **Registro de usuarios** con validación de datos
- ✅ **Inicio de sesión** con verificación de credenciales
- ✅ **Dashboard protegido** que requiere autenticación
- ✅ **Diseño minimalista** y responsive
- ✅ **Módulos JavaScript** organizados y reutilizables
- ✅ **Almacenamiento local** con localStorage

## 🎨 Funcionalidades

### Registro (`registro.html`)
- Formulario con nombre, email y contraseña
- Validaciones:
  - Nombre mínimo 3 caracteres
  - Email con formato válido
  - Contraseña mínimo 6 caracteres
- Previene duplicación de emails
- Redirige automáticamente al dashboard

### Login (`login.html`)
- Formulario con email y contraseña
- Verificación de credenciales
- Mensajes de error específicos
- Redirige al dashboard tras login exitoso

### Dashboard (`dashboard.html`)
- Muestra información del usuario logueado
- Botón para cerrar sesión
- Protección: redirige a login si no hay sesión activa

## 📦 Uso

1. Abre `registro.html` en tu navegador para crear una cuenta
2. O abre `login.html` si ya tienes una cuenta
3. Accede al dashboard tras iniciar sesión

## 🛠️ Tecnologías

- HTML5
- CSS3 (diseño minimalista con gradientes)
- JavaScript ES6+ (módulos)
- LocalStorage para persistencia de datos

## 📝 Notas

- Los datos se almacenan localmente en el navegador
- Las contraseñas se guardan en texto plano (solo para demostración)
- Para producción, implementa encriptación y backend real
