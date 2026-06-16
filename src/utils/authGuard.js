const API_URL = import.meta.env?.VITE_API_URL || 'http://localhost:3000/api'
const TOKEN_KEY = 'token'
const LOGIN_URL = '/login'
const UNAUTHORIZED_URL = '/401'

export function getAuthToken() {
	return localStorage.getItem(TOKEN_KEY)
}

export function setAuthToken(token) {
	if (token) {
		localStorage.setItem(TOKEN_KEY, token)
		return
	}

	clearAuthToken()
}

export function clearAuthToken() {
	localStorage.removeItem(TOKEN_KEY)
}

export function redirectToLogin() {
	window.location.replace(LOGIN_URL)
}

export function redirectToUnauthorized() {
	window.location.replace(UNAUTHORIZED_URL)
}

export async function ensureAuthenticated() {
	const token = getAuthToken()

	if (!token) {
		redirectToUnauthorized()
		return null
	}

	try {
		const response = await fetch(`${API_URL}/auth/me`, {
			headers: {
				Authorization: `Bearer ${token}`,
			},
			cache: 'no-store',
		})

		if (!response.ok) {
			throw new Error(`Auth validation failed with status ${response.status}`)
		}

		return await response.json().catch(() => null)
	} catch (error) {
		console.error('Auth guard failed:', error)
		clearAuthToken()
		redirectToUnauthorized()
		return null
	}
}
