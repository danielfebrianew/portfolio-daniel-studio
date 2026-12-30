import {ImageIcon} from '@sanity/icons/Image'
import {ProjectsIcon} from '@sanity/icons/Projects'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const projectImage = defineType({
  name: 'projectImage',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true, accept: 'image/jpeg,image/png,image/webp'},
  validation: rule => rule.required().assetRequired(),
  fields: [
    defineField({
      name: 'alt', title: 'Alternative text', type: 'string',
      validation: rule => rule.required().min(5).max(180),
    }),
  ],
})

export const project = defineType({
  name: 'project',
  type: 'document',
  icon: ProjectsIcon,
  groups: [
    {name: 'overview', title: 'Overview', default: true},
    {name: 'story', title: 'Case study'},
    {name: 'media', title: 'Media & stack'},
    {name: 'visibility', title: 'Visibility'},
  ],
  fields: [
    defineField({
      name: 'title', type: 'string', group: 'overview',
      validation: rule => rule.required().min(2).max(100),
    }),
    defineField({
      name: 'slug', type: 'slug', group: 'overview',
      options: {source: 'title', maxLength: 80},
      validation: rule => rule.required().custom(value =>
        !value || (value.current && value.current.length <= 80 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value.current))
          || 'Use lowercase letters, digits and hyphens, up to 80 characters.',
      ),
    }),
    defineField({
      name: 'subtitle', type: 'string', group: 'overview',
      validation: rule => rule.required().min(2).max(120),
    }),
    defineField({
      name: 'oneLiner', type: 'text', rows: 3, group: 'overview',
      validation: rule => rule.required().min(10).max(240),
    }),
    defineField({
      name: 'role', type: 'string', group: 'overview',
      validation: rule => rule.required().min(2).max(100),
    }),
    defineField({
      name: 'type', title: 'Project type', type: 'string', group: 'overview',
      options: {list: ['Contract', 'Internal', 'Freelance']},
      validation: rule => rule.required(),
    }),
    ...['problem', 'solution', 'impact'].map(name => defineField({
      name, type: 'text', rows: 4, group: 'story',
      validation: rule => rule.required().min(20).max(2000),
    })),
    defineField({
      name: 'highlights', type: 'array', group: 'story',
      description: 'The homepage shows the first three highlights.',
      of: [defineArrayMember({type: 'string', validation: rule => rule.min(5).max(300)})],
      validation: rule => rule.required().min(1).max(10),
    }),
    defineField({
      name: 'images', type: 'array', group: 'media',
      description: 'The first image is the cover. Use JPEG, PNG or WebP.',
      of: [defineArrayMember({type: 'projectImage'})],
      validation: rule => rule.required().min(1).max(10),
    }),
    defineField({
      name: 'tech', title: 'Technologies', type: 'array', group: 'media',
      options: {layout: 'tags'},
      of: [defineArrayMember({type: 'string', validation: rule => rule.min(1).max(40)})],
      validation: rule => rule.required().min(1).max(20).unique(),
    }),
    defineField({
      name: 'featured', type: 'boolean', group: 'visibility', initialValue: false,
      description: 'Show this project in Selected work after publishing.',
    }),
    defineField({
      name: 'sortOrder', type: 'number', group: 'visibility', initialValue: 0,
      description: 'Lower numbers appear first.',
      validation: rule => rule.required().integer().min(0),
    }),
    defineField({
      name: 'archived', type: 'boolean', group: 'visibility', initialValue: false,
      description: 'Publish the change to hide this project even if featured.',
    }),
    defineField({name: 'sourceKey', type: 'string', readOnly: true, hidden: true}),
    defineField({
      name: 'legacyStyle', type: 'object', readOnly: true, hidden: true,
      fields: ['accent', 'gradientFrom', 'gradientTo', 'glowColor'].map(name =>
        defineField({name, type: 'string'}),
      ),
    }),
  ],
  preview: {
    select: {title: 'title', media: 'images.0', featured: 'featured', archived: 'archived', order: 'sortOrder'},
    prepare({title, media, featured, archived, order}) {
      const status = archived ? 'Archived' : featured ? 'Featured' : 'Regular'
      return {title, media, subtitle: status + ' · Order ' + (order ?? 0)}
    },
  },
})
