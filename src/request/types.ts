export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

export interface RequestConfig {
  showLoading?: boolean
  showError?: boolean
  timeout?: number
}

export interface PaginationParams {
  page: number
  size: number
}

export interface PaginationResponse<T> {
  list: T[]
  total: number
  page: number
  size: number
}