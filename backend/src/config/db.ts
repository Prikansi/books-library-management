// import mongoose from 'mongoose'

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI!)
//     console.log('MongoDB Connected')
//   } catch (error) {
//     console.log(error)
//     process.exit(1)
//   }
// }

// export default connectDB

import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string)

    console.log('Database Connected Successfully')
  } catch (error) {
    console.log('Database Connection Failed', error)
    process.exit(1)
  }
}

export default connectDB