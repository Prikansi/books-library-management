import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User'

const signToken = (payload: { id: string; username: string; role: string }) => {
  return jwt.sign(payload, process.env.JWT_SECRET as string, { expiresIn: '2h' })
}

export const registerUser = async (req: Request, res: Response) => {
  const { username, password, role = 'user' } = req.body

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' })
  }

  const normalizedRole = role === 'admin' ? 'admin' : 'user'

  const existingUser = await User.findOne({ username })
  if (existingUser) {
    return res.status(409).json({ message: 'Username already exists.' })
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  const user = await User.create({ username, password: hashedPassword, role: normalizedRole })

  return res.status(201).json({
    id: user.id,
    username: user.username,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  })
}

export const loginUser = async (req: Request, res: Response) => {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' })
  }

  const user = await User.findOne({ username })
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials.' })
  }

  const passwordMatch = await bcrypt.compare(password, user.password)
  if (!passwordMatch) {
    return res.status(401).json({ message: 'Invalid credentials.' })
  }

  const token = signToken({ id: user.id, username: user.username, role: user.role })

  return res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
  })
}
