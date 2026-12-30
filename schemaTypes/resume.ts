import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineField, defineType} from 'sanity'

export const resume = defineType({
  name: 'resume',
  title: 'CV',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'pdf',
      title: 'Public CV (PDF)',
      description: 'Upload only the version intended for public download.',
      type: 'file',
      options: {accept: 'application/pdf'},
      validation: rule => rule.required().assetRequired().custom(file =>
        !file?.asset?._ref || file.asset._ref.endsWith('-pdf') || 'Select a PDF file.',
      ),
    }),
  ],
  preview: {select: {subtitle: 'pdf.asset.originalFilename'}, prepare: ({subtitle}) => ({title: 'CV', subtitle})},
})
