import Todo from '../../models/Todo'
import { connectDB } from '../../utils/mongodb'

export default defineEventHandler(async (event) => {
  await connectDB() // 👈 CỰC KỲ QUAN TRỌNG

  const query = getQuery(event)

  const keyword = String(query.keyword || '').trim()

  const filter: any = {}

  if (keyword) {
    filter.title = {
      $regex: keyword,
      $options: 'i'
    }
  }

  const page = Number(query.page || 1)
  const limit = Number(query.limit || 5)
  const skip = (page - 1) * limit

  const todos = await Todo.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)

  const total = await Todo.countDocuments(filter)

  return {
    success: true,
    data: todos,
    total,
    page,
    totalPages: Math.ceil(total / limit)
  }
})