// import API from './axios'
// import type { Book } from '../types'

import type { Book } from "../../../types"
import API from "../axios"

export const getBooks = async (
  token: string
): Promise<Book[]> => {
  const response = await API.get('/books', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  return response.data
}

export const createBook = async (
  token: string,
  book: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Book> => {
  const response = await API.post(
    '/books',
    book,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  return response.data
}

export const updateBook = async (
  token: string,
  id: string,
  book: Partial<
    Omit<Book, 'id' | 'createdAt' | 'updatedAt'>
  >
): Promise<Book> => {
  const response = await API.put(
    `/books/${id}`,
    book,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  return response.data
}

export const deleteBook = async (
  token: string,
  id: string
) => {
  const response = await API.delete(
    `/books/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  return response.data
}

export const updateBookStatus = async (
  token: string,
  id: string,
  status: 'available' | 'borrowed'
): Promise<Book> => {
  const response = await API.patch(
    `/books/${id}/status`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  return response.data
}