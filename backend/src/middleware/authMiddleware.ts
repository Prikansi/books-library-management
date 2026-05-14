import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization
  const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : undefined

  if (!token) {
    return res.status(401).json({ message: 'Authentication token missing.' })
  }

  try {
    const secret = process.env.JWT_SECRET as string
    const decoded = jwt.verify(token, secret) as { id: string; username: string; role: string }
    ;(req as any).user = { id: decoded.id, username: decoded.username, role: decoded.role }
    next()
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token.' })
  }
}
