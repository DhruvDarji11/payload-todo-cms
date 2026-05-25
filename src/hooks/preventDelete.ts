import { CollectionBeforeDeleteHook } from 'payload'

export const preventDelete: CollectionBeforeDeleteHook = async ({ req, id }) => {
  const existingTask = await req.payload.findByID({
    collection: 'tasks',
    id,
  })
  if (existingTask.status === 'done') {
    throw new Error("Task with Done status can't be deleted")
  }
}
