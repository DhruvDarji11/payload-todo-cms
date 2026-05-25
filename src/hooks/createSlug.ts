import { CollectionBeforeChangeHook } from 'payload'

export const createSlug: CollectionBeforeChangeHook = async ({
  data,
  req,
  operation,
  originalDoc, // ✅ use this for the existing document
}) => {
  if (!data?.title) {
    return data
  }

  const baseSlug = data.title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')

  let slug = baseSlug
  let counter = 1

  while (true) {
    const existingTask = await req.payload.find({
      collection: 'tasks',
      where: {
        slug: { equals: slug },
      },
      limit: 1, // ✅ no need to fetch more than one
    })

    const existingDoc = existingTask.docs[0]

    const isSameDocument = operation === 'update' && existingDoc?.id === originalDoc?.id // ✅ compare against originalDoc.id

    if (!existingDoc || isSameDocument) {
      break
    }

    slug = `${baseSlug}-${counter}`
    counter++
  }

  return { ...data, slug }
}
