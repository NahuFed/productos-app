📦 Sprint 2 – Historias de Usuario 

🧩 HU1 – Validación de datos en backend (backend)
Historia de Usuario

Como usuario,
quiero que el sistema valide los datos que ingreso al crear o editar registros,
para evitar guardar información incorrecta o incompleta.

✅ Criterios de aceptación

No se permite crear un registro con campos obligatorios vacíos
Se validan los tipos de datos de cada campo
Se aplican reglas de negocio simples (ej: valores positivos)
Si la validación falla:

Se responde con código 400
Se devuelve un mensaje de error claro


No se guardan datos inválidos


🧩 HU2 – Manejo de errores de la API (backend)
Historia de Usuario

Como desarrollador frontend,
quiero recibir respuestas claras y consistentes ante errores de la API,
para poder manejar correctamente los fallos en la aplicación.

✅ Criterios de aceptación

Se utilizan códigos HTTP correctos:

400 → error de validación
404 → recurso no encontrado
500 → error interno


Las respuestas de error tienen formato JSON consistente
Al solicitar un recurso inexistente:

Se devuelve 404


No se exponen errores internos sin procesar


🧩 HU3 – Validación de formularios en frontend (frontend)
Historia de Usuario

Como usuario,
quiero que los formularios validen los datos antes de enviarlos,
para evitar cometer errores al cargar información.

✅ Criterios de aceptación

No se permite enviar el formulario con datos inválidos
Se muestran mensajes de error visibles en la interfaz
Se validan campos obligatorios y tipos de datos
No se realiza la request al backend si hay errores
El usuario puede corregir los datos fácilmente


🧩 HU4 – Feedback visual al usuario (frontend)
Historia de Usuario

Como usuario,
quiero recibir mensajes claros de éxito o error al realizar acciones,
para entender el resultado de mis operaciones.

✅ Criterios de aceptación

Al crear o editar un registro correctamente:

Se muestra un mensaje de éxito


Ante un error:

Se muestra un mensaje de error visible


Los mensajes son claros y comprensibles
Los mensajes se actualizan o desaparecen correctamente


🧩 HU5 – Confirmación de eliminación (frontend)
Historia de Usuario

Como usuario,
quiero confirmar antes de eliminar un registro,
para evitar eliminar información accidentalmente.

✅ Criterios de aceptación

Se solicita confirmación antes de eliminar
Si el usuario cancela:

No se elimina el registro


Si el usuario confirma:

Se elimina correctamente


La lista se actualiza luego de la eliminación
Se informa el resultado de la acción


🧩 HU6 – Uso de errores personalizados (backend)
Historia de Usuario

Como desarrollador,
quiero utilizar errores personalizados basados en clases que extienden Error,
para manejar de forma consistente y reutilizable los errores del sistema.

✅ Criterios de aceptación

Existe al menos una clase que extiende Error (AppError o similar)
Se implementan al menos dos errores específicos (ej: ValidationError, NotFoundError)
En la lógica del backend:

No se utiliza throw new Error directamente
Se utilizan las clases definidas


Existe un manejo centralizado de errores (middleware o función común)
Todas las respuestas de error:

Mantienen un formato consistente
Incluyen mensaje claro y código HTTP adecuado