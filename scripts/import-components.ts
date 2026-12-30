import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {getCliClient} from 'sanity/cli'
import {catalog} from '../../portfolio-daniel/components/component-library/catalog'

async function importComponents() {
  const client = getCliClient({apiVersion: '2026-09-08'}).withConfig({useCdn: false, perspective: 'raw'})
  const {projectId, dataset, token} = client.config()
  assert(projectId === 'mje4xcs4' && dataset === 'production' && token)
  const slugs = await client.fetch<string[]>('*[_type=="uiComponent"].slug.current')
  const transaction = client.transaction()
  const added: string[] = []
  for (const [sortOrder, item] of catalog.entries()) {
    if (slugs.includes(item.slug)) continue
    const source = readFileSync('../portfolio-daniel/components/component-library/examples/' + item.filename, 'utf8')
    assert(source.trim() && source.length <= 60000)
    transaction.create({
      _type: 'uiComponent',
      title: item.title, description: item.description, category: item.category,
      slug: {_type: 'slug', current: item.slug}, sortOrder, source,
      requirements: ['React', 'Tailwind CSS'],
    })
    added.push(item.slug)
  }
  if (added.length && process.argv.includes('--publish')) {
    await transaction.commit({visibility: 'sync'})
    console.log('Published', added)
  } else console.log('Existing slugs', slugs, 'Pending import', added)
}

importComponents().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
