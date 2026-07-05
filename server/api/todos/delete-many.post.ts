import Todo from '../../models/Todo'
import { connectDB } from '../../utils/mongodb'

export default defineEventHandler(async (event) => {
  await connectDB()

  const body = await readBody(event)

  if (!Array.isArray(body.ids) || body.ids.length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Ids is required'
    })
  }

  const result = await Todo.deleteMany({
    _id: { $in: body.ids }
  })

  return {
    success: true,
    message: 'Delete successfully',
    deletedCount: result.deletedCount
  }
})