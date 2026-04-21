import ResponseData from '~/models/ResponseData'

interface RequestOptions {
  headers?: Record<string, string>
  params?: Record<string, string | number | boolean>
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

class ApiClient {
  private baseURL: string

  constructor(baseURL: string) {
    this.baseURL = baseURL
  }

  private getToken(): string | null {
    // useCookie fonctionne SSR + client
    return useCookie('auth_token').value ?? null
  }

  private async request<T>(
    endpoint: string,
    options: RequestOptions & { method?: HttpMethod; body?: unknown } = {}
  ): Promise<ResponseData<T>> {
    const method = options.method ?? 'GET'
    const url    = `${this.baseURL}${endpoint}`
    const token  = this.getToken()

    try {
      const response = await $fetch<T>(url, {
        method,
        body:   options.body as BodyInit | undefined,
        params: options.params,
        headers: {
          'Accept':           'application/json',
          'Content-Type':     'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
          ...options.headers,
        },
      })

      return ResponseData.fromSuccessResponse<T>(response)

    } catch (error: unknown) {
      console.error(`API Error [${method}] ${url}`, error)

      if (error !== null && typeof error === 'object' && 'response' in error) {
        const fetchError = error as { response: { status: number; _data: unknown } }
        return ResponseData.fromErrorResponse<T>(
          fetchError.response._data,
          fetchError.response.status
        )
      }

      return ResponseData.fromCustomError<T>(
        error instanceof Error ? error.message : 'Erreur inconnue',
        null
      )
    }
  }

  get<T = unknown>(endpoint: string, options: RequestOptions = {}) {
    return this.request<T>(endpoint, { ...options, method: 'GET' })
  }
  post<T = unknown>(endpoint: string, data?: unknown, options: RequestOptions = {}) {
    return this.request<T>(endpoint, { ...options, method: 'POST', body: data })
  }
  put<T = unknown>(endpoint: string, data?: unknown, options: RequestOptions = {}) {
    return this.request<T>(endpoint, { ...options, method: 'PUT', body: data })
  }
  patch<T = unknown>(endpoint: string, data?: unknown, options: RequestOptions = {}) {
    return this.request<T>(endpoint, { ...options, method: 'PATCH', body: data })
  }
  delete<T = unknown>(endpoint: string, options: RequestOptions = {}) {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' })
  }
}

export const useApiClient = (): ApiClient => {
  return new ApiClient('/api')
}