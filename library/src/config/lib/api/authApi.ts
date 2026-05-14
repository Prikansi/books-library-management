// import API from './axios'
// import type {
//   AuthResponse,
//   LoginCredentials,
//   RegisterCredentials,
// } from '../types'

import type { AuthResponse, LoginCredentials, RegisterCredentials } from "../../../types"
import API from "../axios"

export const loginUser = async (
  credentials: LoginCredentials
): Promise<AuthResponse> => {
  const response = await API.post(
    '/auth/login',
    credentials
  )

  return response.data
}

export const registerUser = async (
  credentials: RegisterCredentials
) => {
  const response = await API.post(
    '/auth/register',
    credentials
  )

  return response.data
}