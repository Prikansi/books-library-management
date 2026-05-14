import { Router } from 'express'
import {
  createBook,
  deleteBook,
  getBooks,
  updateBook,
  updateBookStatus,
} from '../controllers/bookController'
import { requireAuth } from '../middleware/authMiddleware'
import { requireAdmin } from '../middleware/roleMiddlewear'

const router = Router()

router.get('/', requireAuth, getBooks)
router.post('/', requireAuth, requireAdmin, createBook)
router.put('/:id', requireAuth, requireAdmin, updateBook)
router.delete('/:id', requireAuth, requireAdmin, deleteBook)
router.patch('/:id/status', requireAuth, updateBookStatus)

export default router
