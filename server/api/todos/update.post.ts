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

  const result = await Todo.updateOne(
    { _id: body.id },
    {
      $set: {
        title: body.title,
        completed: body.completed
      }
    }
  )

  if (result.matchedCount === 0) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Todo not found'
    })
  }

  return {
    success: true,
    message: 'Update successfully'
  }
})