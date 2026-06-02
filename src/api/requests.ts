import { config } from '@/utils/config'
import { ApiErrorResponseType } from '@/types/api'

type FetchRequestParamsBase<T> = {
  queryParams?: URLSearchParams
  offset?: number
  body?: T
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'
  /**
   * Skip authentication header injection for this request.
   * Useful for public endpoints that don't require auth.
   */
  noAuth?: boolean
}

type FetchRequestParamsWithMethod<T> = FetchRequestParamsBase<T> & {
  fetchParams?: Omit<RequestInit, 'body'>
}

type FetchRequestParamsNoMethod<T> = FetchRequestParamsBase<T> & {
  fetchParams?: Omit<RequestInit, 'body' | 'method'>
}

type FetchRequestParamsDownload<T> = FetchRequestParamsBase<T> & {
  fetchParams?: Omit<RequestInit, 'offset'>
}

/**
 * Gets the current authentication token.
 * 
 * TODO: Implement this when adding authentication.
 * This function should return the session/access token from your auth provider.
 * 
 * Examples:
 * - JWT from localStorage: () => localStorage.getItem('token')
 * - From auth context/store: () => authStore.getToken()
 * - From auth SDK: () => authSDK.getSessionToken()
 */
const getAuthToken = (): string | null => {
  // TODO: Implement token retrieval from your auth provider
  // return localStorage.getItem('auth_token')
  return null
}

const updateFetchParams = <TBody>({ body, noAuth, fetchParams = {} }: FetchRequestParamsWithMethod<TBody>) => {
  if (!fetchParams.headers) {
    fetchParams.headers = {}
  }

  // AUTH: Inject authorization header if auth is enabled and token exists
  if (!noAuth) {
    const token = getAuthToken()
    if (token) {
      ;(fetchParams.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`
    }
  }

  if (!('Content-Type' in fetchParams!.headers!) && body) {
    ;(fetchParams.headers as Record<string, string>)['Content-Type'] = 'application/json;charset=UTF-8'
  }

  if (body) {
    ;(fetchParams as RequestInit).body = JSON.stringify(body)
  }

  return fetchParams
}

const updateQueryParams = <TBody>(url: string, { queryParams }: FetchRequestParamsWithMethod<TBody>) => {
  // Remove leading and trailing slashes from the url
  if (url.startsWith('/')) {
    url = url.slice(1)
  }
  if (url.endsWith('/')) {
    url = url.slice(0, -1)
  }

  url = queryParams && queryParams.size > 0 ? `${url}?${queryParams}` : `${url}`
  return url
}

const fetchApi = async <TBody = unknown, TResponse = unknown>(
  url: string,
  { queryParams, offset, body, noAuth, fetchParams = {} }: FetchRequestParamsWithMethod<TBody>,
): Promise<TResponse> => {
  url = updateQueryParams(url, { queryParams, offset })
  fetchParams = updateFetchParams({ body, noAuth, fetchParams })

  const res = await fetch(`${config.apiUrl}/${url}`, fetchParams)

  if (!res.ok) {
    const contentType = res.headers.get('content-type')
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error(res.statusText)
    } else {
      const resBody = (await res.json()) as ApiErrorResponseType
      const errorMessage = resBody.error
      throw new Error(errorMessage)
    }
  }

  const resBodyText = await res.text()
  if (resBodyText && resBodyText.length > 0) {
    const resBody = JSON.parse(resBodyText) as TResponse
    return resBody
  }
  return {} as TResponse
}

export const downloadFromApi = async <TBody>(
  url: string,
  {
    body,
    method = 'GET',
    queryParams,
    noAuth = false,
    fetchParams = {},
    overrideFilename,
  }: FetchRequestParamsDownload<TBody> & { overrideFilename?: string } = {},
) => {
  url = updateQueryParams(url, { queryParams })
  fetchParams = updateFetchParams({ noAuth, fetchParams })

  fetchParams.method = method
  if (method === 'POST' && body) {
    fetchParams.body = JSON.stringify(body)
    fetchParams.headers = {
      ...fetchParams.headers,
      'Content-Type': 'application/json',
    }
  }

  const res = await fetch(`${config.apiUrl}/${url}`, fetchParams)

  if (!res.ok) {
    throw new Error('File download failed')
  }

  const contentDisposition = res.headers.get('Content-Disposition')
  let filename = overrideFilename
  if (!filename) {
    filename = contentDisposition
      ? contentDisposition.split('filename=')[1].split(';')[0].replace(/"/g, '')
      : 'data.txt'
  }

  const blobData = await res.blob()
  const blobAsUrl = URL.createObjectURL(blobData)
  const a = document.createElement('a')
  a.style.display = 'none'
  a.href = blobAsUrl
  a.download = filename

  document.body.appendChild(a)
  a.click()

  URL.revokeObjectURL(url)
  a.remove()
}

export const getFromApi = async <T>(
  url: string,
  { queryParams, noAuth = false, fetchParams = {} }: FetchRequestParamsNoMethod<never> = {},
) => {
  ;(fetchParams as RequestInit).method = 'GET'
  return fetchApi<never, T>(url, { queryParams, noAuth, fetchParams })
}

export const postToApi = async <TBody, TResponse>(
  url: string,
  { body, noAuth = false, fetchParams = {} }: FetchRequestParamsNoMethod<TBody> = {},
) => {
  ;(fetchParams as RequestInit).method = 'POST'
  return fetchApi<TBody, TResponse>(url, { body, noAuth, fetchParams })
}

export const patchToApi = async <TBody, TResponse>(
  url: string,
  { body, noAuth = false, fetchParams = {} }: FetchRequestParamsNoMethod<TBody> = {},
) => {
  ;(fetchParams as RequestInit).method = 'PATCH'
  return fetchApi<TBody, TResponse>(url, { body, noAuth, fetchParams })
}

export const putToApi = async <TBody, TResponse>(
  url: string,
  { body, noAuth = false, fetchParams = {} }: FetchRequestParamsNoMethod<TBody> = {},
) => {
  ;(fetchParams as RequestInit).method = 'PUT'
  return fetchApi<TBody, TResponse>(url, { body, noAuth, fetchParams })
}

export const deleteFromApi = async <TResponse>(
  url: string,
  { noAuth = false, fetchParams = {} }: FetchRequestParamsNoMethod<never> = {},
) => {
  ;(fetchParams as RequestInit).method = 'DELETE'
  return fetchApi<never, TResponse>(url, { noAuth, fetchParams })
}
