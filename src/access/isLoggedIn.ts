import { Access } from 'payload'

export const isLoggedIn: Access = ({ req }) => {
  return !!req.user
}
