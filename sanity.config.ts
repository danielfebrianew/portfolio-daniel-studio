import {CaseIcon} from '@sanity/icons/Case'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {dataset, projectId} from './env'
import {experience} from './schemaTypes/experience'
import {project, projectImage} from './schemaTypes/project'
import {resume} from './schemaTypes/resume'
import {uiComponent} from './schemaTypes/uiComponent'

const singletons: string[] = [resume.name, experience.name]

export default defineConfig({
  name: 'portfolio',
  title: 'Daniel Febrian · Portfolio',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: S => S.list().title('Portfolio').items([
        S.listItem().title('CV').icon(DocumentTextIcon)
          .child(S.document().schemaType('resume').documentId('resume')),
        S.listItem().title('Work experience').icon(CaseIcon)
          .child(S.document().schemaType('experience').documentId('experience')),
        S.divider(),
        S.documentTypeListItem('uiComponent').title('Components')
          .child(S.documentTypeList('uiComponent').title('Components')
            .defaultOrdering([{field: 'sortOrder', direction: 'asc'}])),
        S.documentTypeListItem('project').title('Projects')
          .child(S.documentTypeList('project').title('Projects')
            .defaultOrdering([{field: 'sortOrder', direction: 'asc'}])),
      ]),
    }),
  ],
  schema: {
    types: [projectImage, project, resume, experience, uiComponent],
    templates: templates => templates.filter(t => !singletons.includes(t.schemaType)),
  },
  document: {
    actions: (actions, {schemaType}) => actions.filter(({action}) =>
      action !== 'delete' && !(singletons.includes(schemaType) && action === 'duplicate'),
    ),
  },
})
