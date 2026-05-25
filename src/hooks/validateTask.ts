import { CollectionBeforeChangeHook } from 'payload'

export const validateTask: CollectionBeforeChangeHook = ({ data, originalDoc }) => {
  // Condition for the task is going to be updated or created
  const priority = data?.priority || originalDoc?.priority
  const taskStatus = data?.status || originalDoc?.status
  if (priority > 3 && taskStatus === 'done') {
    throw new Error('Task must be of higher peiority (i.e <=3) if it going to be done')
  }
  return data
}
