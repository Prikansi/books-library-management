import express from 'express'
import cors from 'cors'
import authRoutes from './routes/authRoutes'
import bookRoutes from './routes/bookRoutes'

const app = express()

// CORS FIRST
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
)

// IMPORTANT
// app.options('*', cors())

app.use(express.json())

// TEST ROUTE
app.get('/', (_req, res) => {
  res.send('Library API Running')
})

// TEST LOGIN ROUTE
app.post('/test', (_req, res) => {
  res.json({ success: true })
})

app.use('/auth', authRoutes)
app.use('/books', bookRoutes)

// ERROR HANDLER
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err)

  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
  })
})

export default app