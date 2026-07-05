import Todo from '../../models/Todo'
import { connectDB } from '../../utils/mongodb'

export default defineEventHandler(async (event) => {
  await connectDB() // 👈 BẮT BUỘC

  const body = await readBody(event)

  if (!body.title?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Title is required'
    })
  }

  const todo = await Todo.create({
    title: body.title,
    completed: false
  })

  return {
    success: true,
    data: todo
  }
})