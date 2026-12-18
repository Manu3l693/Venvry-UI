import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'
import * as SecureStore from 'expo-secure-store'

const BASE_URL = process.env.EXPO_PUBLIC_API_URL

console.log('API URL:', BASE_URL)

// ---- the shape every backend error comes in ----
export type FieldError = { field: string; message: string }
export type ApiErrorBody = { message: string; code?: string; errors?: FieldError[] }

// ---- token storage (encrypted on the phone) ----
const ACCESS_KEY = 'venvry_access_token'
const REFRESH_KEY = 'venvry_refresh_token'

export const tokens = {
  getAccess: () => SecureStore.getItemAsync(ACCESS_KEY),
  getRefresh: () => SecureStore.getItemAsync(REFRESH_KEY),
  save: async (access: string, refresh: string) => {
    await SecureStore.setItemAsync(ACCESS_KEY, access)
    await SecureStore.setItemAsync(REFRESH_KEY, refresh)
  },
  clear: async () => {
    await SecureStore.deleteItemAsync(ACCESS_KEY)
    await SecureStore.deleteItemAsync(REFRESH_KEY)
  },
}

// AuthContext registers a function here, so the client can log the user out
// if their session can't be renewed
let onAuthFailure: (() => void) | null = null
export const setOnAuthFailure = (fn: (() => void) | null) => { onAuthFailure = fn }

// ---- the axios instance ----
export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// attach the access token to every request
api.interceptors.request.use(async (config) => {
  const token = await tokens.getAccess()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// ---- silent token refresh ----
let refreshing: Promise<string | null> | null = null

const refreshAccessToken = async (): Promise<string | null> => {
  const refreshToken = await tokens.getRefresh()
  if (!refreshToken) return null
  try {
    // plain axios (not `api`) so this call doesn't trigger the interceptor again
    const { data } = await axios.post(`${BASE_URL}/auth/refresh`, { refreshToken }, { timeout: 15000 })
    await tokens.save(data.accessToken, data.refreshToken)
    return data.accessToken as string
  } catch {
    await tokens.clear()
    onAuthFailure?.()
    return null
  }
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiErrorBody>) => {
    const original = error.config as (InternalAxiosRequestConfig & { _retried?: boolean }) | undefined

    const expired = error.response?.status === 401 && error.response.data?.code === 'TOKEN_EXPIRED'
    if (expired && original && !original._retried) {
      original._retried = true
      // if several requests expire at once, they all wait for one refresh
      refreshing = refreshing ?? refreshAccessToken().finally(() => { refreshing = null })
      const newToken = await refreshing
      if (newToken) {
        original.headers.Authorization = `Bearer ${newToken}`
        return api(original)
      }
    }
    return Promise.reject(error)
  }
)

// ---- helpers for showing errors in the screens ----

// turns ANY failed request into an array of { field, message }
export const getApiErrors = (error: unknown): FieldError[] => {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    const data = error.response?.data
    if (data?.errors?.length) return data.errors
    if (data?.message) return [{ field: 'form', message: data.message }]
    if (!error.response) {
      return [{ field: 'form', message: 'Cannot reach the server. Check your connection.' }]
    }
  }
  return [{ field: 'form', message: 'Something went wrong. Try again.' }]
}

// the messages for one field, e.g. messagesFor(errors, 'password')
export const messagesFor = (errors: FieldError[], field: string): string[] =>
  errors.filter((e) => e.field === field).map((e) => e.message)

// the error code from the backend, e.g. 'EMAIL_NOT_VERIFIED'
export const getErrorCode = (error: unknown): string | undefined =>
  axios.isAxiosError<ApiErrorBody>(error) ? error.response?.data?.code : undefined