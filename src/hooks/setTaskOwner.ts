import { CollectionBeforeChangeHook } from 'payload'

export const setTaskOwner: CollectionBeforeChangeHook = ({ req, data, operation }) => {
  if (!req.user) {
    return false
  }
  if (operation === 'create') {
    return {
      ...data,
      owner: req.user.id,
    }
  }
  return data
}
