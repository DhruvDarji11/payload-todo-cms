import { isLoggedIn } from '@/access/isLoggedIn'
import { isloggedInOrAdmin } from '@/access/isLoggedInOrAdmin'
import { createSlug } from '@/hooks/createSlug'
import { preventDelete } from '@/hooks/preventDelete'
import { preventDuplicateTask } from '@/hooks/preventDuplicateTask'
import { setTaskOwner } from '@/hooks/setTaskOwner'
import { validateTask } from '@/hooks/validateTask'
import type { CollectionConfig } from 'payload'

export const Tasks: CollectionConfig = {
  slug: 'tasks',

  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: isloggedInOrAdmin,
    create: isLoggedIn,
    update: isloggedInOrAdmin,
    delete: isloggedInOrAdmin,
  },
  hooks: {
    beforeChange: [setTaskOwner, createSlug, validateTask, preventDuplicateTask],
    beforeDelete: [preventDelete],
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },

    {
      name: 'status',
      type: 'select',
      options: [
        {
          label: 'Todo',
          value: 'todo',
        },
        {
          label: 'In Progress',
          value: 'in_progress',
        },
        {
          label: 'Done',
          value: 'done',
        },
      ],
      defaultValue: 'todo',
    },

    {
      name: 'priority',
      type: 'number',
      min: 1,
      max: 5,
      defaultValue: 3,
    },

    {
      name: 'dueDate',
      type: 'date',
    },

    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'owner',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
    },
    {
      name: 'tags',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
    },
  ],
}
