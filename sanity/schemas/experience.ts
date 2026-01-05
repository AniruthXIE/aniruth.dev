export default {
  name: 'experience',
  title: 'Work Experience',
  type: 'document',
  fields: [
    {
      name: 'company',
      title: 'Company',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'position',
      title: 'Position',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'startDate',
      title: 'Start Date',
      type: 'date',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'endDate',
      title: 'End Date',
      type: 'date',
      description: 'Leave empty if currently working here',
    },
    {
      name: 'current',
      title: 'Currently Working',
      type: 'boolean',
      defaultValue: false,
    },
    {
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'technologies',
      title: 'Technologies Used',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      defaultValue: 0,
    },
  ],
  preview: {
    select: {
      title: 'position',
      subtitle: 'company',
    },
  },
  orderings: [
    {
      title: 'Latest First',
      by: [{ field: 'startDate', direction: 'desc' }],
    },
  ],
};
