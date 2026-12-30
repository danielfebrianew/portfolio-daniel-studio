import {ComponentIcon} from '@sanity/icons/Component'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const uiComponent = defineType({
  name: 'uiComponent',
  title: 'Component',
  type: 'document',
  icon: ComponentIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: rule => rule.required().max(100)}),
    defineField({
      name: 'slug', type: 'slug',
      description: 'The public URL is /components/<slug>. Keep published slugs stable.',
      options: {source: 'title', maxLength: 80},
      validation: rule => rule.required().custom(value =>
        !value || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value.current ?? '') ||
        'Use lowercase letters, numbers and hyphens.',
      ),
    }),
    defineField({name: 'category', type: 'string', placeholder: 'Inputs', validation: rule => rule.required()}),
    defineField({name: 'description', type: 'text', rows: 3, validation: rule => rule.required().max(400)}),
    defineField({
      name: 'source', title: 'React source (TSX)', type: 'text', rows: 18,
      description: 'Public code for the Copy code button. Editing the source replaces the built-in live preview with your screenshot or the code view.',
      validation: rule => rule.required().max(60000).custom(value => !value || !!value.trim() || 'Paste the component source.'),
    }),
    defineField({
      name: 'previewImage', title: 'Preview screenshot', type: 'image',
      description: 'Optional. New components without a screenshot open in Code view.',
      options: {accept: 'image/jpeg,image/png,image/webp'},
      fields: [defineField({name: 'alt', title: 'Image description', type: 'string', validation: rule => rule.required()})],
    }),
    defineField({
      name: 'requirements', type: 'array', of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'}, initialValue: ['React', 'Tailwind CSS'],
      validation: rule => rule.unique(),
    }),
    defineField({
      name: 'sortOrder', type: 'number', initialValue: 100,
      validation: rule => rule.required().integer().min(0),
    }),
  ],
  preview: {select: {title: 'title', subtitle: 'category', media: 'previewImage'}},
})
