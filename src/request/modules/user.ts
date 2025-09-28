import request from '../index'
import type { ApiResponse, PaginationParams, PaginationResponse } from '../types'

// 用户列表查询参数
export interface UserListParams extends PaginationParams {
  keyword?: string
  status?: number
}

export interface UserInfo {
  id: number
  username: string
  email: string
  avatar?: string
  phone?: string
  nickname?: string
}

// 用户相关 API
export const userApi = {
  // 获取用户列表
  getUserList(params: UserListParams): Promise<ApiResponse<PaginationResponse<UserInfo>>> {
    return request.get('/user/list', { params })
  }
}