import mongoose, { Schema, type HydratedDocument, type Model } from 'mongoose'

export interface ITodo {
  title: string
  completed: boolean
}

export type TodoDocument = HydratedDocument<ITodo>

const TodoSchema = new Schema<ITodo>(
  {
    title: {
      type: String,
      required: true
    },
    completed: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
)

const Todo: Model<ITodo> =
  mongoose.models.Todo || mongoose.model<ITodo>('Todo', TodoSchema)

export default Todo