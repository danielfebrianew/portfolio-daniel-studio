import {defineCliConfig} from 'sanity/cli'
import {dataset, projectId} from './env'

export default defineCliConfig({
  api: {projectId, dataset},
  studioHost: 'portfolio-daniel',
  deployment: {appId: 'cq3ljuu9gu4uii73yw0tj9by'},
  typegen: {
    path: '../portfolio-daniel/sanity/queries.ts',
    schema: './schema.json',
    generates: '../portfolio-daniel/sanity.types.ts',
  },
})
