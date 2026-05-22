import type { CollectionConfig } from 'payload'

export const Tasks: CollectionConfig = {
  slug: 'tasks',

  admin: {
    useAsTitle: 'title',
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
  ],
}
