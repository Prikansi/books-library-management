import { Request, Response } from 'express'
import Book from '../models/Book'

export const getBooks = async (_req: Request, res: Response) => {
  const books = await Book.find().sort({ createdAt: -1 })
  res.json(books)
}

export const createBook = async (req: Request, res: Response) => {
  const { title, author, publishedYear, status = 'available' } = req.body

  if (!title || !author || !publishedYear) {
    return res.status(400).json({ message: 'Title, author, and published year are required.' })
  }

  if (!['available', 'borrowed'].includes(status)) {
    return res.status(400).json({ message: 'Book status must be available or borrowed.' })
  }

  const book = await Book.create({ title, author, publishedYear, status })
  res.status(201).json(book)
}

export const updateBook = async (req: Request, res: Response) => {
  const { id } = req.params
  const { title, author, publishedYear, status } = req.body

  const book = await Book.findOne({ id })
  if (!book) {
    return res.status(404).json({ message: 'Book not found.' })
  }

  if (title) book.title = title
  if (author) book.author = author
  if (typeof publishedYear === 'number') book.publishedYear = publishedYear
  if (status && ['available', 'borrowed'].includes(status)) book.status = status

  await book.save()
  res.json(book)
}

export const deleteBook = async (req: Request, res: Response) => {
  const { id } = req.params
  const book = await Book.findOneAndDelete({ id })

  if (!book) {
    return res.status(404).json({ message: 'Book not found.' })
  }

  res.json({ message: 'Book deleted successfully.' })
}

export const updateBookStatus = async (req: Request, res: Response) => {
  const { id } = req.params
  const { status } = req.body

  if (!['available', 'borrowed'].includes(status)) {
    return res.status(400).json({ message: 'Status must be available or borrowed.' })
  }

  const book = await Book.findOne({ id })
  if (!book) {
    return res.status(404).json({ message: 'Book not found.' })
  }

  book.status = status
  await book.save()

  res.json(book)
}
