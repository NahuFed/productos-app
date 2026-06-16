//importamos la URL de la API desde las variables de entorno o usamos un valor por defecto si no está definida
import {parseResponse} from '../utils/http.js'
import { getAuthToken } from '../utils/authGuard.js'
const API_URL = import.meta.env?.VITE_API_URL || 'http://localhost:3000/api'
// Funciones para comunicarse con la API

function getAuthHeaders() {
  const token = getAuthToken()

  return token ? { Authorization: `Bearer ${token}` } : {}
}

//to do: reutilizar la funcion parseResponse para manejar las respuestas de la API en todas las funciones, esto permitirá centralizar el manejo de errores y asegurar que se procesen correctamente las respuestas de la API en toda la aplicación. Actualmente, solo algunas funciones utilizan parseResponse, mientras que otras manejan las respuestas de manera diferente, lo que puede llevar a inconsistencias en el manejo de errores y en la forma en que se procesan los datos devueltos por la API.
export async function getProductos() {
  try {
    const response = await fetch(`${API_URL}/products`, {
      headers: getAuthHeaders(),
    })
    const data = await parseResponse(response)
    console.log('Productos fetched:', data)
    return data
  } catch (error) {
    console.error('Error fetching productos:', error)
    return []
  }
}

export async function getCategorias() {
  try {
    const response = await fetch(`${API_URL}/categories`, {
      headers: getAuthHeaders(),
    })
    const data = await parseResponse(response)
    console.log('Categorías fetched:', data)
    return data
  } catch (error) {
    console.error('Error fetching categorías:', error)
    return []
  }
}

export async function postProducto(producto) {
    const response = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(producto)
    })
    return await parseResponse(response)
}

export async function deleteProducto(id) {
  try {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    })
    await parseResponse(response)
    alert('Producto eliminado exitosamente.')
    return true
  } catch (error) {
    console.error('Error deleting producto:', error)
    return false
  }
}

export async function updateProducto(id, productoEditado) {
  try {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(productoEditado)
    })
    await parseResponse(response)
    alert('Producto editado exitosamente.')
    return true
  } catch (error) {
    console.error('Error updating producto:', error)
    return false
  }
}

export async function getProductoById(id) {
  try {
    const response = await fetch(`${API_URL}/products/${id}`, {
      headers: getAuthHeaders(),
    })
    const producto = await parseResponse(response)
    return producto
  } catch (error) {
    console.error('Error fetching producto by ID:', error)
    return null
  }
}

