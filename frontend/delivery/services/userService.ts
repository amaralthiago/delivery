import { apiFetch } from './api'
import type { paths } from '@/app/types/api'

// 🔥 Tipo vindo do Swagger
type CreateUserDTO =
  paths["/users"]["post"]["requestBody"]["content"]["application/json"]

export const userService = {
  async createUser(data: CreateUserDTO) {
    return apiFetch('/users', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }
}