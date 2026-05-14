import request from 'supertest'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import app from '../src/app'

let mongoServer: MongoMemoryServer

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create()
  await mongoose.connect(mongoServer.getUri())
  process.env.JWT_SECRET = 'testsecret'
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongoServer.stop()
})

describe('Auth API', () => {
  it('registers a new user', async () => {
    const response = await request(app)
      .post('/auth/register')
      .send({ username: 'user1', password: 'password1', role: 'user' })

    expect(response.status).toBe(201)
    expect(response.body).toHaveProperty('id')
    expect(response.body.username).toBe('user1')
    expect(response.body.role).toBe('user')
  })

  it('logs in an existing user', async () => {
    await request(app).post('/auth/register').send({ username: 'user2', password: 'password2' })

    const response = await request(app).post('/auth/login').send({ username: 'user2', password: 'password2' })

    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('token')
    expect(response.body.user.username).toBe('user2')
  })
})
