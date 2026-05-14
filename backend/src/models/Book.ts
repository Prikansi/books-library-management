import mongoose from 'mongoose'
import { v4 as uuidv4 } from 'uuid'

export interface IBook extends mongoose.Document {
  id: string
  title: string
  author: string
  status: 'available' | 'borrowed'
  publishedYear: number
  createdAt: Date
  updatedAt: Date
}

const BookSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: uuidv4,
      unique: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['available', 'borrowed'],
      default: 'available',
    },
    publishedYear: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true },
)

export default mongoose.model<IBook>('Book', BookSchema)
