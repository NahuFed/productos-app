/**
 * Módulo de utilidades HTTP.
 *
 * Provee funciones para procesar respuestas de fetch de forma consistente:
 * - Parsea el body de la respuesta una sola vez
 * - Maneja errores del backend (errores de negocio)
 * - Evita duplicar lógica en la capa de API
 *
 * Mejora la separación de responsabilidades y la mantenibilidad del código.
 */


// Función para procesar respuestas de fetch, lanzando errores con mensajes claros
export async function parseResponse(response) {
  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error('Invalid server response');
  }

  //en el caso de que sea un estado 300 o 400, la API devuelve un mensaje de error en el body, por eso se parsea el body antes de verificar el estado de la respuesta, para poder mostrar ese mensaje de error al usuario en caso de que la respuesta no sea exitosa.
  if (!response.ok) {
    //borrar el console.log cuando se termine de testear la función, lo dejo para ver el mensaje de error que devuelve la API
    console.log('Respuesta de la Api', data);
    throw new Error(data?.message || data?.error || 'Request failed');
  }

  return data;
}