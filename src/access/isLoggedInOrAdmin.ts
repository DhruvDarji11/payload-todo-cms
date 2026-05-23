import { Access } from 'payload'

export const isloggedInOrAdmin: Access = ({ req }) => {
  if (!req.user) {
    return false
  }
  if (req.user.role === 'admin') {
    return true
  }
  return {
    owner: {
      equals: req.user.id,
    },
  }
}
