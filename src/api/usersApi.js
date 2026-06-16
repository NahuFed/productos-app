import { parseResponse } from '../utils/http.js'
import { getAuthToken } from '../utils/authGuard.js'

const API_URL = import.meta.env?.VITE_API_URL || 'http://localhost:3000/api'

function getAuthHeaders() {
  const token = getAuthToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function getUsers() {
  const response = await fetch(`${API_URL}/users`, { headers: getAuthHeaders() })
  return await parseResponse(response)
}

export async function getUserById(id) {
  const response = await fetch(`${API_URL}/users/${id}`, { headers: getAuthHeaders() })
  return await parseResponse(response)
}

export async function postUser(user) {
  const response = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(user),
  })
  return await parseResponse(response)
}

export async function updateUser(id, user) {
  const response = await fetch(`${API_URL}/users/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(user),
  })
  return await parseResponse(response)
}

export async function deleteUser(id) {
  const response = await fetch(`${API_URL}/users/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })
  return await parseResponse(response)
}