import Todo from '../../models/Todo'
import { connectDB } from '../../utils/mongodb'

export default defineEventHandler(async (event) => {
  await connectDB()

  const body = await readBody(event)

  if (!body.id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Id is required'
    })
  }

  const todo = await Todo.findByIdAndDelete(body.id)

  if (!todo) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Todo not found'
    })
  }

  return {
    success: true,
    message: 'Delete successfully'
  }
})