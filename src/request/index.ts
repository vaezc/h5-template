import axios from 'axios'
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig
} from 'axios'
import type { ApiResponse, RequestConfig } from './types'
import { REQUEST_CONFIG, ERROR_MESSAGES } from './config'

class Request {
  private instance: AxiosInstance
  private loading = false

  constructor() {
    this.instance = axios.create({
      baseURL: REQUEST_CONFIG.BASE_URL,
      timeout: REQUEST_CONFIG.TIMEOUT,
      headers: {
        'Content-Type': 'application/json'
      }
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // 请求拦截器
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        // 添加 token
        const token = localStorage.getItem('token')
        if (token && config.headers) {
          config.headers[REQUEST_CONFIG.TOKEN_KEY] = `${REQUEST_CONFIG.TOKEN_PREFIX}${token}`
        }

        // 显示加载状态
        const requestConfig = config as InternalAxiosRequestConfig & RequestConfig
        if (requestConfig.showLoading !== false) {
          this.showLoading()
        }

        console.log('Request:', config)
        return config
      },
      (error) => {
        this.hideLoading()
        console.error('Request Error:', error)
        return Promise.reject(error)
      }
    )

    // 响应拦截器
    this.instance.interceptors.response.use(
      (response: AxiosResponse<ApiResponse>) => {
        this.hideLoading()

        const { data } = response

        // 成功响应
        if (data.code === REQUEST_CONFIG.SUCCESS_CODE) {
          return response
        }

        // 业务错误
        const requestConfig = response.config as AxiosRequestConfig & RequestConfig
        if (requestConfig.showError !== false) {
          this.showError(data.message || '请求失败')
        }

        return Promise.reject(new Error(data.message || '请求失败'))
      },
      (error) => {
        this.hideLoading()

        let message = ERROR_MESSAGES.NETWORK_ERROR

        if (error.response) {
          const { status } = error.response
          switch (status) {
            case 401:
              message = ERROR_MESSAGES.UNAUTHORIZED
              this.handleUnauthorized()
              break
            case 403:
              message = ERROR_MESSAGES.FORBIDDEN
              break
            case 404:
              message = ERROR_MESSAGES.NOT_FOUND
              break
            case 500:
              message = ERROR_MESSAGES.SERVER_ERROR
              break
            default:
              message = error.response.data?.message || ERROR_MESSAGES.NETWORK_ERROR
          }
        } else if (error.code === 'ECONNABORTED') {
          message = ERROR_MESSAGES.TIMEOUT_ERROR
        }

        const requestConfig = error.config as AxiosRequestConfig & RequestConfig
        if (requestConfig?.showError !== false) {
          this.showError(message)
        }

        console.error('Response Error:', error)
        return Promise.reject(error)
      }
    )
  }

  private showLoading() {
    if (!this.loading) {
      this.loading = true
      // 这里可以集成具体的 loading 组件或库
      console.log('Loading...')
    }
  }

  private hideLoading() {
    if (this.loading) {
      this.loading = false
      // 这里可以隐藏 loading 组件
      console.log('Loading complete')
    }
  }

  private showError(message: string) {
    // 这里可以集成具体的错误提示组件或库
    console.error('Error:', message)
    // 例如: Toast.show(message) 或 message.error(message)
  }

  private handleUnauthorized() {
    // 清除本地存储的用户信息
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')

    // 跳转到登录页
    // 这里可以根据路由库进行跳转
    console.log('Redirect to login page')
    // 例如: window.location.href = '/login'
  }

  // GET 请求
  get<T = unknown>(url: string, config?: AxiosRequestConfig & RequestConfig): Promise<ApiResponse<T>> {
    return this.instance.get(url, config)
  }

  // POST 请求
  post<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig & RequestConfig): Promise<ApiResponse<T>> {
    return this.instance.post(url, data, config)
  }

  // PUT 请求
  put<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig & RequestConfig): Promise<ApiResponse<T>> {
    return this.instance.put(url, data, config)
  }

  // DELETE 请求
  delete<T = unknown>(url: string, config?: AxiosRequestConfig & RequestConfig): Promise<ApiResponse<T>> {
    return this.instance.delete(url, config)
  }

  // PATCH 请求
  patch<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig & RequestConfig): Promise<ApiResponse<T>> {
    return this.instance.patch(url, data, config)
  }

  // 上传文件
  upload<T = unknown>(url: string, formData: FormData, config?: AxiosRequestConfig & RequestConfig): Promise<ApiResponse<T>> {
    return this.instance.post(url, formData, {
      ...config,
      headers: {
        'Content-Type': 'multipart/form-data',
        ...config?.headers
      }
    })
  }
}

export const request = new Request()
export default request