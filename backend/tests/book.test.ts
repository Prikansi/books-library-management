import request from 'supertest'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import app from '../src/app'

let mongoServer: MongoMemoryServer
let adminToken: string
let userToken: string
let createdBookId: string

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create()
  await mongoose.connect(mongoServer.getUri())
  process.env.JWT_SECRET = 'testsecret'

  await request(app).post('/auth/register').send({ username: 'admin', password: 'adminpass', role: 'admin' })
  await request(app).post('/auth/register').send({ username: 'reader', password: 'readerpass' })

  const adminResponse = await request(app).post('/auth/login').send({ username: 'admin', password: 'adminpass' })
  adminToken = adminResponse.body.token

  const userResponse = await request(app).post('/auth/login').send({ username: 'reader', password: 'readerpass' })
  userToken = userResponse.body.token
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongoServer.stop()
})

describe('Book API', () => {
  it('blocks unauthenticated access to book list', async () => {
    const response = await request(app).get('/books')
    expect(response.status).toBe(401)
  })

  it('allows admin to create a book', async () => {
    const response = await request(app)
      .post('/books')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Test Book', author: 'Author', publishedYear: 2024 })

    expect(response.status).toBe(201)
    expect(response.body.title).toBe('Test Book')
    createdBookId = response.body.id
  })

  it('allows authenticated user to view books', async () => {
    const response = await request(app)
      .get('/books')
      .set('Authorization', `Bearer ${userToken}`)

    expect(response.status).toBe(200)
    expect(response.body.length).toBeGreaterThanOrEqual(1)
  })

  it('allows admin to update a book', async () => {
    const response = await request(app)
      .put(`/books/${createdBookId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Updated Book' })

    expect(response.status).toBe(200)
    expect(response.body.title).toBe('Updated Book')
  })

  it('allows authenticated user to change book status', async () => {
    const response = await request(app)
      .patch(`/books/${createdBookId}/status`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ status: 'borrowed' })

    expect(response.status).toBe(200)
    expect(response.body.status).toBe('borrowed')
  })

  it('allows admin to delete a book', async () => {
    const response = await request(app)
      .delete(`/books/${createdBookId}`)
      .set('Authorization', `Bearer ${adminToken}`)

    expect(response.status).toBe(200)
    expect(response.body.message).toBe('Book deleted successfully.')
  })
})
