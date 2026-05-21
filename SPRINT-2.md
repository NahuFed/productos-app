## Sprint 2 - Historias de Usuario

### HU1 - Validacion de datos en backend (backend)
**Historia de Usuario**

Como usuario,
quiero que el sistema valide los datos que ingreso al crear o editar registros,
para evitar guardar informacion incorrecta o incompleta.

**Criterios de aceptacion**

- No se permite crear un registro con campos obligatorios vacios
- Se validan los tipos de datos de cada campo
- Se aplican reglas de negocio simples (ej: valores positivos)
- Si la validacion falla:
	- Se responde con codigo 400
	- Se devuelve un mensaje de error claro
- No se guardan datos invalidos

### HU2 - Manejo de errores de la API (backend)
**Historia de Usuario**

Como desarrollador frontend,
quiero recibir respuestas claras y consistentes ante errores de la API,
para poder manejar correctamente los fallos en la aplicacion.

**Criterios de aceptacion**

- Se utilizan codigos HTTP correctos:
	- 400 -> error de validacion
	- 404 -> recurso no encontrado
	- 500 -> error interno
- Las respuestas de error tienen formato JSON consistente
- Al solicitar un recurso inexistente:
	- Se devuelve 404
- No se exponen errores internos sin procesar

### HU3 - Validacion de formularios en frontend (frontend)
**Historia de Usuario**

Como usuario,
quiero que los formularios validen los datos antes de enviarlos,
para evitar cometer errores al cargar informacion.

**Criterios de aceptacion**

- No se permite enviar el formulario con datos invalidos
- Se muestran mensajes de error visibles en la interfaz
- Se validan campos obligatorios y tipos de datos
- No se realiza la request al backend si hay errores
- El usuario puede corregir los datos facilmente

### HU4 - Feedback visual al usuario (frontend)
**Historia de Usuario**

Como usuario,
quiero recibir mensajes claros de exito o error al realizar acciones,
para entender el resultado de mis operaciones.

**Criterios de aceptacion**

- Al crear o editar un registro correctamente:
	- Se muestra un mensaje de exito
- Ante un error:
	- Se muestra un mensaje de error visible
- Los mensajes son claros y comprensibles
- Los mensajes se actualizan o desaparecen correctamente

### HU5 - Confirmacion de eliminacion (frontend)
**Historia de Usuario**

Como usuario,
quiero confirmar antes de eliminar un registro,
para evitar eliminar informacion accidentalmente.

**Criterios de aceptacion**

- Se solicita confirmacion antes de eliminar
- Si el usuario cancela:
	- No se elimina el registro
- Si el usuario confirma:
	- Se elimina correctamente
- La lista se actualiza luego de la eliminacion
- Se informa el resultado de la accion

### HU6 - Uso de errores personalizados (backend)
**Historia de Usuario**

Como desarrollador,
quiero utilizar errores personalizados basados en clases que extienden Error,
para manejar de forma consistente y reutilizable los errores del sistema.

**Criterios de aceptacion**

- Existe al menos una clase que extiende Error (AppError o similar)
- Se implementan al menos dos errores especificos (ej: ValidationError, NotFoundError)
- En la logica del backend:
	- No se utiliza throw new Error directamente
	- Se utilizan las clases definidas
- Existe un manejo centralizado de errores (middleware o funcion comun)
- Todas las respuestas de error:
	- Mantienen un formato consistente
	- Incluyen mensaje claro y codigo HTTP adecuado