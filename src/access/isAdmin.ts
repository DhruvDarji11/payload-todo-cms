import { Access } from 'payload'

export const isAdmin: Access = ({ req }) => {
  if (!req.user) {
    return false
  }
  return req.user?.role === 'admin'
}
