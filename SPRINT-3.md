## Sprint 3 - Historias de Usuario

### HU1 - Inicio de sesion con JWT (backend)
**Historia de Usuario**

Como usuario,
quiero iniciar sesión con mi correo electrónico y contraseña,
para obtener un token de acceso y usar la aplicación de forma autenticada.

**Criterios de aceptación**

- El backend recibe `email` y `password` por `POST /auth/login`
- Si las credenciales son correctas:
  - se genera un JWT
  - se devuelve el usuario autenticado
  - se responde con código 200
- Si las credenciales son incorrectas:
  - se responde con código 401
  - se devuelve un mensaje claro sin exponer detalles internos
- El token identifica al usuario en requests posteriores

### HU2 - Formulario de login y persistencia de sesión (frontend)
**Historia de Usuario**

Como usuario,
quiero iniciar sesión desde la interfaz web y mantener mi sesión activa,
para acceder a las secciones protegidas sin volver a autenticarme en cada cambio de pantalla.

**Criterios de aceptación**

- Existe un formulario de login en el frontend
- El formulario valida los datos antes de enviar la request
- Si el login es exitoso:
  - el token se guarda en el cliente
  - el usuario es redirigido al módulo principal
- Si el login falla:
  - se muestra un mensaje de error visible
- La interfaz no rompe el flujo de navegacion luego del acceso

### HU3 - Registro de usuarios (backend)
**Historia de Usuario**

Como usuario nuevo,
quiero poder registrarme en el sistema,
para crear mi cuenta y acceder por primera vez a la aplicación.

**Criterios de aceptación**

- El sistema permite crear un usuario con los datos mínimos requeridos
- No se permite registrar un correo electrónico ya existente
- Si el registro es exitoso:
  - se crea el usuario en la base de datos
  - se devuelve una respuesta satisfactoria
- Si hay errores de validación o duplicación:
  - se responde con un código HTTP adecuado
  - se informa el problema de manera clara

### HU4 - Cierre de sesion (frontend)
**Historia de Usuario**

Como usuario autenticado,
quiero cerrar sesión de forma segura,
para salir de la aplicación y evitar que otra persona use mi cuenta.

**Criterios de aceptación**

- La aplicación permite cerrar sesión desde la interfaz
- Al cerrar sesión:
  - se elimina el token almacenado en el cliente
  - se redirige al usuario a la pantalla de acceso
- La sesión no queda accesible después del logout

### HU5 - Hash de contraseñas con BCrypt
**Historia de Usuario**

Como desarrollador,
quiero almacenar las contraseñas cifradas con BCrypt,
para no guardar credenciales en texto plano y mejorar la seguridad del sistema.

**Criterios de aceptación**

- Las contraseñas se guardan hasheadas en la base de datos
- El sistema no persiste contraseñas en texto plano
- En el login se comparan las contraseñas usando BCrypt
- El proceso de registro y autenticación sigue funcionando correctamente luego de aplicar el hash

### HU6 - Manejo de roles y autorizacion (backend)
**Historia de Usuario**

Como administrador del sistema,
quiero asignar y validar roles de usuario,
para restringir acciones sensibles según el tipo de cuenta.

**Criterios de aceptación**

- Cada usuario tiene un rol definido en la base de datos
- Se distingue al menos entre roles administrativos y de usuario común
- Las rutas o acciones protegidas verifican el rol del usuario autenticado
- Un usuario sin permisos no puede ejecutar acciones reservadas
- Las respuestas ante acceso denegado usan un código HTTP adecuado
