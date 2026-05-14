import mongoose from 'mongoose'
import { v4 as uuidv4 } from 'uuid'

export interface IUser extends mongoose.Document {
  id: string
  username: string
  password: string
  role: string
  createdAt: Date
  updatedAt: Date
}

const UserSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: uuidv4,
      unique: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['admin', 'user'],
      default: 'user',
    },
  },
  { timestamps: true },
)

export default mongoose.model<IUser>('User', UserSchema)
