import { CollectionBeforeChangeHook } from 'payload'

export const preventDuplicateTask: CollectionBeforeChangeHook = async ({
  req,
  operation,
  data,
}) => {
  if (operation !== 'create') {
    return data
  }
  const existingTask = await req.payload.find({
    collection: 'tasks',
    where: {
      and: [
        {
          title: {
            equals: data.title,
          },
        },
        {
          owner: {
            equals: req.user?.id,
          },
        },
      ],
    },
  })

  if (existingTask.docs.length) {
    throw new Error('Task already exists')
  }
  return data
}
