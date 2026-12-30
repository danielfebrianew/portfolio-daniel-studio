import {CaseIcon} from '@sanity/icons/Case'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const experience = defineType({
  name: 'experience',
  title: 'Work experience',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({
      name: 'jobs',
      type: 'array',
      description: 'Add all roles before publishing. Drag to change the order on the website.',
      validation: rule => rule.required().min(1),
      of: [
        defineArrayMember({
          name: 'job',
          title: 'Role',
          type: 'object',
          icon: CaseIcon,
          fields: [
            ...['company', 'role', 'location'].map(name => defineField({
              name, type: 'string', validation: rule => rule.required(),
            })),
            defineField({
              name: 'type', title: 'Employment type', type: 'string',
              placeholder: 'Full-time', validation: rule => rule.required(),
            }),
            defineField({
              name: 'startDate', type: 'string', placeholder: 'Nov 2025',
              validation: rule => rule.required(),
            }),
            defineField({
              name: 'endDate', type: 'string', placeholder: 'Present',
              validation: rule => rule.required(),
            }),
            defineField({
              name: 'current', title: 'Current role', type: 'boolean', initialValue: false,
            }),
            defineField({
              name: 'summary', title: 'Homepage summary', type: 'text', rows: 3,
              validation: rule => rule.required(),
            }),
            defineField({
              name: 'highlights', title: 'Additional highlights', type: 'array',
              of: [defineArrayMember({type: 'string'})],
            }),
            defineField({
              name: 'built', title: 'Products built', type: 'array',
              of: [defineArrayMember({type: 'string'})],
            }),
            defineField({
              name: 'stack', type: 'array', options: {layout: 'tags'},
              of: [defineArrayMember({type: 'string'})],
              validation: rule => rule.required().min(1).unique(),
            }),
          ],
          preview: {select: {title: 'company', subtitle: 'role'}},
        }),
      ],
    }),
    defineField({
      name: 'education', type: 'object',
      fields: [
        ...['school', 'degree', 'startYear', 'year'].map(name => defineField({
          name, type: 'string', validation: rule => rule.required(),
        })),
        defineField({name: 'gpa', title: 'GPA', type: 'string'}),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Work experience'})},
})
